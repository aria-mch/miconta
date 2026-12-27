
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const seccion = ref(null)
let observador = null
let temporizador = null

const sectores = [
  {
    numero: '01',
    nombre: 'Sector agropecuario',
    etiqueta: 'Campo y producción',
    descripcion: 'Agricultura, ganadería, insumos agropecuarios y organizaciones del sector.',
    icono: 'tractor',
    direccion: 'izquierda'
  },
  {
    numero: '02',
    nombre: 'Comercio y establecimientos comerciales',
    etiqueta: 'Comercio',
    descripcion: 'Abarrotes, papelerías, ropa, joyerías, materiales para construcción y desechables.',
    icono: 'comercio',
    direccion: 'derecha'
  },
  {
    numero: '03',
    nombre: 'Alimentos y bebidas',
    etiqueta: 'Alimentos',
    descripcion: 'Panaderías, carnicerías, cafeterías, jugos, chorizo, chicharrones, granos y productos secos.',
    icono: 'alimentos',
    direccion: 'izquierda'
  },
  {
    numero: '04',
    nombre: 'Servicios profesionales de salud',
    etiqueta: 'Salud',
    descripcion: 'Neumología, medicina interna, cardiología, oftalmología, cirugía cardiotorácica y pediatría.',
    icono: 'salud',
    direccion: 'derecha'
  },
  {
    numero: '05',
    nombre: 'Servicios profesionales, técnicos y especializados',
    etiqueta: 'Servicios especializados',
    descripcion: 'Arquitectura, pintura, mantenimiento eléctrico, mecánica automotriz, reparación de radiadores, fotografía y publicidad.',
    icono: 'herramientas',
    direccion: 'izquierda'
  },
  {
    numero: '06',
    nombre: 'Educación y capacitación',
    etiqueta: 'Educación',
    descripcion: 'Elaboración de guías de estudio y preparación para ENARM y otros exámenes.',
    icono: 'educacion',
    direccion: 'derecha'
  },
  {
    numero: '07',
    nombre: 'Servicios financieros y de intermediación',
    etiqueta: 'Finanzas',
    descripcion: 'Intermediación y servicios relacionados con comisiones bancarias.',
    icono: 'finanzas',
    direccion: 'izquierda'
  },
  {
    numero: '08',
    nombre: 'Personas físicas con ingresos por salarios',
    etiqueta: 'Sueldos y salarios',
    descripcion: 'Maestros y trabajadores bajo el régimen de sueldos y salarios.',
    icono: 'salarios',
    direccion: 'derecha'
  }
]

function iniciarAnimacion() {
  if (!seccion.value) return

  clearTimeout(temporizador)

  seccion.value.classList.remove('sectores-activos')

  void seccion.value.offsetWidth

  temporizador = setTimeout(() => {
    seccion.value?.classList.add('sectores-activos')
  }, 80)
}

function detenerAnimacion() {
  clearTimeout(temporizador)
  seccion.value?.classList.remove('sectores-activos')
}

onMounted(() => {
  observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          iniciarAnimacion()
        } else {
          detenerAnimacion()
        }
      })
    },
    {
      threshold: 0.15
    }
  )

  if (seccion.value) {
    observador.observe(seccion.value)
  }
})

onBeforeUnmount(() => {
  observador?.disconnect()
  clearTimeout(temporizador)
})
</script>

<template>
  <section id="sectores" ref="seccion" class="seccion-sectores">

    <div class="sectores-contenedor">

      <!-- ENCABEZADO -->
      <header class="sectores-encabezado">
        <span class="sectores-etiqueta">
          NUESTRA COBERTURA
        </span>

        <h2>
          Sectores que
          <span>acompañamos</span>
        </h2>

        <p>
          Atendemos a personas, profesionistas, emprendedores y negocios de distintos sectores, 
          brindando acompañamiento fiscal, contable y administrativo de acuerdo con las
           características de cada actividad.
        </p>
      </header>

      <!-- RECORRIDO -->
      <div class="sectores-lista">

        <article
          v-for="(sector, index) in sectores"
          :key="sector.numero"
          class="sector-item"
          :class="[
            `direccion-${sector.direccion}`,
            `tipo-${sector.icono}`
          ]"
          :style="{ '--orden': index }"
        >

          <!-- ILUSTRACIÓN -->
          <div class="sector-escena">

            <div class="sector-camino"></div>

            <!-- TRACTOR -->
            <svg
              v-if="sector.icono === 'tractor'"
              viewBox="0 0 200 130"
              class="sector-svg svg-tractor"
            >
              <path d="M8 108 H190" stroke="#C8B7B7" stroke-width="2"/>

              <path d="M25 80 H125 L140 102 H20 Z" fill="#BF0000"/>

              <path d="M57 80 L65 39 H110 L124 80 Z" fill="#CC3535"/>
              <path d="M70 44 H104 L113 73 H64 Z" fill="#FCEEEE"/>
              <path d="M84 44 V73" stroke="#BF0000" stroke-width="2"/>

              <path d="M60 39 H114" stroke="#870000" stroke-width="4"/>

              <circle cx="47" cy="96" r="22" fill="#292323"/>
              <circle cx="47" cy="96" r="11" fill="#D5C5C5"/>
              <circle cx="47" cy="96" r="5" fill="#777"/>

              <circle cx="140" cy="101" r="12" fill="#292323"/>
              <circle cx="140" cy="101" r="6" fill="#D5C5C5"/>

              <path d="M125 58 H151 L166 79 H125" fill="#BF0000"/>
              <path d="M150 59 L157 42 H172 L179 79 H166" fill="#CC3535"/>
              <path d="M158 45 H169 L174 59 H152 Z" fill="#FCEEEE"/>

              <path d="M20 74 H37" stroke="#E8B85C" stroke-width="4"/>
              <path d="M17 63 L10 55 M25 63 V51 M33 63 L40 55"
                stroke="#63904A" stroke-width="3" stroke-linecap="round"/>
            </svg>

            <!-- COMERCIO -->
            <svg v-else-if="sector.icono === 'comercio'"
              viewBox="0 0 160 120" class="sector-svg">
              <path d="M17 19 H31 L46 83 H120 L137 39 H39"
                fill="none" stroke="#BF0000" stroke-width="6"
                stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M48 56 H128 L120 78 H53 Z" fill="#FCEEEE"/>
              <path d="M53 43 H128" stroke="#CC3535" stroke-width="3"/>
              <path d="M70 44 V76 M94 44 V76 M113 44 V76"
                stroke="#BF0000" stroke-width="2"/>
              <circle cx="63" cy="98" r="8" fill="#292323"/>
              <circle cx="113" cy="98" r="8" fill="#292323"/>
              <path d="M58 15 H106 L99 7 H65 Z" fill="#BF0000"/>
            </svg>

            <!-- ALIMENTOS -->
            <svg v-else-if="sector.icono === 'alimentos'"
              viewBox="0 0 160 120" class="sector-svg">
              <path d="M25 69 H135 L124 101 H36 Z"
                fill="#FCEEEE" stroke="#BF0000" stroke-width="3"/>
              <path d="M32 67 Q42 35 57 54 Q70 24 85 52 Q105 23 120 56 Q134 44 138 67 Z"
                fill="#CC3535" stroke="#BF0000" stroke-width="3"/>
              <path d="M51 57 Q61 47 70 57 M85 52 Q95 40 104 54"
                fill="none" stroke="#FCEEEE" stroke-width="3"/>
              <path d="M48 82 H113" stroke="#BF0000" stroke-width="2" stroke-dasharray="4 4"/>
            </svg>

            <!-- SALUD -->
            <svg v-else-if="sector.icono === 'salud'"
              viewBox="0 0 160 120" class="sector-svg">
              <circle cx="80" cy="60" r="48"
                fill="#FCEEEE" stroke="#BF0000" stroke-width="3"/>
              <path d="M70 32 H90 V50 H110 V70 H90 V88 H70 V70 H50 V50 H70 Z"
                fill="#BF0000"/>
            </svg>

            <!-- HERRAMIENTAS -->
            <svg v-else-if="sector.icono === 'herramientas'"
              viewBox="0 0 160 120" class="sector-svg">
              <path d="M93 19 Q116 7 132 24 L111 45 L125 59 L146 38 Q155 65 132 79 Q112 91 95 73 L52 109 Q40 119 29 107 Q18 95 30 83 L73 43 Q65 22 82 12 Z"
                fill="#BF0000"/>
              <path d="M31 88 L52 109" stroke="#FCEEEE" stroke-width="4"/>
            </svg>

            <!-- EDUCACIÓN -->
            <svg v-else-if="sector.icono === 'educacion'"
              viewBox="0 0 160 120" class="sector-svg">
              <path d="M80 40 Q50 19 19 34 V91 Q51 77 80 98 Z"
                fill="#FCEEEE" stroke="#BF0000" stroke-width="3"/>
              <path d="M80 40 Q110 19 141 34 V91 Q109 77 80 98 Z"
                fill="#FFFFFF" stroke="#BF0000" stroke-width="3"/>
              <path d="M80 40 V98" stroke="#BF0000" stroke-width="3"/>
              <path d="M32 49 Q53 42 68 53 M32 62 Q53 55 68 66 M92 53 Q111 42 129 49"
                fill="none" stroke="#CC3535" stroke-width="2"/>
            </svg>

            <!-- FINANZAS -->
            <svg v-else-if="sector.icono === 'finanzas'"
              viewBox="0 0 160 120" class="sector-svg">
              <path d="M22 99 H142" stroke="#BBAAAA" stroke-width="3"/>
              <rect x="31" y="65" width="19" height="34" fill="#E9B7B8"/>
              <rect x="61" y="48" width="19" height="51" fill="#CC3535"/>
              <rect x="91" y="28" width="19" height="71" fill="#BF0000"/>
              <path d="M26 55 L59 37 L83 44 L125 12"
                fill="none" stroke="#870000" stroke-width="4"/>
              <path d="M110 12 H125 V27"
                fill="none" stroke="#870000" stroke-width="4"/>
            </svg>

            <!-- SALARIOS -->
            <svg v-else
              viewBox="0 0 160 120" class="sector-svg">
              <circle cx="56" cy="35" r="17" fill="#E9B7B8" stroke="#BF0000" stroke-width="2"/>
              <circle cx="108" cy="35" r="17" fill="#FCEEEE" stroke="#BF0000" stroke-width="2"/>
              <path d="M22 100 Q23 63 56 63 Q88 63 90 100 Z" fill="#BF0000"/>
              <path d="M76 100 Q78 63 108 63 Q139 63 141 100 Z" fill="#CC3535"/>
            </svg>

          </div>

          <!-- MENSAJE -->
          <div class="sector-texto">

            <span class="sector-numero">
              {{ sector.numero }}
            </span>

            <span class="sector-etiqueta">
              {{ sector.etiqueta }}
            </span>

            <h3>{{ sector.nombre }}</h3>

            <p>{{ sector.descripcion }}</p>

          </div>

          <div class="sector-indicador">
            <span></span>
          </div>

        </article>

      </div>

      <!-- CIERRE -->
      <footer class="sectores-cierre">
        <span></span>
        <p>
          Tu actividad es única.
          <strong>Tu atención contable también debe serlo.</strong>
        </p>
        <span></span>
      </footer>

    </div>
  </section>
</template>

<style scoped>
.seccion-sectores {
  --vino: #BF0000;
  --vino-oscuro: #870000;
  --fondo: #FAF7F7;
  --texto: #292323;
  --gris: #777070;

  position: relative;
  overflow: hidden;
  padding: 105px 7% 90px;
  background:
    radial-gradient(circle at 5% 25%, rgba(191,0,0,.045), transparent 25%),
    radial-gradient(circle at 95% 75%, rgba(191,0,0,.045), transparent 25%),
    var(--fondo);
}

.sectores-contenedor {
  width: min(1100px, 100%);
  margin: auto;
  position: relative;
  z-index: 2;
}

/* ENCABEZADO */

.sectores-encabezado {
  max-width: 700px;
  margin: 0 auto 65px;
  text-align: center;

  opacity: 0;
  transform: translateY(25px);
  transition: .8s ease;
}

.sectores-activos .sectores-encabezado {
  opacity: 1;
  transform: translateY(0);
}

.sectores-etiqueta {
  display: block;
  margin-bottom: 20px;
  color: var(--vino);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 3px;
}

.sectores-encabezado h2 {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(43px, 6vw, 70px);
  line-height: 1;
  font-weight: 600;
}

.sectores-encabezado h2 span {
  display: block;
  color: var(--vino);
  font-style: italic;
}

.sectores-encabezado p {
  max-width: 560px;
  margin: 22px auto 0;
  color: var(--gris);
  font-size: 13px;
  line-height: 1.9;
}

/* LISTADO */

.sectores-lista {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* FILAS */

.sector-item {
  --entrada: -115vw;

  position: relative;
  display: grid;
  grid-template-columns: 220px minmax(0,1fr);
  align-items: center;
  gap: 40px;

  min-height: 185px;
  padding: 25px 45px;

  overflow: hidden;
  border-bottom: 1px solid rgba(191,0,0,.18);
  background: rgba(255,255,255,.7);

  opacity: 0;
  transform: translateX(var(--entrada));

  transition:
    opacity .7s ease,
    transform 1.2s cubic-bezier(.16,1,.3,1);
  transition-delay: 0ms;
}

.sector-item.direccion-derecha {
  --entrada: 115vw;
  grid-template-columns: minmax(0,1fr) 220px;
}

.direccion-derecha .sector-escena {
  grid-column: 2;
  grid-row: 1;
}

.direccion-derecha .sector-texto {
  grid-column: 1;
  grid-row: 1;
}

.sectores-activos .sector-item {
  opacity: 1;
  transform: translateX(0);
  transition-delay: calc(var(--orden) * 220ms);
}

/* ESCENA */

.sector-escena {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 130px;
  background: radial-gradient(circle, rgba(191,0,0,.075), transparent 70%);
}

.sector-camino {
  position: absolute;
  bottom: 12px;
  left: 5%;
  width: 90%;
  height: 2px;
  background: repeating-linear-gradient(
    to right,
    rgba(191,0,0,.3) 0 8px,
    transparent 8px 15px
  );
}

.sector-svg {
  position: relative;
  z-index: 2;
  width: 150px;
  height: 120px;
  overflow: visible;
  filter: drop-shadow(0 8px 5px rgba(80,0,0,.1));
  transition: transform .4s ease;
}

.tipo-tractor .sector-svg {
  width: 190px;
  height: 130px;
}

.sector-item:hover .sector-svg {
  transform: translateY(-7px);
}

/* RUEDAS DEL TRACTOR */

.sectores-activos .tipo-tractor .sector-svg {
  animation: tractor-mover .8s ease-out;
}

@keyframes tractor-mover {
  0% { transform: translateX(-30px) rotate(-3deg); }
  65% { transform: translateX(8px) rotate(2deg); }
  100% { transform: translateX(0) rotate(0); }
}

/* TEXTO */

.sector-texto {
  position: relative;
  z-index: 2;
}

.sector-numero {
  display: inline-block;
  margin-right: 14px;
  color: #C8BABA;
  font-family: 'Cormorant Garamond',serif;
  font-size: 25px;
}

.sector-etiqueta {
  color: var(--vino);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.8px;
  text-transform: uppercase;
}

.sector-texto h3 {
  margin: 8px 0 10px;
  font-family: 'Cormorant Garamond',serif;
  font-size: clamp(25px,3vw,34px);
  line-height: 1.08;
  font-weight: 600;
  color: var(--texto);
}

.sector-texto p {
  max-width: 650px;
  margin: 0;
  color: var(--gris);
  font-size: 12px;
  line-height: 1.85;
}

.sector-indicador {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: rgba(191,0,0,.08);
}

.sector-indicador span {
  display: block;
  width: 0;
  height: 100%;
  background: var(--vino);
  transition: width .8s ease;
}

.sector-item:hover .sector-indicador span {
  width: 100%;
}

/* CIERRE */

.sectores-cierre {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  margin-top: 75px;
  padding: 25px 10px;
  border-top: 1px solid rgba(191,0,0,.15);
  border-bottom: 1px solid rgba(191,0,0,.15);

  opacity: 0;
  transform: translateY(20px);
  transition: .8s ease;
  transition-delay: 1.8s;
}

.sectores-activos .sectores-cierre {
  opacity: 1;
  transform: translateY(0);
}

.sectores-cierre p {
  margin: 0;
  color: #766767;
  font-family: 'Cormorant Garamond',serif;
  font-size: clamp(19px,2.5vw,25px);
  text-align: center;
}

.sectores-cierre strong {
  color: var(--vino);
  font-style: italic;
}

.sectores-cierre > span {
  width: 8px;
  height: 8px;
  border: 1px solid var(--vino);
  border-radius: 50%;
  flex-shrink: 0;
}

/* TABLET */

@media (max-width: 800px) {
  .seccion-sectores {
    padding: 85px 5% 75px;
  }

  .sector-item,
  .sector-item.direccion-derecha {
    grid-template-columns: 150px minmax(0,1fr);
    gap: 20px;
    padding: 20px;
  }

  .sector-svg {
    width: 125px;
  }

  .tipo-tractor .sector-svg {
    width: 150px;
  }

  .direccion-derecha .sector-escena {
    grid-column: 2;
  }

  .direccion-derecha .sector-texto {
    grid-column: 1;
  }
}

/* MÓVIL */

@media (max-width: 520px) {
  .seccion-sectores {
    padding: 75px 5% 65px;
  }

  .sectores-encabezado {
    margin-bottom: 45px;
  }

  .sectores-encabezado p {
    font-size: 12px;
  }

  .sectores-lista {
    gap: 17px;
  }

  .sector-item,
  .sector-item.direccion-derecha {
    grid-template-columns: 95px minmax(0,1fr);
    gap: 12px;
    min-height: 145px;
    padding: 16px 9px;
  }

  .sector-escena {
    min-height: 105px;
  }

  .sector-svg {
    width: 90px;
    height: 90px;
  }

  .tipo-tractor .sector-svg {
    width: 105px;
    height: 100px;
  }

  .sector-texto h3 {
    font-size: 20px;
  }

  .sector-texto p {
    font-size: 10px;
    line-height: 1.65;
  }

  .sector-etiqueta {
    font-size: 7px;
    letter-spacing: .7px;
  }

  .sector-numero {
    font-size: 19px;
    margin-right: 5px;
  }

  .sectores-cierre {
    gap: 10px;
    margin-top: 55px;
  }
}

/* ACCESIBILIDAD */

@media (prefers-reduced-motion: reduce) {
  .sector-item,
  .sectores-encabezado,
  .sectores-cierre {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .sector-svg {
    animation: none !important;
  }
}
</style>
