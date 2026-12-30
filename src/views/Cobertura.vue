```vue
<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'

import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import gsap from 'gsap'

import { ubicaciones } from '../data/ubicaciones'

// ESTADO
const mapa = ref(null)
const filtro = ref('todos')
const ubicacionSeleccionada = ref(null)
const directorioAbierto = ref(true)

let instanciaMapa = null
let grupoMarcadores = null
let marcadores = new Map()
let contextoAnimacion = null

// FILTROS
const ubicacionesFiltradas = computed(() => {
  if (filtro.value === 'todos') return ubicaciones

  return ubicaciones.filter(
    ubicacion => ubicacion.tipo === filtro.value
  )
})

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
        ? 'LOCALIDAD CON CARTERA ACTIVA'
        : 'ATENCIÓN PROFESIONAL PREVIA'}
    </span>

    <strong>${ubicacion.nombre}</strong>

    <span>${ubicacion.estado}, ${ubicacion.pais}</span>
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
        Cerca de ti,
        <span>estés donde estés.</span>
      </h2>

      <p>
        Nuestra experiencia profesional nos ha permitido acompañar a personas,
        profesionistas y negocios en diferentes regiones de México y Estados Unidos,
        brindando atención presencial y en línea.
      </p>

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
        </button>

        <button
          type="button"
          :class="{ seleccionado: filtro === 'activa' }"
          @click="cambiarFiltro('activa')"
        >
          <i class="punto-filtro activo"></i>
          Localidades con cartera activa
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
          Localidades con atención profesional previa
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
        Nuestra presencia llega más lejos,
        <strong>nuestro compromiso permanece cerca de ti.</strong>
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

.intro-cobertura p {
  text-align: justify;
}

.sobrelinea-cobertura {
  display: inline-block;
  margin-bottom: 20px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: .76rem;
  font-weight: 700;
  letter-spacing: .19em;
}

.intro-cobertura h2 {
  margin: 0;
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -.035em;
}

.intro-cobertura h2 span {
  display: block;
  margin-top: 7px;
  color: var(--color-principal);
}

.intro-cobertura p {
  max-width: 600px;
  margin: 25px auto 0;
  color: #666;
  font-family: var(--fuente-principal);
  font-size: .88rem;
  line-height: 1.75;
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
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: .76rem;
  font-weight: 700;
  letter-spacing: .19em;
}

.cabecera-mapa h3 {
  margin: 7px 0 0;
  font-family: var(--fuente-marca);
  font-size: 2.25rem;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -.025em;
}

.estado-mapa {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #777;
  font-family: var(--fuente-principal);
  font-size: .75rem;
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
  font-family: var(--fuente-principal);
  font-size: .75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all .25s ease;
}

.filtros-mapa button:hover {
  color: var(--color-principal);
  background: #FCEEEE;
}

.filtros-mapa button.seleccionado {
  color: var(--color-principal);
  background: #FCEEEE;
  border-color: #E8DADA;
  font-weight: 700;
}

.filtros-mapa button.seleccionado.anterior-seleccionado {
  color: #64748B;
  background: #F1F5F9;
  border-color: #CBD5E1;
}

.punto-filtro {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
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
  color: var(--color-principal);
  background: #FCEEEE;
  border-radius: 50%;
  font-size: 1.125rem;
}

.instruccion-mapa p {
  max-width: 230px;
  margin: 0;
  color: #777;
  font-family: var(--fuente-principal);
  font-size: .88rem;
  line-height: 1.75;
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
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: .76rem;
  font-weight: 700;
  letter-spacing: .19em;
}

.titulo-directorio strong {
  color: #252525;
  font-family: var(--fuente-marca);
  font-size: 1.875rem;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -.025em;
}

.detalle-directorio {
  display: flex;
  align-items: center;
  gap: 12px;
}

.flecha-directorio {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 25px;
  height: 25px;
  color: var(--color-principal);
  background: #FCEEEE;
  border-radius: 50%;
  font-size: 1.125rem;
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
  font-family: var(--fuente-principal);
  font-size: .82rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nombre-localidad small {
  overflow: hidden;
  color: #888;
  font-family: var(--fuente-principal);
  font-size: .72rem;
  font-weight: 400;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.flecha-localidad {
  color: var(--color-principal);
  font-size: .94rem;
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
  font-family: var(--fuente-marca);
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.3;
  text-align: center;
}

.cierre-cobertura strong {
  color: var(--color-principal);
  font-weight: 600;
}

.linea-cierre {
  width: 45px;
  height: 1px;
  background: #D9BDBD;
}

/* TABLET */

@media (max-width: 1100px) {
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
    font-size: .65rem;
    letter-spacing: .15em;
  }

  .intro-cobertura h2 {
    font-size: 2.5rem;
  }

  .intro-cobertura p {
    font-size: .88rem;
  }

  .cabecera-mapa {
    align-items: flex-start;
    gap: 10px;
    padding: 22px 17px 17px;
  }

  .etiqueta-mapa {
    font-size: .6rem;
  }

  .cabecera-mapa h3 {
    font-size: 1.625rem;
  }

  .estado-mapa {
    font-size: .6rem;
  }

  .filtros-mapa {
    gap: 6px;
    padding: 0 14px 15px;
  }

  .filtros-mapa button {
    gap: 5px;
    padding: 9px 8px;
    font-size: .6rem;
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
    font-size: .78rem;
  }

  .titulo-directorio strong {
    font-size: 1.55rem;
  }

  .titulo-directorio > span {
    font-size: .6rem;
  }

  .lista-localidades {
    grid-template-columns: 1fr;
  }

  .nombre-localidad strong {
    font-size: .72rem;
  }

  .nombre-localidad small {
    font-size: .6rem;
  }

  .cierre-cobertura {
    gap: 10px;
  }

  .cierre-cobertura p {
    font-size: 1.125rem;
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
  font-family: var(--fuente-principal);
}

.popup-etiqueta {
  color: var(--color-principal);
  font-size: .65rem;
  font-weight: 700;
  letter-spacing: .08em;
}

.popup-etiqueta.anterior {
  color: #64748B;
}

.popup-ubicacion strong {
  color: #252525;
  font-size: .88rem;
  font-weight: 700;
}

.popup-ubicacion > span:nth-of-type(2) {
  color: #777;
  font-size: .72rem;
}

.leaflet-popup-content {
  margin: 12px 15px;
}
/* =========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
========================================= */

@media (min-width: 2400px) and (min-height: 1200px) {

  /* SECCIÓN GENERAL */

  .seccion-cobertura {
    padding: 145px 6% 115px;
  }

  /* INTRODUCCIÓN */

  .intro-cobertura {
    max-width: 1150px;
    margin-bottom: 85px;
  }

  .sobrelinea-cobertura {
    margin-bottom: 25px;
    font-size: .95rem;
  }

  .intro-cobertura h2 {
    font-size: 5rem;
  }

  .intro-cobertura p {
    max-width: 900px;
    margin-top: 32px;
    font-size: 1.1rem;
    line-height: 1.85;
  }

  /* CONTENEDOR DEL MAPA */

  .contenedor-mapa {
    max-width: 2050px;
    border-radius: 18px;
  }

  .cabecera-mapa {
    padding: 40px 50px 30px;
  }

  .etiqueta-mapa {
    font-size: .95rem;
  }

  .cabecera-mapa h3 {
    margin-top: 12px;
    font-size: 3rem;
  }

  .estado-mapa {
    gap: 12px;
    font-size: .95rem;
  }

  .estado-mapa span {
    width: 9px;
    height: 9px;
  }

  /* FILTROS */

  .filtros-mapa {
    gap: 14px;
    padding: 0 50px 28px;
  }

  .filtros-mapa button {
    gap: 11px;
    padding: 15px 21px;
    font-size: .9rem;
  }

  .punto-filtro {
    width: 10px;
    height: 10px;
  }

  /* MAPA */

  .area-mapa {
    margin: 0 28px;
    border-radius: 10px;
  }

  .mapa-interactivo {
    height: 720px;
  }

  /* PIE DEL MAPA */

  .pie-mapa {
    grid-template-columns: .7fr 1.3fr;
    gap: 55px;
    padding: 45px 50px;
  }

  .instruccion-mapa {
    gap: 18px;
    padding-top: 18px;
  }

  .icono-instruccion {
    width: 45px;
    height: 45px;
    font-size: 1.4rem;
  }

  .instruccion-mapa p {
    max-width: 330px;
    font-size: 1.05rem;
    line-height: 1.85;
  }

  /* DIRECTORIO */

  .encabezado-localidades {
    padding-bottom: 22px;
  }

  .titulo-directorio {
    gap: 8px;
  }

  .titulo-directorio > span {
    font-size: .9rem;
  }

  .titulo-directorio strong {
    font-size: 2.4rem;
  }

  .detalle-directorio {
    gap: 15px;
  }

  .flecha-directorio {
    width: 34px;
    height: 34px;
    font-size: 1.4rem;
  }

  .lista-localidades {
    gap: 11px;
  }

  .localidad-item {
    gap: 14px;
    padding: 16px 15px;
    border-radius: 6px;
  }

  .punto-localidad {
    width: 11px;
    height: 11px;
  }

  .nombre-localidad {
    gap: 6px;
  }

  .nombre-localidad strong {
    font-size: .98rem;
  }

  .nombre-localidad small {
    font-size: .85rem;
  }

  .flecha-localidad {
    font-size: 1.1rem;
  }

  /* CIERRE */

  .cierre-cobertura {
    gap: 30px;
    margin-top: 75px;
  }

  .cierre-cobertura p {
    font-size: 2rem;
  }

  .linea-cierre {
    width: 70px;
  }
}
/* ========================================
   PANTALLA 1440 × 2560
   ELIMINAR ESPACIO INFERIOR
======================================== */

@media (min-width: 1200px)
  and (max-width: 1600px)
  and (min-height: 2200px)
  and (orientation: portrait) {

  .seccion-cobertura {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
```