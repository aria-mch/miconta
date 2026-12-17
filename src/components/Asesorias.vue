
<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'

const universoRef = ref(null)
const centroRef = ref(null)

const nodosRefs = {}

const idsNodos = ['sat', 'imss', 'cofepris', 'sefin', 'otros']

const posiciones = ref({
  sat: { x: 0, y: 0 },
  imss: { x: 0, y: 0 },
  cofepris: { x: 0, y: 0 },
  sefin: { x: 0, y: 0 },
  otros: { x: 0, y: 0 }
})

const conexiones = ref({})

const nodoActivo = ref(null)
const nodoRegresando = ref(null)

let inicioX = 0
let inicioY = 0
let animacionConexion = null

function asignarNodo(elemento, id) {
  if (elemento) {
    nodosRefs[id] = elemento
  }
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
  if (animacionConexion) {
    cancelAnimationFrame(animacionConexion)
  }

  animacionConexion = requestAnimationFrame(() => {
    actualizarConexiones()
    animacionConexion = null
  })
}

async function iniciarArrastre(evento, id) {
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
  if (nodoActivo.value !== id) return

  posiciones.value[id] = {
    x: evento.clientX - inicioX,
    y: evento.clientY - inicioY
  }

  programarActualizacion()
}

async function soltarNodo(evento, id) {
  if (nodoActivo.value !== id) return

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

      <!-- ENCABEZADO -->
      <header class="intro-asesorias">
        <span class="sobrelinea">
          <i></i>
          ASESORÍA Y ACOMPAÑAMIENTO
          <i></i>
        </span>

        <h2>
          Un acompañamiento
          <span>para cada necesidad.</span>
        </h2>

        <p>
          Conectamos tus necesidades con la orientación adecuada.
          Conoce las áreas en las que podemos ayudarte.
        </p>
      </header>

      <!-- MAPA DE ASESORÍAS -->
      <div ref="universoRef" class="universo-asesorias">

        <!-- DECORACIÓN -->
        <div class="orbita orbita-externa"></div>
        <div class="orbita orbita-media"></div>
        <div class="orbita orbita-interna"></div>

        <div class="destello destello-uno"></div>
        <div class="destello destello-dos"></div>
        <div class="destello destello-tres"></div>

        <span class="decoracion decoracion-a">B</span>
        <span class="decoracion decoracion-b">+</span>
        <span class="decoracion decoracion-c">✳</span>

        <!-- CONEXIONES -->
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

          <path
            class="conexion"
            :d="conexiones.sat || 'M500 300 Q380 180 280 115'"
          />

          <path
            class="conexion"
            :d="conexiones.imss || 'M500 300 Q620 180 720 115'"
          />

          <path
            class="conexion"
            :d="conexiones.cofepris || 'M500 300 Q760 300 850 365'"
          />

          <path
            class="conexion"
            :d="conexiones.sefin || 'M500 300 Q380 440 280 490'"
          />

          <path
            class="conexion"
            :d="conexiones.otros || 'M500 300 Q240 300 150 365'"
          />

          <circle class="pulso pulso-uno" r="5">
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              :path="conexiones.sat || 'M500 300 Q380 180 280 115'"
            />
          </circle>

          <circle class="pulso pulso-dos" r="5">
            <animateMotion
              dur="4.8s"
              repeatCount="indefinite"
              :path="conexiones.imss || 'M500 300 Q620 180 720 115'"
            />
          </circle>

          <circle class="pulso pulso-tres" r="5">
            <animateMotion
              dur="4.4s"
              repeatCount="indefinite"
              :path="conexiones.cofepris || 'M500 300 Q760 300 850 365'"
            />
          </circle>

          <circle class="pulso pulso-cuatro" r="5">
            <animateMotion
              dur="5s"
              repeatCount="indefinite"
              :path="conexiones.sefin || 'M500 300 Q380 440 280 490'"
            />
          </circle>

          <circle class="pulso pulso-cinco" r="5">
            <animateMotion
              dur="4.6s"
              repeatCount="indefinite"
              :path="conexiones.otros || 'M500 300 Q240 300 150 365'"
            />
          </circle>
        </svg>

        <!-- CENTRO -->
        <div ref="centroRef" class="centro-asesorias">
          <div class="centro-anillo"></div>
          <div class="centro-anillo centro-anillo-dos"></div>

          <div class="centro-contenido">
            <span class="centro-monograma">B</span>
            <span class="centro-nombre">MI CONTA BRENDA</span>
            <span class="centro-descripcion">
              Asesoría personalizada
            </span>
          </div>

          <span class="centro-punto"></span>
        </div>

        <!-- SAT -->
        <article
          :ref="(elemento) => asignarNodo(elemento, 'sat')"
          class="nodo nodo-sat"
          :class="{
            arrastrando: nodoActivo === 'sat',
            regresando: nodoRegresando === 'sat'
          }"
          :style="{
            transform: `translate(${posiciones.sat.x}px, ${posiciones.sat.y}px)`
          }"
          @pointerdown="iniciarArrastre($event, 'sat')"
          @pointermove="moverNodo($event, 'sat')"
          @pointerup="soltarNodo($event, 'sat')"
          @pointercancel="soltarNodo($event, 'sat')"
          @transitionend="terminarRegreso($event, 'sat')"
        >
          <span class="nodo-numero">01</span>

          <div class="nodo-icono">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M6 3.5h8l4 4v13H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/>
              <path d="M14 3.5v5h5M8 13h8M8 16h6"/>
            </svg>
          </div>

          <div class="nodo-texto">
            <span class="nodo-categoria">ASESORÍA FISCAL</span>
            <h3>SAT</h3>
            <p>Obligaciones y consultas fiscales.</p>
          </div>

          <span class="nodo-indicador"></span>
        </article>

        <!-- IMSS -->
        <article
          :ref="(elemento) => asignarNodo(elemento, 'imss')"
          class="nodo nodo-imss"
          :class="{
            arrastrando: nodoActivo === 'imss',
            regresando: nodoRegresando === 'imss'
          }"
          :style="{
            transform: `translate(${posiciones.imss.x}px, ${posiciones.imss.y}px)`
          }"
          @pointerdown="iniciarArrastre($event, 'imss')"
          @pointermove="moverNodo($event, 'imss')"
          @pointerup="soltarNodo($event, 'imss')"
          @pointercancel="soltarNodo($event, 'imss')"
          @transitionend="terminarRegreso($event, 'imss')"
        >
          <span class="nodo-numero">02</span>

          <div class="nodo-icono">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3Z"/>
              <path d="m8.5 12 2.2 2.2 4.8-5"/>
            </svg>
          </div>

          <div class="nodo-texto">
            <span class="nodo-categoria">SEGURIDAD SOCIAL</span>
            <h3>IMSS</h3>
            <p>Orientación en asuntos de seguridad social.</p>
          </div>

          <span class="nodo-indicador"></span>
        </article>

        <!-- COFEPRIS -->
        <article
          :ref="(elemento) => asignarNodo(elemento, 'cofepris')"
          class="nodo nodo-cofepris"
          :class="{
            arrastrando: nodoActivo === 'cofepris',
            regresando: nodoRegresando === 'cofepris'
          }"
          :style="{
            transform: `translate(${posiciones.cofepris.x}px, ${posiciones.cofepris.y}px)`
          }"
          @pointerdown="iniciarArrastre($event, 'cofepris')"
          @pointermove="moverNodo($event, 'cofepris')"
          @pointerup="soltarNodo($event, 'cofepris')"
          @pointercancel="soltarNodo($event, 'cofepris')"
          @transitionend="terminarRegreso($event, 'cofepris')"
        >
          <span class="nodo-numero">03</span>

          <div class="nodo-icono">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 4h14v16H5z"/>
              <path d="M8 8h8M8 12h8M8 16h5"/>
            </svg>
          </div>

          <div class="nodo-texto">
            <span class="nodo-categoria">GESTIÓN ADMINISTRATIVA</span>
            <h3>COFEPRIS</h3>
            <p>Orientación sobre gestiones y procedimientos.</p>
          </div>

          <span class="nodo-indicador"></span>
        </article>

        <!-- SEFIN -->
        <article
          :ref="(elemento) => asignarNodo(elemento, 'sefin')"
          class="nodo nodo-sefin"
          :class="{
            arrastrando: nodoActivo === 'sefin',
            regresando: nodoRegresando === 'sefin'
          }"
          :style="{
            transform: `translate(${posiciones.sefin.x}px, ${posiciones.sefin.y}px)`
          }"
          @pointerdown="iniciarArrastre($event, 'sefin')"
          @pointermove="moverNodo($event, 'sefin')"
          @pointerup="soltarNodo($event, 'sefin')"
          @pointercancel="soltarNodo($event, 'sefin')"
          @transitionend="terminarRegreso($event, 'sefin')"
        >
          <span class="nodo-numero">04</span>

          <div class="nodo-icono">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M3 9h18L12 4 3 9Z"/>
              <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>
            </svg>
          </div>

          <div class="nodo-texto">
            <span class="nodo-categoria">OBLIGACIONES ESTATALES</span>
            <h3>SEFIN</h3>
            <p>Orientación sobre obligaciones estatales.</p>
          </div>

          <span class="nodo-indicador"></span>
        </article>

        <!-- OTROS -->
        <article
          :ref="(elemento) => asignarNodo(elemento, 'otros')"
          class="nodo nodo-otros"
          :class="{
            arrastrando: nodoActivo === 'otros',
            regresando: nodoRegresando === 'otros'
          }"
          :style="{
            transform: `translate(${posiciones.otros.x}px, ${posiciones.otros.y}px)`
          }"
          @pointerdown="iniciarArrastre($event, 'otros')"
          @pointermove="moverNodo($event, 'otros')"
          @pointerup="soltarNodo($event, 'otros')"
          @pointercancel="soltarNodo($event, 'otros')"
          @transitionend="terminarRegreso($event, 'otros')"
        >
          <span class="nodo-numero">05</span>

          <div class="nodo-icono">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 5h16v11H9l-5 4V5Z"/>
              <path d="M8 9h8M8 12.5h5"/>
            </svg>
          </div>

          <div class="nodo-texto">
            <span class="nodo-categoria">OTRAS CONSULTAS</span>
            <h3>Otros asuntos</h3>
            <p>AFORE, constancias, adeudos y consultas.</p>
          </div>

          <span class="nodo-indicador"></span>
        </article>

      </div>

      <!-- CIERRE -->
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
  background:
    radial-gradient(ellipse at 50% 55%, #FCEEEE 0%, transparent 43%),
    #FAF7F7;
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
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.sobrelinea i {
  width: 25px;
  height: 1px;
  background: #CC3535;
}

.intro-asesorias h2 {
  margin: 0;
  color: #252525;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(30px, 4vw, 43px);
  font-weight: 700;
  line-height: 1.25;
}

.intro-asesorias h2 span {
  display: block;
  color: #BF0000;
}

.intro-asesorias p {
  max-width: 570px;
  margin: 17px auto 0;
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 1.8;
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
  animation: girar 55s linear infinite;
}

.orbita-media {
  width: 410px;
  height: 410px;
  border-color: rgba(191, 0, 0, .14);
  animation: girar-inverso 40s linear infinite;
}

.orbita-interna {
  width: 285px;
  height: 285px;
  border-style: dashed;
  border-color: rgba(191, 0, 0, .12);
  animation: girar 30s linear infinite;
}

@keyframes girar {
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

@keyframes girar-inverso {
  to {
    transform: translate(-50%, -50%) rotate(-360deg);
  }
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

.destello-uno {
  top: 17%;
  left: 22%;
}

.destello-dos {
  top: 70%;
  right: 17%;
  animation-delay: .8s;
}

.destello-tres {
  top: 20%;
  right: 27%;
  animation-delay: 1.5s;
}

@keyframes latido {
  0%, 100% {
    transform: scale(.7);
    opacity: .45;
  }

  50% {
    transform: scale(1.4);
    opacity: 1;
  }
}

.decoracion {
  position: absolute;
  color: rgba(191, 0, 0, .18);
  font-family: 'Cormorant Garamond', serif;
  pointer-events: none;
  animation: flotar 5s ease-in-out infinite;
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
  animation-delay: 1s;
}

.decoracion-c {
  bottom: 8%;
  left: 30%;
  font-size: 30px;
  animation-delay: 2s;
}

@keyframes flotar {
  0%, 100% {
    transform: translateY(0) rotate(0);
  }

  50% {
    transform: translateY(-12px) rotate(8deg);
  }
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
  to {
    stroke-dashoffset: -130;
  }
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
  animation: girar 9s linear infinite;
}

.centro-anillo-dos {
  inset: -19px;
  border-color: rgba(191, 0, 0, .12);
  border-bottom-color: transparent;
  animation-duration: 15s;
  animation-direction: reverse;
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
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.6px;
}

.centro-descripcion {
  margin-top: 7px;
  color: #666666;
  font-family: 'Montserrat', sans-serif;
  font-size: 9px;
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
  gap: 13px;
  width: 250px;
  min-height: 90px;
  padding: 12px 15px;
  background: rgba(255, 255, 255, .88);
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
  0%, 100% {
    translate: 0 0;
  }

  50% {
    translate: 0 -8px;
  }
}

.nodo-numero {
  position: absolute;
  top: -7px;
  left: 48px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
}

.nodo-icono {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  color: #BF0000;
  background: #FCEEEE;
  border-radius: 50%;
}

.nodo-icono svg {
  width: 23px;
  height: 23px;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nodo-texto {
  min-width: 0;
}

.nodo-categoria {
  display: block;
  margin-bottom: 3px;
  color: #999999;
  font-family: 'Montserrat', sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1px;
}

.nodo h3 {
  margin: 0;
  color: #252525;
  font-family: 'Montserrat', sans-serif;
  font-size: 17px;
  font-weight: 800;
}

.nodo p {
  margin: 4px 0 0;
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  line-height: 1.5;
}

.nodo-indicador {
  position: absolute;
  right: 15px;
  top: 50%;
  width: 6px;
  height: 6px;
  background: #BF0000;
  border-radius: 50%;
  transform: translateY(-50%);
  box-shadow: 0 0 0 4px rgba(191, 0, 0, .08);
}

/* POSICIONES */

.nodo-sat {
  top: 4%;
  left: 10%;
  animation-delay: -.5s;
}

.nodo-imss {
  top: 4%;
  right: 10%;
  animation-delay: -1.5s;
}

.nodo-cofepris {
  top: 54%;
  right: 0;
  animation-delay: -2.5s;
}

.nodo-sefin {
  bottom: 1%;
  left: 10%;
  animation-delay: -1s;
}

.nodo-otros {
  top: 54%;
  left: 0;
  animation-delay: -3s;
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
  font-size: 13px;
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

/* TABLET */

@media (max-width: 950px) {
  .universo-asesorias {
    height: 650px;
    transform: scale(.9);
    transform-origin: top center;
    margin-bottom: -65px;
  }

  .nodo {
    width: 225px;
  }

  .nodo-sat {
    left: 2%;
  }

  .nodo-imss {
    right: 2%;
  }

  .nodo-sefin {
    left: 2%;
  }

  .nodo-cofepris {
    right: 0;
  }
}

/* CELULAR */

@media (max-width: 650px) {
  .asesorias {
    padding: 65px 20px 55px;
  }

  .intro-asesorias {
    margin-bottom: 25px;
  }

  .intro-asesorias h2 {
    font-size: 28px;
  }

  .intro-asesorias p {
    font-size: 12px;
  }

  .universo-asesorias {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 17px;
    height: auto;
    padding: 20px 0;
    transform: none;
    margin: 0;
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
    margin: 5px 0 18px;
    transform: none;
  }

  .nodo {
    position: relative;
    top: auto;
    right: auto;
    bottom: auto;
    left: auto;
    width: min(100%, 340px);
    min-height: 82px;
    animation: flotar-movil 4s ease-in-out infinite;
  }

  .nodo:nth-of-type(odd) {
    animation-delay: -1.5s;
  }

  @keyframes flotar-movil {
    0%, 100% {
      translate: 0 0;
    }

    50% {
      translate: 0 -4px;
    }
  }

  .nodo-cofepris,
  .nodo-otros {
    align-self: center;
  }

  .pie-asesorias {
    gap: 10px;
    margin-top: 25px;
  }

  .pie-asesorias p {
    font-size: 11px;
    line-height: 1.7;
  }

  .pie-linea {
    width: 15px;
    flex-shrink: 0;
  }
}

/* ELEMENTOS DECORATIVOS */

.orbita,
.centro-anillo {
  animation: none !important;
}

.decoracion-a {
  display: none;
}

.decoracion {
  animation: none !important;
  transform: none;
}

/* ACCESIBILIDAD */

@media (prefers-reduced-motion: reduce) {
  .asesorias *,
  .asesorias *::before,
  .asesorias *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
}
</style>
