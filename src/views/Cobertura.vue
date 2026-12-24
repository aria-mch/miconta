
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

// ==========================================
// ESTADO
// ==========================================

const mapa = ref(null)
const filtro = ref('todos')
const ubicacionSeleccionada = ref(null)
const directorioAbierto = ref(true)
const cargandoMapa = ref(true)
const errorMapa = ref(false)

let instanciaMapa = null
let grupoEstados = null
let capasEstados = new Map()
let contextoAnimacion = null

const COLOR_ACTIVO = '#BF0000'
const COLOR_ANTERIOR = '#64748B'

// ==========================================
// NORMALIZACIÓN
// ==========================================

const normalizar = (texto = '') => {
  return String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

const estadosEstadosUnidos = [
  'colorado',
  'nebraska',
  'nevada'
]

const obtenerPais = (ubicacion) => {
  const pais = normalizar(ubicacion.pais)
  const estado = normalizar(ubicacion.estado)

  if (
    pais.includes('estados unidos') ||
    pais.includes('united states') ||
    pais === 'usa' ||
    pais === 'eua' ||
    estadosEstadosUnidos.includes(estado)
  ) {
    return 'eua'
  }

  return 'mexico'
}

const normalizarEstado = (estado) => {
  const nombre = normalizar(estado)

  const equivalencias = {
    'cdmx': 'distrito federal',
    'ciudad de mexico': 'distrito federal',
    'mexico': 'mexico',
    'estado de mexico': 'mexico',
    'coahuila': 'coahuila',
    'michoacan': 'michoacan',
    'veracruz': 'veracruz',
    'queretaro': 'queretaro'
  }

  return equivalencias[nombre] || nombre
}

const obtenerClave = (ubicacion) => {
  return `${obtenerPais(ubicacion)}-${normalizarEstado(ubicacion.estado)}`
}

// ==========================================
// FILTROS Y TOTALES
// ==========================================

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

// ==========================================
// ESTADÍSTICA
// ==========================================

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

// ==========================================
// INFORMACIÓN DE ESTADOS
// ==========================================

const obtenerUbicacionesEstado = (clave) => {
  return ubicaciones.filter(
    ubicacion => obtenerClave(ubicacion) === clave
  )
}

const obtenerUbicacionesVisibles = (clave) => {
  const registros = obtenerUbicacionesEstado(clave)

  if (filtro.value === 'todos') return registros

  return registros.filter(
    ubicacion => ubicacion.tipo === filtro.value
  )
}

// ==========================================
// ESTILOS DE POLÍGONOS
// ==========================================

const obtenerEstiloEstado = (clave) => {
  const registros = obtenerUbicacionesVisibles(clave)

  if (!registros.length) {
    return {
      color: '#D4D0D0',
      weight: 0.8,
      opacity: 0.7,
      fillColor: '#FFFFFF',
      fillOpacity: 0.01
    }
  }

  const tieneActivas = registros.some(
    ubicacion => ubicacion.tipo === 'activa'
  )

  const color = tieneActivas
    ? COLOR_ACTIVO
    : COLOR_ANTERIOR

  return {
    color,
    weight: 1.4,
    opacity: 0.95,
    fillColor: color,
    fillOpacity: 0.24
  }
}

// ==========================================
// SEGURIDAD HTML
// ==========================================

const escaparHTML = (texto = '') => {
  return String(texto).replace(/[&<>"']/g, caracter => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[caracter])
}

// ==========================================
// POPUPS
// ==========================================

const contenidoPopup = (nombre, clave) => {
  const registros = obtenerUbicacionesVisibles(clave)

  const activas = registros.filter(
    ubicacion => ubicacion.tipo === 'activa'
  )

  const anteriores = registros.filter(
    ubicacion => ubicacion.tipo === 'anterior'
  )

  const tipo = activas.length ? 'activa' : 'anterior'

  const localidades = registros.map(ubicacion => `
    <div class="popup-localidad">
      <strong>${escaparHTML(ubicacion.nombre)}</strong>
    </div>
  `).join('')

  return `
    <div class="popup-estado">

      <span class="popup-estado-etiqueta ${tipo}">
        ${activas.length
          ? 'CARTERA ACTIVA'
          : 'ATENDIDO ANTERIORMENTE'}
      </span>

      <strong class="popup-estado-nombre">
        ${escaparHTML(nombre)}
      </strong>

      <span class="popup-estado-resumen">
        ${registros.length} localidades registradas
      </span>

      ${activas.length ? `
        <span class="popup-estado-dato activa">
          ${activas.length} localidades activas
        </span>
      ` : ''}

      ${anteriores.length ? `
        <span class="popup-estado-dato anterior">
          ${anteriores.length} localidades anteriores
        </span>
      ` : ''}

      <div class="popup-estado-lista">
        ${localidades}
      </div>

    </div>
  `
}

// ==========================================
// NOMBRE GEOGRÁFICO
// ==========================================

const obtenerNombreGeografico = (feature, pais) => {
  const propiedades = feature.properties || {}

  if (pais === 'mexico') {
    return (
      propiedades.state_name ||
      propiedades.nom_agee ||
      propiedades.nom_ent ||
      propiedades.NOM_ENT ||
      propiedades.NOMGEO ||
      propiedades.name ||
      ''
    )
  }

  return (
    propiedades.name ||
    propiedades.NAME ||
    propiedades.state_name ||
    ''
  )
}

// ==========================================
// CREAR POLÍGONOS
// ==========================================

const crearCapasEstados = (features) => {
  if (!grupoEstados) return

  grupoEstados.clearLayers()
  capasEstados.clear()

  features.forEach(({ feature, pais }) => {
    const nombre = obtenerNombreGeografico(feature, pais)

    if (!nombre) return

    const clave = `${pais}-${normalizarEstado(nombre)}`

    const capa = L.geoJSON(feature, {
      style: () => obtenerEstiloEstado(clave),

      onEachFeature: (datos, layer) => {
        const registros = obtenerUbicacionesEstado(clave)

        if (registros.length) {
          layer.bindPopup(
            contenidoPopup(nombre, clave),
            {
              closeButton: false,
              maxWidth: 280,
              className: 'popup-cobertura'
            }
          )

          layer.on('click', () => {
            const visibles = obtenerUbicacionesVisibles(clave)
            ubicacionSeleccionada.value = visibles[0] || null
          })
        }

        layer.on('mouseover', () => {
          if (registros.length) {
            layer.setStyle({
              weight: 2,
              fillOpacity: 0.38
            })

            layer.bringToFront()
          }
        })

        layer.on('mouseout', () => {
          layer.setStyle(obtenerEstiloEstado(clave))
        })
      }
    })

    capa.addTo(grupoEstados)

    if (obtenerUbicacionesEstado(clave).length) {
      capasEstados.set(clave, capa)
    }
  })
}

// ==========================================
// CARGAR GEOGRAFÍA
// ==========================================

const cargarGeografia = async () => {
  cargandoMapa.value = true
  errorMapa.value = false

  const fuentes = [
    {
      pais: 'mexico',
      url: 'https://raw.githubusercontent.com/strotgen/mexico-leaflet/master/states.geojson'
    },
    {
      pais: 'eua',
      url: 'https://raw.githubusercontent.com/PublicaMundi/MappingAPI/master/data/geojson/us-states.json'
    }
  ]

  const resultados = await Promise.allSettled(
    fuentes.map(async fuente => {
      const respuesta = await fetch(fuente.url)

      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`)
      }

      const datos = await respuesta.json()

      if (
        datos.type !== 'FeatureCollection' ||
        !Array.isArray(datos.features)
      ) {
        throw new Error('GeoJSON no válido.')
      }

      return {
        pais: fuente.pais,
        features: datos.features
      }
    })
  )

  const features = []

  resultados.forEach((resultado, indice) => {
    if (resultado.status === 'fulfilled') {
      resultado.value.features.forEach(feature => {
        features.push({
          feature,
          pais: resultado.value.pais
        })
      })
    } else {
      console.error(
        `No se pudieron cargar los límites de ${fuentes[indice].pais}:`,
        resultado.reason
      )
    }
  })

  if (!features.length) {
    errorMapa.value = true
    cargandoMapa.value = false
    console.error('No se pudo cargar ninguna fuente geográfica.')
    return
  }

  crearCapasEstados(features)
  ajustarMapa()

  cargandoMapa.value = false
}

// ==========================================
// ENCUADRE DEL MAPA
// ==========================================

const ajustarMapa = () => {
  if (!instanciaMapa || !capasEstados.size) {
    if (instanciaMapa) {
      instanciaMapa.setView([23.5, -101], 5)
    }
    return
  }

  const limites = L.latLngBounds([])

  capasEstados.forEach((capa, clave) => {
    const registros = obtenerUbicacionesVisibles(clave)

    if (registros.length && capa.getBounds().isValid()) {
      limites.extend(capa.getBounds())
    }
  })

  if (limites.isValid()) {
    instanciaMapa.fitBounds(limites, {
      padding: [55, 55],
      maxZoom: 80,
      animate: true,
      duration: 0.8
    })

    if (instanciaMapa.getZoom() < 4.8) {
      instanciaMapa.setZoom(4.8, { animate: true })
    }
  } else {
    instanciaMapa.setView([23.5, -101], 5)
  }
}

// ==========================================
// SELECCIONAR LOCALIDAD
// ==========================================

const seleccionarUbicacion = (ubicacion) => {
  ubicacionSeleccionada.value = ubicacion

  const clave = obtenerClave(ubicacion)
  const capa = capasEstados.get(clave)

  if (!capa || !instanciaMapa) return

  const limites = capa.getBounds()

  if (limites.isValid()) {
    instanciaMapa.flyToBounds(limites, {
      padding: [65, 65],
      maxZoom: 7,
      duration: 1
    })

    capa.openPopup()
  }
}

// ==========================================
// CAMBIAR FILTRO
// ==========================================

const cambiarFiltro = async (nuevoFiltro) => {
  filtro.value = nuevoFiltro
  ubicacionSeleccionada.value = null

  await nextTick()

  if (!grupoEstados) return

  capasEstados.forEach((capa, clave) => {
    capa.setStyle(obtenerEstiloEstado(clave))

    const visibles = obtenerUbicacionesVisibles(clave)

    if (!visibles.length) {
      capa.closePopup()
    } else {
      capa.setPopupContent(contenidoPopup(
        visibles[0].estado,
        clave
      ))
    }
  })

  ajustarMapa()
}

// ==========================================
// INICIALIZACIÓN
// ==========================================

onMounted(async () => {
  await nextTick()

  // DETECTAR PC PARA HABILITAR ZOOM CON RUEDA
  const esPC = window.matchMedia('(pointer: fine)').matches

  instanciaMapa = L.map(mapa.value, {
    zoomControl: false,
    scrollWheelZoom: esPC,
    doubleClickZoom: true,
    touchZoom: true,
    attributionControl: true,
    minZoom: 4,
    maxZoom: 12,
    zoomSnap: 0.5,
    zoomDelta: 0.5
  })

  // MAPA BASE OPENSTREETMAP
  L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      attribution: '&copy; OpenStreetMap contributors',
      subdomains: 'abc',
      maxZoom: 19
    }
  ).addTo(instanciaMapa)

  L.control.zoom({
    position: 'bottomright'
  }).addTo(instanciaMapa)

  grupoEstados = L.featureGroup().addTo(instanciaMapa)

  instanciaMapa.setView([23.5, -101], 5)

  await cargarGeografia()

  await nextTick()

  instanciaMapa.invalidateSize()

  // CONTADOR

  const estadistica = document.querySelector(
    '.estadistica-cobertura'
  )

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
    }, {
      threshold: 0.5
    })

    observadorEstadistica.observe(estadistica)
  }

  // GSAP

  if (!movimientoReducido) {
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

// ==========================================
// ACTUALIZAR MAPA
// ==========================================

watch(filtro, async () => {
  await nextTick()

  if (instanciaMapa) {
    instanciaMapa.invalidateSize()
  }
})

// ==========================================
// LIMPIEZA
// ==========================================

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
    contextoAnimacion = null
  }

  if (instanciaMapa) {
    instanciaMapa.remove()
    instanciaMapa = null
  }

  capasEstados.clear()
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

    <!-- ESTADÍSTICA -->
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

      <!-- FILTROS SIN CANTIDADES -->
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
          Cartera activa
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
        </button>

      </div>

      <!-- MAPA -->
      <div class="area-mapa">

        <div ref="mapa" class="mapa-interactivo"></div>

        <div v-if="cargandoMapa" class="mensaje-mapa">
          Cargando cobertura geográfica...
        </div>

        <div v-if="errorMapa" class="mensaje-mapa error">
          No fue posible cargar los límites geográficos.
          Intenta actualizar la página.
        </div>

      </div>

      <!-- INFORMACIÓN INFERIOR -->
      <div class="pie-mapa">

        <div class="instruccion-mapa">
          <span class="icono-instruccion">↗</span>

          <p>
            Selecciona un estado o una localidad para explorar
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

/* ESTADÍSTICA */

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

/* CONTENEDOR */

.contenedor-mapa {
  max-width: 1180px;
  margin: auto;
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid #E8DADA;
  border-radius: 16px;
  box-shadow: 0 20px 55px rgba(37, 37, 37, 0.065);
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
  border-radius: 5px;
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
  border: 1px solid #E9E5E2;
  border-radius: 10px;
  background: #F3F2EF;
}

.mapa-interactivo {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 570px;
  background: #F3F2EF;
}

/* DESATURAR SOLAMENTE EL MAPA BASE */
.mapa-interactivo :deep(.leaflet-tile-pane) {
  filter: grayscale(0.85) saturate(0.35) brightness(1.04);
}

/* CONTROLES LEAFLET */

.mapa-interactivo :deep(.leaflet-control-zoom) {
  overflow: hidden;
  border: 1px solid #E8DADA !important;
  border-radius: 8px !important;
  box-shadow: 0 4px 15px rgba(37, 37, 37, .12) !important;
}

.mapa-interactivo :deep(.leaflet-control-zoom a) {
  width: 36px !important;
  height: 36px !important;
  color: #555 !important;
  background: #FFFFFF !important;
  border: 0 !important;
  font-size: 19px !important;
  line-height: 36px !important;
  transition: all .2s ease;
}

.mapa-interactivo :deep(.leaflet-control-zoom a:hover) {
  color: #BF0000 !important;
  background: #FCEEEE !important;
}

.mapa-interactivo :deep(.leaflet-control-attribution) {
  padding: 3px 6px;
  color: #777;
  background: rgba(255, 255, 255, .88);
  border-radius: 5px 0 0 0;
  font-family: 'Montserrat', sans-serif;
  font-size: 9px;
}

.mensaje-mapa {
  position: absolute;
  z-index: 500;
  top: 15px;
  left: 50%;
  transform: translateX(-50%);
  padding: 10px 17px;
  color: #475569;
  background: rgba(255, 255, 255, .96);
  border: 1px solid #E8DADA;
  border-radius: 7px;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  text-align: center;
  box-shadow: 0 5px 18px rgba(0, 0, 0, .08);
}

.mensaje-mapa.error {
  color: #BF0000;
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

/* DIRECTORIO */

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
  border-radius: 5px;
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
    height: 430px;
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

  .mensaje-mapa {
    width: calc(100% - 30px);
    font-size: 10px;
  }
}
</style>

<style>
/* POPUPS */

.popup-cobertura .leaflet-popup-content-wrapper {
  padding: 0;
  overflow: hidden;
  border: 1px solid #E8DADA;
  border-radius: 10px;
  box-shadow: 0 10px 35px rgba(37, 37, 37, .15);
}

.popup-cobertura .leaflet-popup-content {
  min-width: 190px;
  margin: 0;
}

.popup-cobertura .leaflet-popup-tip {
  background: #FFFFFF;
}

.popup-estado {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 17px;
  font-family: 'Montserrat', sans-serif;
}

.popup-estado-etiqueta {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.3px;
}

.popup-estado-etiqueta.activa {
  color: #BF0000;
}

.popup-estado-etiqueta.anterior {
  color: #64748B;
}

.popup-estado-nombre {
  color: #252525;
  font-family: 'Cormorant Garamond', serif;
  font-size: 26px;
  font-weight: 600;
}

.popup-estado-resumen {
  color: #777;
  font-size: 11px;
}

.popup-estado-dato {
  width: fit-content;
  padding: 6px 9px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
}

.popup-estado-dato.activa {
  color: #BF0000;
  background: #FCEEEE;
}

.popup-estado-dato.anterior {
  color: #64748B;
  background: #F1F5F9;
}

.popup-estado-lista {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px solid #E8DADA;
}

.popup-localidad {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.popup-localidad strong {
  color: #333;
  font-size: 11px;
}
</style>
