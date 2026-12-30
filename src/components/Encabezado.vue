

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import logo from '../assets/images/logo-sitio.jpg'

const secciones = [
  { id: 'presentacion', nombre: 'Inicio' },
  { id: 'perfil', nombre: 'Perfil profesional' },
  { id: 'valores', nombre: 'Valores' },
  { id: 'servicios', nombre: 'Servicios' },
  { id: 'estadisticas', nombre: 'Experiencia' },
  { id: 'cobertura', nombre: 'Cobertura' },
  { id: 'disponibilidad', nombre: 'Disponibilidad' },
  { id: 'contacto', nombre: 'Contacto' },
  { id: 'historia', nombre: 'Mi trayectoria' },
  { id: 'galeria', nombre: 'Galería' }
]

const seccionActiva = ref('presentacion')
const progreso = ref(0)

let framePendiente = null

function irASeccion(id) {
  const elemento = document.getElementById(id)
  if (!elemento) return

  const esMovil = window.matchMedia('(max-width: 599px)').matches
  const esTablet = window.matchMedia(
    '(min-width: 600px) and (max-width: 1100px)'
  ).matches

  let alturaMenu = 0

  if (esMovil) {
    const menu = document.querySelector('.indice-movil')
    alturaMenu = menu?.getBoundingClientRect().height || 0
  } else if (esTablet) {
    const menu = document.querySelector('.indice-tablet')
    alturaMenu = menu?.getBoundingClientRect().height || 0
  }

  const margen = 12

  const posicion =
    elemento.getBoundingClientRect().top +
    window.scrollY -
    alturaMenu -
    margen

  window.scrollTo({
    top: Math.max(0, posicion),
    behavior: 'smooth'
  })
}

function mostrarOpcionActiva() {
  nextTick(() => {
    const menu = document.querySelector('.navegacion-movil')
    const boton = menu?.querySelector('.movil-enlace.activo')

    if (!menu || !boton) return

    const menuRect = menu.getBoundingClientRect()
    const botonRect = boton.getBoundingClientRect()

    if (botonRect.left < menuRect.left) {
      menu.scrollBy({
        left: botonRect.left - menuRect.left - 10,
        behavior: 'smooth'
      })
    } else if (botonRect.right > menuRect.right) {
      menu.scrollBy({
        left: botonRect.right - menuRect.right + 10,
        behavior: 'smooth'
      })
    }
  })
}

// ALTURA DE REFERENCIA SEGÚN EL DISPOSITIVO
function obtenerLineaReferencia() {
  if (window.innerWidth <= 599) return 155
  if (window.innerWidth <= 1100) return 190

  return Math.min(
    Math.max(window.innerHeight * 0.28, 180),
    260
  )
}

// DETECTAR LA SECCIÓN QUE SE ENCUENTRA EN LA ZONA ACTIVA
function actualizarNavegacion() {
  const documento = document.documentElement
  const maximo = documento.scrollHeight - window.innerHeight
  const posicionScroll = window.scrollY

  // ACTUALIZAR PROGRESO
  progreso.value = maximo > 0
    ? Math.min(100, (posicionScroll / maximo) * 100)
    : 0

  const seccionesDisponibles = secciones
    .map(seccion => ({
      ...seccion,
      elemento: document.getElementById(seccion.id)
    }))
    .filter(seccion => seccion.elemento)

  if (!seccionesDisponibles.length) return

  let nuevaSeccion

  // AL INICIO DE LA PÁGINA
  if (posicionScroll <= 5) {
    nuevaSeccion = seccionesDisponibles[0].id
  }

  // AL FINAL DE LA PÁGINA
  else if (posicionScroll >= maximo - 5) {
    nuevaSeccion = seccionesDisponibles[
      seccionesDisponibles.length - 1
    ].id
  }

  // DETECCIÓN NORMAL: FUNCIONA AL SUBIR Y AL BAJAR
  else {
    const lineaReferencia = obtenerLineaReferencia()

    nuevaSeccion = seccionesDisponibles[0].id

    for (const seccion of seccionesDisponibles) {
      const posicion = seccion.elemento.getBoundingClientRect().top

      if (posicion <= lineaReferencia) {
        nuevaSeccion = seccion.id
      }
    }
  }

  if (seccionActiva.value !== nuevaSeccion) {
    seccionActiva.value = nuevaSeccion
    mostrarOpcionActiva()
  }
}

// EVITAR CÁLCULOS REPETIDOS DURANTE EL SCROLL
function programarActualizacion() {
  if (framePendiente !== null) return

  framePendiente = requestAnimationFrame(() => {
    actualizarNavegacion()
    framePendiente = null
  })
}

onMounted(() => {
  window.addEventListener(
    'scroll',
    programarActualizacion,
    { passive: true }
  )

  window.addEventListener(
    'resize',
    programarActualizacion
  )

  nextTick(() => {
    actualizarNavegacion()
  })
})

onUnmounted(() => {
  window.removeEventListener(
    'scroll',
    programarActualizacion
  )

  window.removeEventListener(
    'resize',
    programarActualizacion
  )

  if (framePendiente !== null) {
    cancelAnimationFrame(framePendiente)
  }
})
</script>


<template>
  <header class="encabezado">

    <!-- ESCRITORIO -->
    <aside class="indice-lateral">
      <div class="marca">
        <img :src="logo" alt="Mi Conta Brenda" class="logo" />
        <span class="marca-descripcion">C.P. BRENDA GARCÍA</span>
      </div>

      <div class="marca-separador"></div>
      <div class="navegacion-titulo">EXPLORA EL SITIO</div>

      <nav class="navegacion-desktop" aria-label="Navegación principal">
        <button
          v-for="(seccion, index) in secciones"
          :key="seccion.id"
          class="enlace-navegacion"
          :class="{ activo: seccionActiva === seccion.id }"
          :aria-current="seccionActiva === seccion.id ? 'location' : undefined"
          @click="irASeccion(seccion.id)"
        >
          <span class="numero-enlace">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <span class="nombre-enlace">{{ seccion.nombre }}</span>
          <span v-if="seccionActiva === seccion.id" class="indicador-activo"></span>
        </button>
      </nav>

      <div class="lateral-inferior">
        
        <div class="progreso-fondo">
          <div class="progreso-relleno" :style="{ width: `${progreso}%` }"></div>
        </div>
        <span class="lateral-pie">C.P. BRENDA GARCÍA</span>
      </div>
    </aside>

    <!-- TABLET / IPAD -->
    <div class="indice-tablet">
      <div class="tablet-superior">
        <div class="tablet-marca">
          <img :src="logo" alt="Mi Conta Brenda" class="tablet-logo" />
          <div class="tablet-identidad">
            <span class="tablet-nombre">C.P. BRENDA GARCÍA</span>
            <span class="tablet-descripcion">ASESORÍA CONTABLE</span>
          </div>
        </div>

        <div class="tablet-seccion">
          <span class="tablet-etiqueta">ESTÁS EXPLORANDO</span>
          <strong>{{ secciones.find(s => s.id === seccionActiva)?.nombre || 'Presentación' }}</strong>
        </div>

        <div class="tablet-contador">
          <span>{{ String(secciones.findIndex(s => s.id === seccionActiva) + 1).padStart(2, '0') }}</span>
          <small>/ {{ secciones.length }}</small>
        </div>
      </div>

      <div class="tablet-progreso">
        <div class="tablet-progreso-relleno" :style="{ width: `${progreso}%` }"></div>
      </div>

      <nav class="navegacion-tablet" aria-label="Secciones del sitio">
        <button
          v-for="(seccion, index) in secciones"
          :key="seccion.id"
          class="tablet-enlace"
          :class="{ activo: seccionActiva === seccion.id }"
          @click="irASeccion(seccion.id)"
        >
          <span class="tablet-numero">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="tablet-nombre">{{ seccion.nombre }}</span>
        </button>
      </nav>
    </div>

    <!-- CELULAR -->
    <div class="indice-movil">
      <div class="movil-superior">
        <div class="movil-marca">
          <img :src="logo" alt="Mi Conta Brenda" class="movil-logo" />
          <div class="movil-identidad">
            <span class="movil-titulo">C.P. BRENDA GARCÍA</span>
            <span class="movil-subtitulo">ASESORÍA CONTABLE</span>
          </div>
        </div>

        <div class="movil-contador">
          <strong>{{ String(secciones.findIndex(s => s.id === seccionActiva) + 1).padStart(2, '0') }}</strong>
          <span>/ {{ secciones.length }}</span>
        </div>
      </div>

      <div class="movil-seccion-activa">
        <span class="movil-punto"></span>
        <span class="movil-nombre-activo">
          {{ secciones.find(s => s.id === seccionActiva)?.nombre || 'Presentación' }}
        </span>
      </div>

      <div class="movil-progreso">
        <div class="movil-progreso-relleno" :style="{ width: `${progreso}%` }"></div>
      </div>

      <nav class="navegacion-movil" aria-label="Secciones del sitio">
        <button
          v-for="(seccion, index) in secciones"
          :key="seccion.id"
          class="movil-enlace"
          :class="{ activo: seccionActiva === seccion.id }"
          :aria-label="seccion.nombre"
          :aria-current="seccionActiva === seccion.id ? 'location' : undefined"
          @click="irASeccion(seccion.id)"
        >
          {{ String(index + 1).padStart(2, '0') }}
        </button>
      </nav>
    </div>

  </header>
</template>

<style scoped>
.encabezado,
.encabezado * {
  box-sizing: border-box;
}

.encabezado {
  font-family: 'Montserrat', sans-serif;
}

button {
  font: inherit;
}

/* ESCRITORIO */
.indice-lateral {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 1000;
  width: 250px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 22px 22px 20px;
  background: var(--color-fondo);
  border-right: 1px solid var(--color-borde);
}

.marca {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.logo {
  display: block;
  width: 125px;
  max-width: 100%;
  height: 75px;
  object-fit: contain;
}

.marca-descripcion {
  color: var(--color-principal);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.8px;
}

.marca-separador {
  height: 1px;
  margin: 18px 0;
  flex-shrink: 0;
  background: var(--color-borde);
}

.navegacion-titulo {
  margin-bottom: 15px;
  flex-shrink: 0;
  color: var(--color-texto-secundario);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.navegacion-desktop {
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}

.enlace-navegacion {
  position: relative;
  width: 100%;
  min-height: 45px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 10px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--color-texto-secundario);
  text-align: left;
  cursor: pointer;
  transition: background .25s ease, color .25s ease;
}

.enlace-navegacion:hover,
.enlace-navegacion.activo {
  background: var(--color-seleccion);
  color: var(--color-principal);
}

.numero-enlace {
  min-width: 25px;
  font-size: 12px;
  font-weight: 700;
}

.nombre-enlace {
  font-size: 14px;
  font-weight: 600;
}

.indicador-activo {
  position: absolute;
  right: 0;
  width: 3px;
  height: 22px;
  border-radius: 5px 0 0 5px;
  background: var(--color-principal);
}

.lateral-inferior {
  margin-top: 15px;
  flex-shrink: 0;
}

.progreso-texto {
  display: flex;
  justify-content: space-between;
  margin-bottom: 9px;
  color: var(--color-texto-secundario);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
}

.progreso-fondo,
.tablet-progreso,
.movil-progreso {
  width: 100%;
  height: 3px;
  overflow: hidden;
  background: var(--color-borde);
}

.progreso-relleno,
.tablet-progreso-relleno,
.movil-progreso-relleno {
  height: 100%;
  background: var(--color-principal);
  transition: width .3s ease;
}

.lateral-pie {
  display: block;
  margin-top: 18px;
  color: var(--color-texto-secundario);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

/* TABLET */
.indice-tablet {
  display: none;
}

@media (min-width: 600px) and (max-width: 1100px) {
  .indice-lateral {
    display: none;
  }

  .indice-tablet {
    position: fixed;
    inset: 0 0 auto;
    z-index: 1000;
    display: block;
    width: 100%;
    background: var(--color-fondo);
    border-bottom: 1px solid var(--color-borde);
    box-shadow: 0 5px 20px rgba(37, 37, 37, .04);
  }

  .tablet-superior {
    min-height: 82px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 7px 25px;
  }

  .tablet-marca {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .tablet-logo {
    width: 85px;
    height: 55px;
    flex-shrink: 0;
    object-fit: contain;
  }

  .tablet-identidad,
  .tablet-seccion {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }

  .tablet-nombre {
    color: var(--color-texto);
    font-size: 13px;
    font-weight: 800;
    letter-spacing: .8px;
  }

  .tablet-descripcion,
  .tablet-etiqueta {
    color: var(--color-principal);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1px;
  }

  .tablet-seccion {
    text-align: right;
  }

  .tablet-etiqueta {
    color: var(--color-texto-secundario);
  }

  .tablet-seccion strong {
    color: var(--color-principal);
    font-family: 'Cormorant Garamond', serif;
    font-size: 23px;
    font-weight: 600;
  }

  .tablet-contador {
    display: flex;
    align-items: baseline;
    gap: 3px;
    flex-shrink: 0;
    color: var(--color-principal);
  }

  .tablet-contador span {
    font-size: 25px;
    font-weight: 800;
  }

  .tablet-contador small {
    color: var(--color-texto-secundario);
    font-size: 11px;
  }

  .navegacion-tablet {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 7px;
    padding: 10px 25px 12px;
    max-height: 115px;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  }

  .tablet-enlace {
    min-width: 0;
    min-height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 5px 4px;
    border: 1px solid transparent;
    border-radius: 4px;
    background: var(--color-fondo-suave);
    color: var(--color-texto-secundario);
    cursor: pointer;
  }

  .tablet-enlace.activo {
    border-color: var(--color-principal);
    background: var(--color-seleccion);
    color: var(--color-principal);
  }

  .tablet-numero {
    flex-shrink: 0;
    font-size: 11px;
    font-weight: 800;
  }

  .tablet-nombre {
    overflow: hidden;
    font-size: 11px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

/* CELULAR */
.indice-movil {
  display: none;
}

@media (max-width: 599px) {
  .indice-lateral,
  .indice-tablet {
    display: none;
  }

  .indice-movil {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    display: block;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    overflow: hidden;
    background: var(--color-fondo);
    border-bottom: 1px solid var(--color-borde);
    box-shadow: 0 4px 18px rgba(37, 37, 37, .05);
  }

  .movil-superior {
    min-height: 55px;
    width: 100%;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 5px 10px;
  }

  .movil-marca {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
    flex: 1 1 auto;
    overflow: hidden;
  }

  .movil-logo {
    width: 52px;
    height: 36px;
    flex: 0 0 52px;
    object-fit: contain;
  }

  .movil-identidad {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    overflow: hidden;
  }

  .movil-titulo,
  .movil-subtitulo {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .movil-titulo {
    color: var(--color-texto);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: .4px;
  }

  .movil-subtitulo {
    color: var(--color-principal);
    font-size: 8px;
    font-weight: 700;
    letter-spacing: .8px;
  }

  .movil-contador {
    display: flex;
    align-items: baseline;
    gap: 3px;
    flex: 0 0 auto;
    white-space: nowrap;
    color: var(--color-principal);
  }

  .movil-contador strong {
    font-size: 20px;
    font-weight: 800;
  }

  .movil-contador span {
    color: var(--color-texto-secundario);
    font-size: 10px;
  }

  .movil-seccion-activa {
    min-height: 30px;
    width: 100%;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 0 17px;
    overflow: hidden;
    color: var(--color-texto);
    font-size: 11px;
    font-weight: 700;
  }

  .movil-punto {
    width: 7px;
    height: 7px;
    flex: 0 0 7px;
    border-radius: 50%;
    background: var(--color-principal);
    box-shadow: 0 0 0 4px var(--color-seleccion);
  }

  .movil-nombre-activo {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .movil-progreso {
    width: 100%;
    max-width: 100%;
  }

  .navegacion-movil {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 5px;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    padding: 9px 10px 12px;
    overflow-x: auto;
    overflow-y: hidden;
    overscroll-behavior-x: contain;
    -webkit-overflow-scrolling: touch;
    touch-action: pan-x;

    /* Ocultar la barra sin desactivar el desplazamiento */
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .navegacion-movil::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }

  .movil-enlace {
    flex: 0 0 34px;
    width: 34px;
    min-width: 34px;
    max-width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 1px solid var(--color-borde);
    border-radius: 50%;
    background: var(--color-fondo);
    color: var(--color-texto-secundario);
    font-size: 10px;
    font-weight: 700;
    cursor: pointer;
    touch-action: pan-x;
    transition: all .25s ease;
  }

  .movil-enlace.activo {
    border-color: var(--color-principal);
    background: var(--color-principal);
    color: var(--color-neutro);
    transform: translateY(-2px);
    box-shadow: 0 3px 8px rgba(191, 0, 0, .18);
  }
}

/* MOVIMIENTO REDUCIDO */
@media (prefers-reduced-motion: reduce) {
  .encabezado *,
  .encabezado *::before,
  .encabezado *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}
/* OCULTAR BARRA DE DESPLAZAMIENTO SOLO EN ESCRITORIO */
@media (min-width: 1101px) {
  .navegacion-desktop {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .navegacion-desktop::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }
}
/* ========================================
   CELULAR EN POSICIÓN HORIZONTAL
   NAVEGACIÓN CON BOTONES CIRCULARES
======================================== */

@media (min-width: 600px) and (max-width: 950px)
  and (orientation: landscape)
  and (max-height: 600px) {

  .tablet-superior {
    min-height: 65px;
    padding: 4px 16px;
  }

  .tablet-logo {
    width: 65px;
    height: 45px;
  }

  .tablet-seccion strong {
    font-size: 20px;
  }

  .navegacion-tablet {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 8px 12px;
    max-height: none;
    overflow-x: auto;
    overflow-y: hidden;
  }

  .tablet-enlace {
    flex: 0 0 36px;
    width: 36px;
    min-width: 36px;
    max-width: 36px;
    height: 36px;
    min-height: 36px;
    padding: 0;
    gap: 0;
    justify-content: center;
    border-radius: 50%;
  }

  .tablet-numero {
    font-size: 11px;
  }

  .tablet-nombre {
    display: none;
  }
}

/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  /* MENÚ LATERAL */
  .indice-lateral {
    width: 300px;
    padding: 35px 28px 30px;
  }

  /* IDENTIDAD */
  .marca {
    gap: 10px;
  }

  .logo {
    width: 165px;
    height: 100px;
  }

  .marca-descripcion {
    font-size: 11px;
    letter-spacing: 2px;
  }

  .marca-separador {
    margin: 27px 0;
  }

  /* TÍTULO DE NAVEGACIÓN */
  .navegacion-titulo {
    margin-bottom: 22px;
    font-size: 13px;
    letter-spacing: 1.8px;
  }

  /* ENLACES */
  .navegacion-desktop {
    gap: 9px;
  }

  .enlace-navegacion {
    min-height: 58px;
    gap: 15px;
    padding: 0 13px;
    border-radius: 7px;
  }

  .numero-enlace {
    min-width: 30px;
    font-size: 14px;
  }

  .nombre-enlace {
    font-size: 16px;
  }

  .indicador-activo {
    width: 4px;
    height: 28px;
  }

  /* PIE */
  .lateral-inferior {
    margin-top: 22px;
  }

  .progreso-fondo {
    height: 4px;
  }

  .lateral-pie {
    margin-top: 23px;
    font-size: 11px;
    letter-spacing: 1.8px;
  }
}
/* ========================================
   PANTALLA 1440 × 2560
   AJUSTAR NAVEGACIÓN LATERAL
======================================== */

@media (min-width: 1200px)
  and (max-width: 1600px)
  and (min-height: 2200px)
  and (orientation: portrait) {

  .indice-lateral {
    width: 260px;
    padding: 30px 22px 25px;
  }

  .logo {
    width: 155px;
    height: 95px;
  }

  .marca-descripcion {
    font-size: 11px;
    letter-spacing: 1.5px;
  }

  .marca-separador {
    margin: 22px 0;
  }

  .navegacion-titulo {
    margin-bottom: 20px;
    font-size: 13px;
  }

  .navegacion-desktop {
    gap: 9px;
  }

  .enlace-navegacion {
    min-height: 55px;
    gap: 12px;
    padding: 0 10px;
  }

  .numero-enlace {
    min-width: 27px;
    font-size: 13px;
  }

  .nombre-enlace {
    font-size: 15px;
  }

  .indicador-activo {
    width: 4px;
    height: 25px;
  }

  .lateral-inferior {
    margin-top: 20px;
  }

  .progreso-fondo {
    height: 4px;
  }

  .lateral-pie {
    margin-top: 20px;
    font-size: 11px;
    letter-spacing: 1.5px;
  }

}
</style>