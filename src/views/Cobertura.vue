
<script setup>
import {
  ref,
  computed,
  onMounted,
  onUnmounted,
  watch,
  nextTick
} from 'vue'

import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import gsap from 'gsap'

import { ubicaciones } from '../data/ubicaciones'

// ESTADO
const mapa = ref(null)
const filtro = ref('todos')
const ubicacionSeleccionada = ref(null)
const directorioAbierto = ref(false)

let instanciaMapa = null
let grupoMarcadores = null
let marcadores = new Map()
let contextoAnimacion = null

// FILTROS Y TOTALES
const ubicacionesFiltradas = computed(() => {
  if (filtro.value === 'todos') return ubicaciones

  return ubicaciones.filter(
    ubicacion => ubicacion.tipo === filtro.value
  )
})

const totalActivas = computed(() =>
  ubicaciones.filter(u => u.tipo === 'activa').length
)

const totalAnteriores = computed(() =>
  ubicaciones.filter(u => u.tipo === 'anterior').length
)

const totalGeneral = computed(() => ubicaciones.length)

// ESTADÍSTICA DE TRÁMITES MENSUALES
const tramitesMensuales = ref(0)
let observadorEstadistica = null
let animacionContador = null

const iniciarAnimacionContador = () => {
  const contador = { valor: 0 }

  animacionContador = gsap.to(contador, {
    valor: 345,
    duration: 2.5,
    ease: 'power3.out',
    onUpdate: () => {
      tramitesMensuales.value = Math.round(contador.valor)
    },
    onComplete: () => {
      tramitesMensuales.value = 345
    }
  })
}

// ICONOS PERSONALIZADOS
const crearIcono = (tipo) => {
  const color = tipo === 'activa' ? '#BF0000' : '#64748B'

  return L.divIcon({
    className: 'icono-ubicacion',
    html: `
      <div class="pin-ubicacion ${tipo}"
           style="--pin-color:${color}">
        <span></span>
      </div>
    `,
    iconSize: [34, 42],
    iconAnchor: [17, 36],
    popupAnchor: [0, -35]
  })
}

// CONTENIDO DE MARCADORES
const contenidoPopup = (ubicacion) => `
  <div class="popup-ubicacion">
    <span class="popup-etiqueta ${ubicacion.tipo}">
      ${ubicacion.tipo === 'activa'
        ? 'CARTERA ACTIVA'
        : 'ATENDIDO ANTERIORMENTE'}
    </span>
    <strong>${ubicacion.nombre}</strong>
    <span>${ubicacion.estado}, ${ubicacion.pais}</span>
    <span class="popup-personas ${ubicacion.tipo}">
      ${ubicacion.personas ?? 'Pendiente'} personas
    </span>
  </div>
`

// CREAR MARCADORES
const crearMarcadores = () => {
  if (!grupoMarcadores) return

  grupoMarcadores.clearLayers()
  marcadores.clear()

  ubicacionesFiltradas.value.forEach(ubicacion => {
    const marcador = L.marker(
      [ubicacion.lat, ubicacion.lng],
      {
        icon: crearIcono(ubicacion.tipo),
        riseOnHover: true
      }
    )

    marcador.bindPopup(contenidoPopup(ubicacion), {
      closeButton: false,
      offset: [0, -5]
    })

    marcador.on('click', () => {
      ubicacionSeleccionada.value = ubicacion
    })

    marcador.addTo(grupoMarcadores)
    marcadores.set(ubicacion.id, marcador)
  })
}

// ENCUADRE DEL MAPA
const ajustarMapa = () => {
  if (!instanciaMapa || !grupoMarcadores) return

  const limites = grupoMarcadores.getBounds()

  if (limites.isValid()) {
    instanciaMapa.fitBounds(limites, {
      padding: [55, 55],
      maxZoom: 5,
      animate: true,
      duration: 0.8
    })
  }
}

// SELECCIONAR UNA UBICACIÓN
const seleccionarUbicacion = (ubicacion) => {
  ubicacionSeleccionada.value = ubicacion

  const marcador = marcadores.get(ubicacion.id)

  if (!marcador || !instanciaMapa) return

  instanciaMapa.flyTo(
    [ubicacion.lat, ubicacion.lng],
    8,
    {
      animate: true,
      duration: 1.1
    }
  )

  marcador.openPopup()
}

// CAMBIAR FILTRO
const cambiarFiltro = async (nuevoFiltro) => {
  filtro.value = nuevoFiltro
  ubicacionSeleccionada.value = null

  await nextTick()

  crearMarcadores()
  ajustarMapa()
}

// INICIALIZACIÓN
onMounted(async () => {
  await nextTick()

  instanciaMapa = L.map(mapa.value, {
    zoomControl: false,
    scrollWheelZoom: false,
    attributionControl: true
  })

  L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }
  ).addTo(instanciaMapa)

  L.control.zoom({
    position: 'bottomright'
  }).addTo(instanciaMapa)

  grupoMarcadores = L.featureGroup().addTo(instanciaMapa)

  crearMarcadores()
  ajustarMapa()

  await nextTick()

  instanciaMapa.invalidateSize()

  // ANIMACIÓN DEL CONTADOR AL ENTRAR EN PANTALLA
  const estadistica = document.querySelector('.estadistica-cobertura')
  const movimientoReducido = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (movimientoReducido) {
    tramitesMensuales.value = 345
  } else if (estadistica) {
    observadorEstadistica = new IntersectionObserver((entradas) => {
      if (entradas[0].isIntersecting) {
        iniciarAnimacionContador()
        observadorEstadistica?.unobserve(estadistica)
      }
    }, { threshold: 0.5 })

    observadorEstadistica.observe(estadistica)
  }

  // ANIMACIONES
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    contextoAnimacion = gsap.context(() => {
      gsap.from('.intro-cobertura > *', {
        opacity: 0,
        y: 25,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out'
      })

      gsap.from('.estadistica-cobertura', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.15,
        delay: 0.25,
        ease: 'power2.out'
      })

      gsap.from('.contenedor-mapa', {
        opacity: 0,
        y: 35,
        duration: 1,
        delay: 0.35,
        ease: 'power3.out'
      })
    })
  }
})

// ACTUALIZAR MAPA AL CAMBIAR FILTRO
watch(filtro, async () => {
  await nextTick()

  if (instanciaMapa) {
    instanciaMapa.invalidateSize()
  }
})

// LIMPIEZA
onUnmounted(() => {
  if (observadorEstadistica) {
    observadorEstadistica.disconnect()
    observadorEstadistica = null
  }

  if (animacionContador) {
    animacionContador.kill()
    animacionContador = null
  }

  if (contextoAnimacion) {
    contextoAnimacion.revert()
  }

  if (instanciaMapa) {
    instanciaMapa.remove()
    instanciaMapa = null
  }

  marcadores.clear()
})
</script>

<template>
  <section id="cobertura" class="seccion-cobertura">

    <!-- INTRODUCCIÓN -->
    <div class="intro-cobertura">

      <span class="sobrelinea-cobertura">
        NUESTRA PRESENCIA
      </span>

      <h2>
        Conectamos contigo,
        <span>estés donde estés.</span>
      </h2>

      <p>
        Nuestra experiencia profesional nos ha permitido
        acompañar a clientes en diferentes regiones de México
        y Estados Unidos.
      </p>

    </div>

    <!-- ESTADÍSTICA DE TRÁMITES -->
    <div class="estadisticas-cobertura">
      <div class="estadistica-cobertura">

        <div class="contenido-estadistica">

          <div class="encabezado-estadistica">
            <span class="linea-estadistica"></span>
            <span>GESTIONES REALIZADAS</span>
          </div>

          <div class="dato-estadistica">
            <div class="numero-estadistica">
              {{ tramitesMensuales.toLocaleString('es-MX') }}
            </div>

            <div class="texto-estadistica">
              <strong>Trámites al mes</strong>
              <small>Atención y gestión de trámites.</small>
            </div>
          </div>

        </div>

      </div>
    </div>

    <!-- MAPA Y PANEL -->
    <div class="contenedor-mapa">

      <div class="cabecera-mapa">

        <div>
          <span class="etiqueta-mapa">
            EXPLORA NUESTRA COBERTURA
          </span>

          <h3>Presencia geográfica</h3>
        </div>

        <div class="estado-mapa">
          <span></span>
          Mapa interactivo
        </div>

      </div>

      <!-- FILTROS -->
      <div class="filtros-mapa">

        <button
          type="button"
          :class="{ seleccionado: filtro === 'todos' }"
          @click="cambiarFiltro('todos')"
        >
          Todos
          <span>{{ totalGeneral }}</span>
        </button>

        <button
          type="button"
          :class="{ seleccionado: filtro === 'activa' }"
          @click="cambiarFiltro('activa')"
        >
          <i class="punto-filtro activo"></i>
          Cartera activa
          <span>{{ totalActivas }}</span>
        </button>

        <button
          type="button"
          class="filtro-anterior"
          :class="{
            seleccionado: filtro === 'anterior',
            'anterior-seleccionado': filtro === 'anterior'
          }"
          @click="cambiarFiltro('anterior')"
        >
          <i class="punto-filtro anterior"></i>
          Atendidos anteriormente
          <span>{{ totalAnteriores }}</span>
        </button>

      </div>

      <!-- ÁREA DEL MAPA -->
      <div class="area-mapa">

        <div ref="mapa" class="mapa-interactivo"></div>

      </div>

      <!-- INFORMACIÓN INFERIOR -->
      <div class="pie-mapa">

        <div class="instruccion-mapa">
          <span class="icono-instruccion">↗</span>

          <p>
            Selecciona un marcador o una localidad para explorar
            nuestra cobertura.
          </p>
        </div>

        <div class="localidades-mapa">

          <button
            type="button"
            class="encabezado-localidades"
            :aria-expanded="directorioAbierto"
            aria-controls="lista-localidades"
            @click="directorioAbierto = !directorioAbierto"
          >

            <span class="titulo-directorio">
              <span>DIRECTORIO GEOGRÁFICO</span>
              <strong>Localidades</strong>
            </span>

            <span class="detalle-directorio">
              <small>{{ ubicacionesFiltradas.length }} ubicaciones</small>
              <span
                class="flecha-directorio"
                :class="{ abierto: directorioAbierto }"
              >⌄</span>
            </span>

          </button>

          <div
            v-if="directorioAbierto"
            id="lista-localidades"
            class="lista-localidades"
          >

            <button
              v-for="ubicacion in ubicacionesFiltradas"
              :key="ubicacion.id"
              type="button"
              class="localidad-item"
              :class="{
                activa: ubicacionSeleccionada?.id === ubicacion.id && ubicacion.tipo === 'activa',
                'anterior-seleccionada': ubicacionSeleccionada?.id === ubicacion.id && ubicacion.tipo === 'anterior'
              }"
              @click="seleccionarUbicacion(ubicacion)"
            >

              <span
                class="punto-localidad"
                :class="ubicacion.tipo"
              ></span>

              <span class="nombre-localidad">
                <strong>{{ ubicacion.nombre }}</strong>

                <small>
                  {{ ubicacion.estado }}, {{ ubicacion.pais }}
                </small>

                <small
                  class="cantidad-personas"
                  :class="ubicacion.tipo"
                >
                  {{ ubicacion.personas ?? 'Pendiente' }} personas
                </small>
              </span>

              <span class="flecha-localidad">↗</span>

            </button>

          </div>

        </div>

      </div>

    </div>

    <!-- CIERRE -->
    <div class="cierre-cobertura">

      <span class="linea-cierre"></span>

      <p>
        La distancia no limita nuestro compromiso.
        <strong>Estamos para acompañarte.</strong>
      </p>

      <span class="linea-cierre"></span>

    </div>

  </section>
</template>

<style scoped>
.seccion-cobertura {
  position: relative;
  overflow: hidden;
  padding: 115px 7%;
  background: #FAF7F7;
  color: #252525;
}

/* INTRODUCCIÓN */

.intro-cobertura {
  max-width: 760px;
  margin: 0 auto 65px;
  text-align: center;
}

.sobrelinea-cobertura {
  display: inline-block;
  margin-bottom: 20px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 4px;
}

.intro-cobertura h2 {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(43px, 5.5vw, 72px);
  font-weight: 600;
  line-height: 0.99;
}

.intro-cobertura h2 span {
  display: block;
  margin-top: 7px;
  color: #BF0000;
}

.intro-cobertura p {
  max-width: 600px;
  margin: 25px auto 0;
  color: #666;
  font-family: 'Montserrat', sans-serif;
  font-size: 16px;
  line-height: 1.9;
}

/* ESTADÍSTICA DE TRÁMITES */

.estadisticas-cobertura {
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 1050px;
  margin: 0 auto 55px;
  padding: 30px 35px;
  border-top: 1px solid #E8DADA;
  border-bottom: 1px solid #E8DADA;
}

.estadistica-cobertura {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 650px;
}

.contenido-estadistica {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.encabezado-estadistica {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-align: center;
}

.linea-estadistica {
  display: inline-block;
  width: 28px;
  height: 1px;
  background: #BF0000;
}

.dato-estadistica {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  width: 100%;
}

.numero-estadistica {
  color: #BF0000;
  font-family: 'Cormorant Garamond', serif;
  font-size: 82px;
  font-weight: 600;
  line-height: 0.9;
}

.texto-estadistica {
  display: flex;
  flex-direction: column;
  gap: 7px;
  text-align: left;
}

.texto-estadistica strong {
  color: #252525;
  font-family: 'Montserrat', sans-serif;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.4;
}

.texto-estadistica small {
  color: #777;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  line-height: 1.5;
}

/* CONTENEDOR DEL MAPA */

.contenedor-mapa {
  max-width: 1180px;
  margin: auto;
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid #E8DADA;
  border-radius: 13px;
  box-shadow: 0 20px 55px rgba(37, 37, 37, 0.055);
}

.cabecera-mapa {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 27px 32px 22px;
}

.etiqueta-mapa {
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

.cabecera-mapa h3 {
  margin: 7px 0 0;
  font-family: 'Cormorant Garamond', serif;
  font-size: 36px;
  font-weight: 600;
}

.estado-mapa {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #777;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
}

.estado-mapa span {
  width: 7px;
  height: 7px;
  background: #2E9B67;
  border-radius: 50%;
  box-shadow: 0 0 0 4px rgba(46, 155, 103, .12);
}

/* FILTROS */

.filtros-mapa {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  padding: 0 32px 20px;
}

.filtros-mapa button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 15px;
  color: #666;
  background: #FAF7F7;
  border: 1px solid transparent;
  border-radius: 4px;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  cursor: pointer;
  transition: all .25s ease;
}

.filtros-mapa button:hover {
  color: #BF0000;
  background: #FCEEEE;
}

.filtros-mapa button.seleccionado {
  color: #BF0000;
  background: #FCEEEE;
  border-color: #E8DADA;
  font-weight: 700;
}

.filtros-mapa button.seleccionado.anterior-seleccionado {
  color: #64748B;
  background: #F1F5F9;
  border-color: #CBD5E1;
}

.filtros-mapa button.anterior-seleccionado > span:last-child {
  background: rgba(100, 116, 139, .13);
}

.filtros-mapa button > span:last-child {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  background: rgba(191, 0, 0, .08);
  border-radius: 20px;
  font-size: 11px;
}

.punto-filtro {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.punto-filtro.activo {
  background: #BF0000;
}

.punto-filtro.anterior {
  background: #64748B;
}

/* MAPA */

.area-mapa {
  position: relative;
  margin: 0 18px;
  overflow: hidden;
  border-radius: 7px;
  background: #E8EDF0;
}

.mapa-interactivo {
  width: 100%;
  height: 540px;
  z-index: 1;
}

/* PIE DEL MAPA */

.pie-mapa {
  display: grid;
  grid-template-columns: 0.75fr 1.25fr;
  gap: 35px;
  padding: 32px;
}

.instruccion-mapa {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  padding-top: 12px;
}

.icono-instruccion {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 35px;
  height: 35px;
  flex-shrink: 0;
  color: #BF0000;
  background: #FCEEEE;
  border-radius: 50%;
  font-size: 18px;
}

.instruccion-mapa p {
  max-width: 230px;
  margin: 0;
  color: #777;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 1.9;
}

.encabezado-localidades {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin: 0;
  padding: 0 0 15px;
  text-align: left;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.titulo-directorio {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.titulo-directorio > span {
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

.titulo-directorio strong {
  color: #252525;
  font-family: 'Cormorant Garamond', serif;
  font-size: 30px;
  font-weight: 600;
}

.detalle-directorio {
  display: flex;
  align-items: center;
  gap: 12px;
}

.detalle-directorio small {
  color: #888;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
}

.flecha-directorio {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 25px;
  height: 25px;
  color: #BF0000;
  background: #FCEEEE;
  border-radius: 50%;
  font-size: 18px;
  line-height: 1;
  transition: transform .25s ease, background .25s ease;
}

.flecha-directorio.abierto {
  transform: rotate(180deg);
}

.encabezado-localidades:hover .flecha-directorio {
  background: #F8DEDE;
}

.lista-localidades {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.localidad-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 11px 10px;
  text-align: left;
  background: #FAF7F7;
  border: 1px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  transition:
    background .25s ease,
    border-color .25s ease,
    transform .25s ease;
}

.localidad-item:hover {
  background: #FCEEEE;
  border-color: #E8DADA;
  transform: translateY(-2px);
}

.localidad-item.activa {
  background: #FCEEEE;
  border-color: #BF0000;
}

.localidad-item.anterior-seleccionada {
  background: #F1F5F9;
  border-color: #64748B;
}

.punto-localidad {
  width: 9px;
  height: 9px;
  flex-shrink: 0;
  border-radius: 50%;
}

.punto-localidad.activa {
  background: #BF0000;
}

.punto-localidad.anterior {
  background: #64748B;
}

.nombre-localidad {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.nombre-localidad strong {
  overflow: hidden;
  color: #333;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nombre-localidad small {
  overflow: hidden;
  color: #888;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nombre-localidad small.cantidad-personas {
  font-weight: 700;
}

.cantidad-personas.activa {
  color: #BF0000;
}

.cantidad-personas.anterior {
  color: #64748B;
}

.flecha-localidad {
  color: #BF0000;
  font-size: 15px;
  opacity: 0;
  transition: opacity .2s ease;
}

.localidad-item:hover .flecha-localidad,
.localidad-item.activa .flecha-localidad,
.localidad-item.anterior-seleccionada .flecha-localidad {
  opacity: 1;
}

.localidad-item.anterior-seleccionada .flecha-localidad {
  color: #64748B;
}

/* CIERRE */

.cierre-cobertura {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin: 55px auto 0;
}

.cierre-cobertura p {
  color: #777;
  font-family: 'Cormorant Garamond', serif;
  font-size: 25px;
  text-align: center;
}

.cierre-cobertura strong {
  color: #BF0000;
  font-weight: 600;
}

.linea-cierre {
  width: 45px;
  height: 1px;
  background: #D9BDBD;
}

/* TABLET */

@media (max-width: 1100px) {
  .estadisticas-cobertura {
    padding: 25px 20px;
  }

  .estadistica-cobertura {
    gap: 20px;
  }

  .numero-estadistica {
    font-size: 70px;
  }

  .texto-estadistica strong {
    font-size: 13px;
  }

  .texto-estadistica small {
    font-size: 11px;
  }

  .pie-mapa {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .instruccion-mapa p {
    max-width: 100%;
  }
}

/* CELULAR */

@media (max-width: 600px) {
  .seccion-cobertura {
    padding: 80px 5%;
  }

  .intro-cobertura {
    margin-bottom: 45px;
  }

  .sobrelinea-cobertura {
    font-size: 10px;
    letter-spacing: 3px;
  }

  .intro-cobertura h2 {
    font-size: 46px;
  }

  .intro-cobertura p {
    font-size: 14px;
  }

  .estadisticas-cobertura {
    padding: 22px 14px;
  }

  .estadistica-cobertura {
    align-items: center;
    flex-direction: column;
    gap: 14px;
  }

  .contenido-estadistica {
    align-items: center;
    width: 100%;
  }

  .dato-estadistica {
    justify-content: center;
    gap: 15px;
  }

  .numero-estadistica {
    font-size: 58px;
  }

  .texto-estadistica {
    gap: 5px;
  }

  .texto-estadistica strong {
    font-size: 12px;
  }

  .texto-estadistica small {
    font-size: 10px;
  }

  .cabecera-mapa {
    align-items: flex-start;
    gap: 10px;
    padding: 22px 17px 17px;
  }

  .etiqueta-mapa {
    font-size: 9px;
  }

  .cabecera-mapa h3 {
    font-size: 26px;
  }

  .estado-mapa {
    font-size: 8px;
  }

  .filtros-mapa {
    gap: 6px;
    padding: 0 14px 15px;
  }

  .filtros-mapa button {
    gap: 5px;
    padding: 9px 8px;
    font-size: 8px;
  }

  .area-mapa {
    margin: 0 9px;
  }

  .mapa-interactivo {
    height: 410px;
  }

  .pie-mapa {
    padding: 23px 15px;
  }

  .instruccion-mapa p {
    font-size: 12px;
  }

  .titulo-directorio strong {
    font-size: 25px;
  }

  .titulo-directorio > span {
    font-size: 9px;
  }

  .detalle-directorio small {
    font-size: 10px;
  }

  .lista-localidades {
    grid-template-columns: 1fr;
  }

  .nombre-localidad strong {
    font-size: 11px;
  }

  .nombre-localidad small {
    font-size: 9px;
  }

  .cierre-cobertura {
    gap: 10px;
  }

  .cierre-cobertura p {
    font-size: 18px;
  }

  .linea-cierre {
    width: 20px;
    flex-shrink: 0;
  }
}
</style>

<style>
/* MARCADORES PERSONALIZADOS DE LEAFLET */

.icono-ubicacion {
  background: transparent;
  border: none;
}

.pin-ubicacion {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  background: var(--pin-color);
  border: 3px solid #FFFFFF;
  border-radius: 50% 50% 50% 0;
  box-shadow: 0 3px 12px rgba(0, 0, 0, .22);
  transform: rotate(-45deg);
  transition: transform .25s ease;
}

.pin-ubicacion span {
  width: 8px;
  height: 8px;
  background: #FFFFFF;
  border-radius: 50%;
}

.pin-ubicacion:hover {
  transform: rotate(-45deg) scale(1.2);
}

.popup-ubicacion {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 145px;
  padding: 4px;
  font-family: 'Montserrat', sans-serif;
}

.popup-etiqueta {
  color: #BF0000;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
}

.popup-etiqueta.anterior {
  color: #64748B;
}

.popup-personas {
  display: inline-block;
  width: fit-content;
  margin-top: 3px;
  padding: 6px 9px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
}

.popup-personas.activa {
  color: #BF0000;
  background: #FCEEEE;
}

.popup-personas.anterior {
  color: #64748B;
  background: #F1F5F9;
}

.popup-ubicacion strong {
  color: #252525;
  font-size: 14px;
}

.popup-ubicacion > span:nth-of-type(2) {
  color: #777;
  font-size: 11px;
}

.leaflet-popup-content {
  margin: 12px 15px;
}
</style>
