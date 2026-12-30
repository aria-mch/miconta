
<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'

const universoRef = ref(null)
const centroRef = ref(null)

const nodosRefs = {}

const idsNodos = ['personalizada', 'grupales', 'institucionales', 'actualizacion']

const posiciones = ref({
  personalizada: { x: 0, y: 0 },
  grupales: { x: 0, y: 0 },
  institucionales: { x: 0, y: 0 },
  actualizacion: { x: 0, y: 0 }
})

const conexiones = ref({})
const nodoActivo = ref(null)
const nodoRegresando = ref(null)

let inicioX = 0
let inicioY = 0
let animacionConexion = null

function esMovil() {
  return window.matchMedia('(max-width: 650px)').matches
}

function asignarNodo(elemento, id) {
  if (elemento) nodosRefs[id] = elemento
}

function actualizarConexiones() {
  const universo = universoRef.value
  const centro = centroRef.value

  if (!universo || !centro) return

  const svg = universo.querySelector('.conexiones')
  if (!svg) return

  const svgRect = svg.getBoundingClientRect()
  if (!svgRect.width || !svgRect.height) return

  const centroRect = centro.getBoundingClientRect()

  const inicio = {
    x: ((centroRect.left + centroRect.width / 2 - svgRect.left) / svgRect.width) * 1000,
    y: ((centroRect.top + centroRect.height / 2 - svgRect.top) / svgRect.height) * 600
  }

  const nuevasConexiones = {}

  idsNodos.forEach((id) => {
    const nodo = nodosRefs[id]
    if (!nodo) return

    const rect = nodo.getBoundingClientRect()

    const fin = {
      x: ((rect.left + rect.width / 2 - svgRect.left) / svgRect.width) * 1000,
      y: ((rect.top + rect.height / 2 - svgRect.top) / svgRect.height) * 600
    }

    const control1 = {
      x: inicio.x + (fin.x - inicio.x) * 0.35,
      y: inicio.y + (fin.y - inicio.y) * 0.15
    }

    const control2 = {
      x: inicio.x + (fin.x - inicio.x) * 0.75,
      y: inicio.y + (fin.y - inicio.y) * 0.85
    }

    nuevasConexiones[id] =
      `M${inicio.x} ${inicio.y} C${control1.x} ${control1.y}, ${control2.x} ${control2.y}, ${fin.x} ${fin.y}`
  })

  conexiones.value = nuevasConexiones
}

function programarActualizacion() {
  if (animacionConexion) cancelAnimationFrame(animacionConexion)

  animacionConexion = requestAnimationFrame(() => {
    actualizarConexiones()
    animacionConexion = null
  })
}

async function iniciarArrastre(evento, id) {
  if (esMovil()) return
  if (evento.button !== undefined && evento.button !== 0) return

  evento.preventDefault()

  nodoActivo.value = id
  nodoRegresando.value = null

  inicioX = evento.clientX - posiciones.value[id].x
  inicioY = evento.clientY - posiciones.value[id].y

  evento.currentTarget.setPointerCapture(evento.pointerId)

  await nextTick()
  actualizarConexiones()
}

function moverNodo(evento, id) {
  if (esMovil() || nodoActivo.value !== id) return

  posiciones.value[id] = {
    x: evento.clientX - inicioX,
    y: evento.clientY - inicioY
  }

  programarActualizacion()
}

async function soltarNodo(evento, id) {
  if (esMovil() || nodoActivo.value !== id) return

  nodoActivo.value = null
  nodoRegresando.value = id
  posiciones.value[id] = { x: 0, y: 0 }

  await nextTick()
  programarActualizacion()
}

function terminarRegreso(evento, id) {
  if (evento.propertyName !== 'transform') return
  if (nodoRegresando.value !== id) return

  nodoRegresando.value = null
  actualizarConexiones()
}

onMounted(async () => {
  await nextTick()
  actualizarConexiones()
  window.addEventListener('resize', programarActualizacion)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', programarActualizacion)

  if (animacionConexion) {
    cancelAnimationFrame(animacionConexion)
  }
})
</script>

<template>
  <section class="asesorias">
    <div class="contenido-asesorias">

      <header class="intro-asesorias">
        <span class="sobrelinea">
          <i></i>
          ASESORÍA Y ACOMPAÑAMIENTO
          <i></i>
        </span>

        <h2>
          Orientación
          <span>para cada necesidad.</span>
        </h2>

        <p>
          Conectamos tus necesidades con la orientación adecuada.
          Conoce las áreas en las que podemos ayudarte.
        </p>
      </header>

      <div ref="universoRef" class="universo-asesorias">

        <div class="orbita orbita-externa"></div>
        <div class="orbita orbita-media"></div>
        <div class="orbita orbita-interna"></div>

        <div class="destello destello-uno"></div>
        <div class="destello destello-dos"></div>
        <div class="destello destello-tres"></div>

        

        <svg
          class="conexiones"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="gradiente-lineas">
              <stop offset="0%" stop-color="#BF0000" stop-opacity=".15"/>
              <stop offset="50%" stop-color="#BF0000" stop-opacity=".8"/>
              <stop offset="100%" stop-color="#CC3535" stop-opacity=".2"/>
            </linearGradient>
          </defs>

          <path class="conexion" :d="conexiones.personalizada || 'M500 300 Q380 180 280 115'"/>
          <path class="conexion" :d="conexiones.grupales || 'M500 300 Q620 180 720 115'"/>
          <path class="conexion" :d="conexiones.institucionales || 'M500 300 Q760 420 720 490'"/>
          <path class="conexion" :d="conexiones.actualizacion || 'M500 300 Q240 420 280 490'"/>

          <circle class="pulso pulso-uno" r="5">
            <animateMotion dur="4s" repeatCount="indefinite" :path="conexiones.personalizada || 'M500 300 Q380 180 280 115'"/>
          </circle>

          <circle class="pulso pulso-dos" r="5">
            <animateMotion dur="4.8s" repeatCount="indefinite" :path="conexiones.grupales || 'M500 300 Q620 180 720 115'"/>
          </circle>

          <circle class="pulso pulso-tres" r="5">
            <animateMotion dur="4.4s" repeatCount="indefinite" :path="conexiones.institucionales || 'M500 300 Q760 420 720 490'"/>
          </circle>

          <circle class="pulso pulso-cuatro" r="5">
            <animateMotion dur="5s" repeatCount="indefinite" :path="conexiones.actualizacion || 'M500 300 Q240 420 280 490'"/>
          </circle>
        </svg>

        <div ref="centroRef" class="centro-asesorias">
          <div class="centro-anillo"></div>
          <div class="centro-anillo centro-anillo-dos"></div>

          <div class="centro-contenido">
            <span class="centro-monograma">B</span>
            <span class="centro-nombre">ASESORÍAS</span>
            <span class="centro-descripcion">Presenciales y en línea</span>
          </div>

          <span class="centro-punto"></span>
        </div>

        <article
          :ref="(elemento) => asignarNodo(elemento, 'personalizada')"
          class="nodo nodo-personalizada"
          :class="{ arrastrando: nodoActivo === 'personalizada', regresando: nodoRegresando === 'personalizada' }"
          :style="{ transform: `translate(${posiciones.personalizada.x}px, ${posiciones.personalizada.y}px)` }"
          @pointerdown="iniciarArrastre($event, 'personalizada')"
          @pointermove="moverNodo($event, 'personalizada')"
          @pointerup="soltarNodo($event, 'personalizada')"
          @pointercancel="soltarNodo($event, 'personalizada')"
          @transitionend="terminarRegreso($event, 'personalizada')"
        >
          <span class="nodo-numero">01</span>
          <div class="nodo-icono">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="3.5"/>
              <path d="M5 20c.5-3.5 2.8-5.5 7-5.5s6.5 2 7 5.5"/>
              <path d="M18 5v5M15.5 7.5h5"/>
            </svg>
          </div>
          <div class="nodo-texto">
            <span class="nodo-categoria">ATENCIÓN INDIVIDUAL</span>
            <h3>Asesoría personalizada 1:1</h3>
            <p>Orientación individual de acuerdo con cada necesidad.</p>
          </div>
          <span class="nodo-indicador"></span>
        </article>

        <article
          :ref="(elemento) => asignarNodo(elemento, 'grupales')"
          class="nodo nodo-grupales"
          :class="{ arrastrando: nodoActivo === 'grupales', regresando: nodoRegresando === 'grupales' }"
          :style="{ transform: `translate(${posiciones.grupales.x}px, ${posiciones.grupales.y}px)` }"
          @pointerdown="iniciarArrastre($event, 'grupales')"
          @pointermove="moverNodo($event, 'grupales')"
          @pointerup="soltarNodo($event, 'grupales')"
          @pointercancel="soltarNodo($event, 'grupales')"
          @transitionend="terminarRegreso($event, 'grupales')"
        >
          <span class="nodo-numero">02</span>
          <div class="nodo-icono">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="9" cy="8" r="3"/>
              <circle cx="17" cy="9" r="2.5"/>
              <path d="M2.5 20c.4-3.5 2.5-5.5 6.5-5.5s6.1 2 6.5 5.5"/>
              <path d="M15 14c3.8-.3 5.8 1.6 6.2 4.5"/>
            </svg>
          </div>
          <div class="nodo-texto">
            <span class="nodo-categoria">APRENDIZAJE COMPARTIDO</span>
            <h3>Asesorías grupales</h3>
            <p>Espacios de orientación e intercambio de conocimientos.</p>
          </div>
          <span class="nodo-indicador"></span>
        </article>

        <article
          :ref="(elemento) => asignarNodo(elemento, 'institucionales')"
          class="nodo nodo-institucionales"
          :class="{ arrastrando: nodoActivo === 'institucionales', regresando: nodoRegresando === 'institucionales' }"
          :style="{ transform: `translate(${posiciones.institucionales.x}px, ${posiciones.institucionales.y}px)` }"
          @pointerdown="iniciarArrastre($event, 'institucionales')"
          @pointermove="moverNodo($event, 'institucionales')"
          @pointerup="soltarNodo($event, 'institucionales')"
          @pointercancel="soltarNodo($event, 'institucionales')"
          @transitionend="terminarRegreso($event, 'institucionales')"
        >
          <span class="nodo-numero">03</span>
          <div class="nodo-icono">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M3 21h18M5 21V8l7-4 7 4v13"/>
              <path d="M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01"/>
            </svg>
          </div>
          <div class="nodo-texto">
            <span class="nodo-categoria">ACOMPAÑAMIENTO ORGANIZACIONAL</span>
            <h3>Asesorías institucionales</h3>
            <p>Orientación dirigida a instituciones y organizaciones.</p>
          </div>
          <span class="nodo-indicador"></span>
        </article>

        <article
          :ref="(elemento) => asignarNodo(elemento, 'actualizacion')"
          class="nodo nodo-actualizacion"
          :class="{ arrastrando: nodoActivo === 'actualizacion', regresando: nodoRegresando === 'actualizacion' }"
          :style="{ transform: `translate(${posiciones.actualizacion.x}px, ${posiciones.actualizacion.y}px)` }"
          @pointerdown="iniciarArrastre($event, 'actualizacion')"
          @pointermove="moverNodo($event, 'actualizacion')"
          @pointerup="soltarNodo($event, 'actualizacion')"
          @pointercancel="soltarNodo($event, 'actualizacion')"
          @transitionend="terminarRegreso($event, 'actualizacion')"
        >
          <span class="nodo-numero">04</span>
          <div class="nodo-icono">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 4h14v16H5z"/>
              <path d="M8 8h8M8 12h5M8 16h3"/>
              <path d="m15 15 2 2 4-4"/>
            </svg>
          </div>
          <div class="nodo-texto">
            <span class="nodo-categoria">ACTUALIZACIÓN PROFESIONAL</span>
            <h3>Actualización y revisión</h3>
            <p>Revisión y actualización de conocimientos para contadores.</p>
          </div>
          <span class="nodo-indicador"></span>
        </article>

      </div>

      <footer class="pie-asesorias">
        <span class="pie-linea"></span>
        <p>
          Cada situación es diferente.
          <strong>Encuentra orientación para tu caso.</strong>
        </p>
        <span class="pie-linea"></span>
      </footer>

    </div>
  </section>
</template>

<style scoped>
.asesorias {
  position: relative;
  width: 100%;
  padding: 35px 5% 75px;
  overflow: hidden;
  background: #FAF7F7;
  box-sizing: border-box;
}

.contenido-asesorias {
  max-width: 1250px;
  margin: 0 auto;
}

/* ENCABEZADO */
.intro-asesorias {
  max-width: 700px;
  margin: 0 auto 35px;
  text-align: center;
}

.sobrelinea {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
}

.sobrelinea i {
  width: 25px;
  height: 1px;
  background: #CC3535;
}
.intro-asesorias h2 {
  margin: 0;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.intro-asesorias h2 span {
  display: block;
  color: var(--color-principal);
  font-style: italic;
}

.intro-asesorias p {
  max-width: 470px;
  margin: 23px auto 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
}

/* UNIVERSO */
.universo-asesorias {
  position: relative;
  width: 100%;
  height: 590px;
  margin: 0 auto;
}

/* ÓRBITAS */
.orbita {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 1px solid rgba(191, 0, 0, .11);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.orbita-externa {
  width: 530px;
  height: 530px;
  border-style: dashed;
}

.orbita-media {
  width: 410px;
  height: 410px;
  border-color: rgba(191, 0, 0, .14);
}

.orbita-interna {
  width: 285px;
  height: 285px;
  border-style: dashed;
  border-color: rgba(191, 0, 0, .12);
}

/* DESTELLOS */
.destello {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #BF0000;
  border-radius: 50%;
  box-shadow:
    0 0 0 5px rgba(191, 0, 0, .08),
    0 0 18px rgba(191, 0, 0, .4);
  animation: latido 2.5s ease-in-out infinite;
}

.destello-uno { top: 17%; left: 22%; }
.destello-dos { top: 70%; right: 17%; animation-delay: .8s; }
.destello-tres { top: 20%; right: 27%; animation-delay: 1.5s; }

@keyframes latido {
  0%, 100% { transform: scale(.7); opacity: .45; }
  50% { transform: scale(1.4); opacity: 1; }
}

.decoracion {
  position: absolute;
  color: rgba(191, 0, 0, .18);
  font-family: 'Cormorant Garamond', serif;
  pointer-events: none;
}

.decoracion-a {
  top: 43%;
  left: 8%;
  font-size: 65px;
  font-weight: 600;
}

.decoracion-b {
  top: 12%;
  right: 10%;
  font-size: 35px;
}

.decoracion-c {
  bottom: 8%;
  left: 30%;
  font-size: 30px;
}

/* LÍNEAS */
.conexiones {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.conexion {
  fill: none;
  stroke: url(#gradiente-lineas);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 5 8;
  animation: recorrer-linea 16s linear infinite;
}

@keyframes recorrer-linea {
  to { stroke-dashoffset: -130; }
}

.pulso {
  fill: #BF0000;
  filter: drop-shadow(0 0 5px rgba(191, 0, 0, .5));
}

/* CENTRO */
.centro-asesorias {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 165px;
  height: 165px;
  border-radius: 50%;
  background: radial-gradient(circle, #FFFFFF 35%, #FCEEEE 100%);
  box-shadow:
    0 0 0 12px rgba(191, 0, 0, .035),
    0 12px 40px rgba(100, 0, 0, .12);
  transform: translate(-50%, -50%);
}

.centro-anillo {
  position: absolute;
  inset: -10px;
  border: 1px solid rgba(191, 0, 0, .35);
  border-top-color: transparent;
  border-radius: 50%;
}

.centro-anillo-dos {
  inset: -19px;
  border-color: rgba(191, 0, 0, .12);
  border-bottom-color: transparent;
}

.centro-contenido {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.centro-monograma {
  color: #BF0000;
  font-family: 'Cormorant Garamond', serif;
  font-size: 55px;
  font-weight: 600;
  line-height: .9;
}

.centro-nombre {
  margin-top: 9px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.6px;
}

.centro-descripcion {
  margin-top: 7px;
  color: #000000;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
}

.centro-punto {
  position: absolute;
  top: 12px;
  right: 22px;
  width: 9px;
  height: 9px;
  background: #BF0000;
  border-radius: 50%;
  box-shadow: 0 0 0 5px rgba(191, 0, 0, .1);
  animation: latido 2s infinite;
}

/* NODOS */
.nodo {
  position: absolute;
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 14px;
  width: 290px;
  min-height: 110px;
  padding: 16px 19px;
  background: rgba(255, 255, 255, .92);
  border: 1px solid rgba(191, 0, 0, .13);
  border-radius: 60px;
  box-shadow: 0 8px 25px rgba(80, 0, 0, .055);
  backdrop-filter: blur(8px);
  box-sizing: border-box;
  animation: flotar-nodo 5s ease-in-out infinite;
  transition:
    transform .55s cubic-bezier(.2, .8, .2, 1),
    border-color .3s ease,
    box-shadow .3s ease;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}

.nodo:hover {
  border-color: #BF0000;
  box-shadow: 0 12px 32px rgba(80, 0, 0, .13);
}

.nodo.arrastrando {
  z-index: 10;
  cursor: grabbing;
  animation: none !important;
  transition: none !important;
  box-shadow: 0 18px 40px rgba(80, 0, 0, .18);
  border-color: #BF0000;
}

.nodo.regresando {
  animation: none !important;
  transition: transform .55s cubic-bezier(.2, .8, .2, 1);
}

@keyframes flotar-nodo {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -8px; }
}

.nodo-numero {
  position: absolute;
  top: -8px;
  left: 55px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
}

.nodo-icono {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  color: #BF0000;
  background: #FCEEEE;
  border-radius: 50%;
}

.nodo-icono svg {
  width: 27px;
  height: 27px;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nodo-texto {
  min-width: 0;
  padding-right: 7px;
}

.nodo-categoria {
  display: block;
  margin-bottom: 5px;
  color: #999999;
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .8px;
  line-height: 1.4;
}

.nodo h3 {
  margin: 0;
  color: #252525;
  font-family: 'Montserrat', sans-serif;
  font-size: 19px;
  font-weight: 800;
  line-height: 1.3;
}

.nodo p {
  margin: 5px 0 0;
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  line-height: 1.55;
}

.nodo-indicador {
  position: absolute;
  right: 15px;
  top: 50%;
  width: 7px;
  height: 7px;
  background: #BF0000;
  border-radius: 50%;
  transform: translateY(-50%);
  box-shadow: 0 0 0 4px rgba(191, 0, 0, .08);
}

/* POSICIONES */
.nodo-personalizada {
  top: 4%;
  left: 5%;
  animation-delay: -.5s;
}

.nodo-grupales {
  top: 4%;
  right: 5%;
  animation-delay: -1.5s;
}

.nodo-institucionales {
  bottom: 1%;
  right: 5%;
  animation-delay: -2.5s;
}

.nodo-actualizacion {
  bottom: 1%;
  left: 5%;
  animation-delay: -1s;
}

/* PIE */
.pie-asesorias {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 15px;
}

.pie-asesorias p {
  margin: 0;
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  text-align: center;
}

.pie-asesorias strong {
  color: #BF0000;
  font-weight: 700;
}

.pie-linea {
  width: 35px;
  height: 1px;
  background: #BF0000;
  opacity: .5;
}


/* ========================================
   MONITOR AMPLIO — 1500px EN ADELANTE
======================================== */

@media (min-width: 1800px) {
  .asesorias {
    padding: 55px 4% 85px;
  }

  .contenido-asesorias {
    max-width: 1550px;
  }

  .intro-asesorias {
    max-width: 850px;
    margin-bottom: 40px;
  }

  .intro-asesorias h2 {
    font-size: 4.2rem;
  }

  .intro-asesorias p {
    max-width: 600px;
    font-size: 1rem;
  }

  .universo-asesorias {
    height: 680px;
  }

  .orbita-externa {
    width: 600px;
    height: 600px;
  }

  .orbita-media {
    width: 465px;
    height: 465px;
  }

  .orbita-interna {
    width: 320px;
    height: 320px;
  }

  .nodo {
    width: 330px;
    min-height: 125px;
    padding: 19px 22px;
    gap: 17px;
  }

  .nodo-icono {
    width: 60px;
    height: 60px;
  }

  .nodo-icono svg {
    width: 30px;
    height: 30px;
  }

  .nodo h3 {
    font-size: 21px;
  }

  .nodo p {
    font-size: 13px;
  }

  .nodo-categoria {
    font-size: 10px;
  }

  .nodo-personalizada,
  .nodo-actualizacion {
    left: 7%;
  }

  .nodo-grupales,
  .nodo-institucionales {
    right: 7%;
  }

  .pie-asesorias {
    margin-top: 20px;
  }
}

/* ========================================
   LAPTOP — 1101px A 1499px
======================================== */

@media (min-width: 1101px) and (max-width: 1499px) {
  .contenido-asesorias {
    max-width: 1300px;
  }

  .universo-asesorias {
    height: 610px;
  }

  .nodo {
    width: 300px;
  }

  .nodo-personalizada,
  .nodo-actualizacion {
    left: 3%;
  }

  .nodo-grupales,
  .nodo-institucionales {
    right: 3%;
  }
}

/* ========================================
   TABLET HORIZONTAL — 951px A 1100px
======================================== */

@media (min-width: 951px) and (max-width: 1100px) {
  .asesorias {
    padding: 45px 3% 65px;
  }

  .universo-asesorias {
    height: 560px;
  }

  .orbita-externa {
    width: 470px;
    height: 470px;
  }

  .orbita-media {
    width: 370px;
    height: 370px;
  }

  .orbita-interna {
    width: 260px;
    height: 260px;
  }

  .nodo {
    width: 250px;
    min-height: 105px;
    padding: 13px 14px;
    gap: 10px;
  }

  .nodo-icono {
    width: 45px;
    height: 45px;
  }

  .nodo-icono svg {
    width: 23px;
    height: 23px;
  }

  .nodo h3 {
    font-size: 16px;
  }

  .nodo p {
    font-size: 10px;
  }

  .nodo-categoria {
    font-size: 8px;
    letter-spacing: .5px;
  }

  .nodo-personalizada,
  .nodo-actualizacion {
    left: 1%;
  }

  .nodo-grupales,
  .nodo-institucionales {
    right: 1%;
  }
}

/* ========================================
   TABLET — 651px A 950px
======================================== */

@media (min-width: 651px) and (max-width: 950px) {
  .asesorias {
    padding: 50px 25px 65px;
  }

  .intro-asesorias {
    margin-bottom: 25px;
  }

  .intro-asesorias h2 {
    font-size: 3rem;
  }

  .intro-asesorias p {
    font-size: .86rem;
  }

  .universo-asesorias {
    height: 620px;
    transform: none;
    margin-bottom: 0;
  }

  .orbita-externa {
    width: 390px;
    height: 390px;
  }

  .orbita-media {
    width: 310px;
    height: 310px;
  }

  .orbita-interna {
    width: 225px;
    height: 225px;
  }

  .centro-asesorias {
    width: 145px;
    height: 145px;
  }

  .centro-monograma {
    font-size: 48px;
  }

  .nodo {
    width: 245px;
    min-height: 105px;
    padding: 12px 13px;
    gap: 9px;
  }

  .nodo-icono {
    width: 43px;
    height: 43px;
  }

  .nodo-icono svg {
    width: 22px;
    height: 22px;
  }

  .nodo h3 {
    font-size: 15px;
  }

  .nodo p {
    font-size: 10px;
    line-height: 1.4;
  }

  .nodo-categoria {
    font-size: 8px;
    letter-spacing: .4px;
  }

  .nodo-personalizada,
  .nodo-actualizacion {
    left: 0;
  }

  .nodo-grupales,
  .nodo-institucionales {
    right: 0;
  }

  .pie-asesorias {
    margin-top: 10px;
  }
}

/* ========================================
   CELULAR — HASTA 650px
======================================== */

@media (max-width: 650px) {
  .asesorias {
    padding: 55px 17px 50px;
  }

  .contenido-asesorias {
    width: 100%;
  }

  .intro-asesorias {
    margin-bottom: 23px;
  }

  .sobrelinea {
    gap: 8px;
    font-size: .66rem;
    letter-spacing: .12em;
  }

  .sobrelinea i {
    width: 17px;
  }

  .intro-asesorias h2 {
    font-size: 2.4rem;
  }

  .intro-asesorias p {
    max-width: 100%;
    margin-top: 16px;
    font-size: .84rem;
    line-height: 1.7;
  }

  .universo-asesorias {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    height: auto;
    padding: 18px 0;
    margin: 0;
    transform: none;
  }

  .orbita,
  .conexiones,
  .decoracion,
  .destello {
    display: none;
  }

  .centro-asesorias {
    position: relative;
    top: auto;
    left: auto;
    width: 145px;
    height: 145px;
    margin: 5px 0 15px;
    transform: none;
    flex-shrink: 0;
  }

  .centro-monograma {
    font-size: 48px;
  }

  .centro-descripcion {
    max-width: 85%;
    font-size: 11px;
    line-height: 1.3;
    text-align: center;
  }

  .nodo {
    position: relative;
    top: auto;
    right: auto;
    bottom: auto;
    left: auto;
    width: min(100%, 380px);
    min-height: 92px;
    padding: 13px 15px;
    gap: 12px;
    animation: none !important;
    transition: none !important;
    translate: none !important;
    transform: none !important;
    cursor: default;
    touch-action: pan-y;
  }

  .nodo-icono {
    width: 45px;
    height: 45px;
  }

  .nodo-icono svg {
    width: 23px;
    height: 23px;
  }

  .nodo-numero {
    left: 53px;
    font-size: 9px;
  }

  .nodo-categoria {
    font-size: 8px;
    letter-spacing: .5px;
  }

  .nodo h3 {
    font-size: 15px;
  }

  .nodo p {
    font-size: 10px;
    line-height: 1.5;
  }

  .nodo:hover,
  .nodo.arrastrando,
  .nodo.regresando {
    transform: none !important;
    animation: none !important;
    transition: none !important;
    translate: none !important;
    cursor: default;
  }

  .pie-asesorias {
    gap: 10px;
    margin-top: 20px;
  }

  .pie-asesorias p {
    font-size: 11px;
    line-height: 1.6;
  }

  .pie-linea {
    width: 15px;
    flex-shrink: 0;
  }
}

/* ========================================
   CELULARES PEQUEÑOS — HASTA 380px
======================================== */

@media (max-width: 380px) {
  .asesorias {
    padding-right: 13px;
    padding-left: 13px;
  }

  .intro-asesorias h2 {
    font-size: 2.15rem;
  }

  .nodo {
    padding: 12px;
    gap: 9px;
  }

  .nodo-icono {
    width: 40px;
    height: 40px;
  }

  .nodo h3 {
    font-size: 14px;
  }

  .nodo p {
    font-size: 9px;
  }

  .nodo-categoria {
    font-size: 7px;
  }

  .pie-asesorias p {
    font-size: 10px;
  }
}

/* ========================================
   ACCESIBILIDAD
======================================== */

@media (prefers-reduced-motion: reduce) {
  .asesorias *,
  .asesorias *::before,
  .asesorias *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
}
/* TABLET VERTICAL — AJUSTE DE ESPACIO */
@media (min-width: 1001px) and (max-width: 1100px)
  and (orientation: portrait) {

  .asesorias {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
/* ========================================
   CELULAR HORIZONTAL
   ======================================== */

@media (orientation: landscape)
  and (min-width: 651px)
  and (max-width: 1100px)
  and (max-height: 650px) {

  .asesorias {
    padding: 25px 3% 35px;
  }

  .intro-asesorias {
    margin-bottom: 15px;
  }

  .sobrelinea {
    font-size: .62rem;
    margin-bottom: 8px;
  }

  .intro-asesorias h2 {
    font-size: 2.1rem;
  }

  .intro-asesorias p {
    margin-top: 10px;
    font-size: .75rem;
    line-height: 1.4;
  }

  .universo-asesorias {
    height: 440px;
    margin-bottom: 0;
  }

  .orbita-externa {
    width: 340px;
    height: 340px;
  }

  .orbita-media {
    width: 270px;
    height: 270px;
  }

  .orbita-interna {
    width: 200px;
    height: 200px;
  }

  .centro-asesorias {
    width: 125px;
    height: 125px;
  }

  .centro-monograma {
    font-size: 40px;
  }

  .centro-nombre {
    font-size: 8px;
    margin-top: 6px;
  }

  .centro-descripcion {
    font-size: 9px;
    margin-top: 5px;
  }

  .nodo {
    width: 220px;
    min-height: 85px;
    padding: 10px 12px;
    gap: 9px;
  }

  .nodo-icono {
    width: 38px;
    height: 38px;
  }

  .nodo-icono svg {
    width: 20px;
    height: 20px;
  }

  .nodo-numero {
    font-size: 9px;
    left: 47px;
  }

  .nodo-categoria {
    font-size: 7px;
    margin-bottom: 3px;
  }

  .nodo h3 {
    font-size: 13px;
    line-height: 1.25;
  }

  .nodo p {
    font-size: 9px;
    line-height: 1.35;
    margin-top: 3px;
  }

  .nodo-personalizada,
  .nodo-actualizacion {
    left: 2%;
  }

  .nodo-grupales,
  .nodo-institucionales {
    right: 2%;
  }

  .pie-asesorias {
    margin-top: 5px;
  }

  .pie-asesorias p {
    font-size: 11px;
  }
}
/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  .asesorias {
    padding: 85px 3% 100px;
  }

  .contenido-asesorias {
    max-width: 2250px;
  }

  .intro-asesorias {
    max-width: 1100px;
    margin-bottom: 55px;
  }

  .sobrelinea {
    font-size: 1.1rem;
    margin-bottom: 28px;
  }

  .sobrelinea i {
    width: 42px;
  }

  .intro-asesorias h2 {
    font-size: 5.6rem;
  }

  .intro-asesorias p {
    max-width: 750px;
    margin-top: 32px;
    font-size: 1.3rem;
    line-height: 1.85;
  }

  .universo-asesorias {
    width: 100%;
    max-width: 2200px;
    height: 850px;
  }

  /* ÓRBITAS */

  .orbita-externa {
    width: 800px;
    height: 800px;
  }

  .orbita-media {
    width: 620px;
    height: 620px;
  }

  .orbita-interna {
    width: 440px;
    height: 440px;
  }

  /* CENTRO */

  .centro-asesorias {
    width: 225px;
    height: 225px;
  }

  .centro-anillo {
    inset: -15px;
  }

  .centro-anillo-dos {
    inset: -28px;
  }

  .centro-monograma {
    font-size: 82px;
  }

  .centro-nombre {
    margin-top: 14px;
    font-size: 14px;
    letter-spacing: 2.4px;
  }

  .centro-descripcion {
    margin-top: 11px;
    font-size: 16px;
  }

  .centro-punto {
    width: 13px;
    height: 13px;
  }

  /* NODOS */

  .nodo {
    width: 460px;
    min-height: 165px;
    padding: 28px 32px;
    gap: 24px;
    border-radius: 90px;
  }

  .nodo-icono {
    width: 78px;
    height: 78px;
  }

  .nodo-icono svg {
    width: 39px;
    height: 39px;
  }

  .nodo-numero {
    top: -11px;
    left: 85px;
    font-size: 15px;
  }

  .nodo-categoria {
    margin-bottom: 10px;
    font-size: 13px;
    letter-spacing: 1.2px;
  }

  .nodo h3 {
    font-size: 27px;
    line-height: 1.35;
  }

  .nodo p {
    margin-top: 9px;
    font-size: 17px;
    line-height: 1.65;
  }

  .nodo-indicador {
    right: 22px;
    width: 11px;
    height: 11px;
  }

  /* POSICIONES */

  .nodo-personalizada,
  .nodo-actualizacion {
    left: 5%;
  }

  .nodo-grupales,
  .nodo-institucionales {
    right: 5%;
  }

  .nodo-personalizada,
  .nodo-grupales {
    top: 4%;
  }

  .nodo-institucionales,
  .nodo-actualizacion {
    bottom: 1%;
  }

  /* DECORACIÓN */

  .decoracion-a {
    font-size: 110px;
  }

  .decoracion-b {
    font-size: 60px;
  }

  .decoracion-c {
    font-size: 48px;
  }

  .destello {
    width: 12px;
    height: 12px;
  }

  /* PIE */

  .pie-asesorias {
    gap: 35px;
    margin-top: 30px;
  }

  .pie-asesorias p {
    font-size: 19px;
  }

  .pie-linea {
    width: 60px;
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

  .asesorias {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
