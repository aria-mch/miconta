
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import logoSitio from '../assets/images/logo-sitio.png'

const seccion = ref(null)
const visible = ref(false)
let observador = null

const sectores = [
  {
    numero: '01',
    nombre: 'Sector agropecuario',
    descripcion: 'Agricultura, ganadería, insumos agropecuarios y unidades de riesgo (A.C.).',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 76H83M25 76V48L50 34L75 48V76" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M38 76V57H62V76M50 34V20" stroke="currentColor" stroke-width="3"/>
      <path d="M50 20C36 20 32 12 32 12C44 9 51 14 50 20ZM50 20C52 9 64 8 64 8C68 19 59 24 50 20Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M12 84H88" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    numero: '02',
    nombre: 'Sector comercial',
    descripcion: 'Abarrotes, papelerías, ropa, joyerías, materiales para construcción (vitropiso y azulejo) y desechables.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 42L26 20H74L82 42V79H18V42Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M14 42C14 53 29 53 29 42C29 53 43 53 43 42C43 53 57 53 57 42C57 53 71 53 71 42C71 53 86 53 86 42" stroke="currentColor" stroke-width="3"/>
      <path d="M35 79V58H51V79M60 57H72V68H60V57Z" stroke="currentColor" stroke-width="3"/>
    </svg>`
  },
  {
    numero: '03',
    nombre: 'Sector alimentario',
    descripcion: 'Panaderías, carnicerías, chorizos, chicharrones, cafeterías, jugos, granos, semillas y productos secos.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 52H82C82 69 68 81 50 81C32 81 18 69 18 52Z" stroke="currentColor" stroke-width="3"/>
      <path d="M13 48H87M34 38C28 30 38 26 34 18M50 38C44 30 54 26 50 18M66 38C60 30 70 26 66 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M39 81V87H61V81" stroke="currentColor" stroke-width="3"/>
    </svg>`
  },
  {
    numero: '04',
    nombre: 'Sector Salud',
    descripcion: 'Neumología, medicina interna, cardiología, oftalmología, cirugía cardiotorácica, pediatría y médico general.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="35" stroke="currentColor" stroke-width="3"/>
      <path d="M50 30V70M30 50H70" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="43" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 5"/>
    </svg>`
  },
  {
    numero: '05',
    nombre: 'Sector de servicios profesionales, técnicos y especializados',
    descripcion: 'Arquitectura, pintura, mantenimiento de equipos eléctricos, mecánica automotriz, reparación de radiadores, fotografía y publicidad.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="13" stroke="currentColor" stroke-width="3"/>
      <path d="M50 13V23M50 77V87M13 50H23M77 50H87M24 24L31 31M69 69L76 76M76 24L69 31M31 69L24 76" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="29" stroke="currentColor" stroke-width="3"/>
      <circle cx="50" cy="50" r="4" fill="currentColor"/>
    </svg>`
  },
  {
    numero: '06',
    nombre: 'Sector educativo',
    descripcion: 'Elaboración de guías de estudio y preparación para ENARM y docencia especializada en ciencias de la salud.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 27C30 21 41 23 50 30V78C41 71 30 69 18 75V27Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M82 27C70 21 59 23 50 30V78C59 71 70 69 82 75V27Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M27 39H40M27 49H40M60 39H73M60 49H73" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    numero: '07',
    nombre: 'Sector financiero',
    descripcion: 'Intermediación y servicios relacionados con comisiones bancarias.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 37L50 17L87 37H13Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M20 78H80M14 86H86M27 42V76M43 42V76M57 42V76M73 42V76" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 26V31" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    numero: '08',
    nombre: 'Sector laboral y de sueldos y salarios ',
    descripcion: 'Maestros y trabajadores bajo el régimen de sueldos y salarios.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="32" r="15" stroke="currentColor" stroke-width="3"/>
      <path d="M20 81C20 63 33 52 50 52C67 52 80 63 80 81" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M15 85H85" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  }
]

const trayectorias = [
  'M0 470 Q110 270 330 58',
  'M0 470 Q135 350 330 176',
  'M0 470 Q165 420 330 294',
  'M0 470 Q180 460 330 411',
  'M0 470 Q180 480 330 529',
  'M0 470 Q165 530 330 647',
  'M0 470 Q135 610 330 765',
  'M0 470 Q110 700 330 882'
]

onMounted(() => {
  observador = new IntersectionObserver(
    ([entrada]) => {
      visible.value = entrada.isIntersecting
    },
    {
      threshold: 0.05,
      rootMargin: '0px 0px -30px 0px'
    }
  )

  if (seccion.value) observador.observe(seccion.value)
})

onBeforeUnmount(() => {
  observador?.disconnect()
})
</script>

<template>
  <section
    id="sectores"
    ref="seccion"
    class="seccion-sectores"
    :class="{ 'seccion-visible': visible }"
  >
    <div class="decoracion decoracion-uno"></div>
    <div class="decoracion decoracion-dos"></div>

    <div class="contenido-sectores">

      <header class="encabezado-sectores">
        <span class="sobretitulo">CONOCEMOS TU ACTIVIDAD</span>

        <h2>
          Sectores y actividades
          <span>que atendemos </span>actualmente
        </h2>

        <p>
          Atendemos a personas, profesionistas, emprendedores y negocios
          de distintos sectores, brindando acompañamiento fiscal, contable y
          administrativo de acuerdo con las características de cada actividad.
        </p>

        <div class="linea-encabezado"></div>
      </header>

      <div class="composicion-sectores">

        <div class="nucleo-sectores">
          <div class="nucleo-anillo nucleo-anillo-uno"></div>
          <div class="nucleo-anillo nucleo-anillo-dos"></div>
          <div class="nucleo-anillo nucleo-anillo-tres"></div>

          <div class="nucleo-marcas">
            <span></span><span></span><span></span><span></span>
          </div>

          <div class="nucleo-centro">
            <span class="nucleo-etiqueta">MI CONTA</span>

            <div class="nucleo-emblema">
              <img
                :src="logoSitio"
                alt=""
                class="grafico-logo"
              />
              <span class="emblema-punto"></span>
            </div>

            <h3>Atención <span>contable y fiscal</span></h3>
            <p>Soluciones para cada actividad</p>
            <span class="nucleo-linea"></span>
          </div>
        </div>

        <svg
          class="rayos-sectores"
          viewBox="0 0 1000 940"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rayo-rojo" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#bf0000" stop-opacity=".12"/>
              <stop offset="100%" stop-color="#bf0000" stop-opacity=".75"/>
            </linearGradient>
          </defs>

          <g class="rayos-base">
            <path
              v-for="(trayectoria, i) in trayectorias"
              :key="`base-${i}`"
              :d="trayectoria"
            />
          </g>

          <g class="rayos-animados">
            <path
              v-for="(trayectoria, i) in trayectorias"
              :key="`luz-${i}`"
              :d="trayectoria"
              class="rayo-luz"
              :style="{ '--retraso': `${i * 0.28}s` }"
            />
          </g>

          <g class="puntos-recorrido">
            <circle
              v-for="(trayectoria, i) in trayectorias"
              :key="`punto-${i}`"
              r="5"
              class="punto-luz"
            >
              <animateMotion
                dur="3.2s"
                :begin="`${i * 0.28}s`"
                repeatCount="indefinite"
                rotate="auto"
                :path="trayectoria"
              />
            </circle>
          </g>
        </svg>

        <div class="centro-conexiones">
          <span></span>
        </div>

        <div class="lista-sectores">
          <article
            v-for="(sector, indice) in sectores"
            :key="sector.numero"
            class="sector-radial"
            :style="{ '--indice': indice }"
          >
            <div class="icono-sector">
              <span class="numero-sector">{{ sector.numero }}</span>
              <div v-html="sector.icono"></div>
            </div>

            <div class="informacion-sector">
              <span class="numero-etiqueta">
                ESPECIALIDAD {{ sector.numero }}
              </span>

              <h3>{{ sector.nombre }}</h3>
              <p>{{ sector.descripcion }}</p>
            </div>
          </article>
        </div>
      </div>

      <div class="cierre-sectores">
        <span class="punto-cierre"></span>
        <p>
          Cada actividad tiene necesidades particulares.
          <strong>Estamos para acompañarte.</strong>
        </p>
        <span class="punto-cierre"></span>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* ========================================
   SECCIÓN Y FONDO
======================================== */

.seccion-sectores {
  position: relative;
  isolation: isolate;
  width: 100%;
  margin: 0;
  padding: 70px 0 60px;
  overflow: hidden;
  background: #FFFFFF;
}

.contenido-sectores {
  position: relative;
  width: 100%;
  margin: 0;
}

.decoracion {
  display: none;
}

/* ========================================
   ENCABEZADO
   TIPOGRAFÍA UNIFICADA CON ESTADÍSTICAS
======================================== */

.encabezado-sectores {
  position: relative;
  z-index: 4;
  max-width: 780px;
  margin: 0 auto 55px;
  padding: 0 30px;
  text-align: center;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity .8s ease, transform .8s ease;
}

.seccion-visible .encabezado-sectores {
  opacity: 1;
  transform: translateY(0);
}

.sobretitulo {
  display: inline-block;
  margin-bottom: 18px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: .76rem;
  font-weight: 700;
  letter-spacing: .19em;
}

/* MISMA ESCALA QUE ENCABEZADO-ESTADISTICAS */

.encabezado-sectores h2 {
  margin: 0;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -.035em;
}

.encabezado-sectores h2 span {
  display: inline;
  color: var(--color-principal);
  font-style: italic;
}

.encabezado-sectores p {
    max-width: 620px;
  margin: 23px auto 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: .88rem;
  font-weight: 400;
  line-height: 1.75;
  text-align: justify;
  text-justify: inter-word;
}

.linea-encabezado {
  width: 52px;
  height: 2px;
  margin: 23px auto 0;
  background: var(--color-principal);
}

/* ========================================
   COMPOSICIÓN
======================================== */

.composicion-sectores {
  position: relative;
  width: 100%;
  min-height: 940px;
  overflow: hidden;
  isolation: isolate;
}

/* ========================================
   NÚCLEO CENTRAL
======================================== */

.nucleo-sectores {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: -325px;
  width: 650px;
  height: 650px;
  border: 2px solid var(--color-principal);
  border-radius: 50%;
  background: #FFFFFF;
  transform: translateY(-50%);
  box-shadow:
    0 0 0 9px rgba(191,0,0,.035),
    0 0 0 22px rgba(191,0,0,.025),
    0 18px 55px rgba(70,0,0,.045);
  animation: latido-solar 5s ease-in-out infinite;
}

.nucleo-anillo {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  transform: translate(-50%,-50%);
  pointer-events: none;
}

.nucleo-anillo-uno {
  width: 590px;
  height: 590px;
  border: 1px solid rgba(191,0,0,.24);
}

.nucleo-anillo-dos {
  width: 520px;
  height: 520px;
  border: 1px dashed rgba(191,0,0,.22);
}

.nucleo-anillo-tres {
  width: 440px;
  height: 440px;
  border: 1px solid rgba(191,0,0,.12);
}

.nucleo-marcas {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  animation: giro-marcas 35s linear infinite;
}

.nucleo-marcas span {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 5px;
  height: 5px;
  margin: -2.5px;
  border-radius: 50%;
  background: var(--color-principal);
}

.nucleo-marcas span:nth-child(1) {
  transform: translateY(-310px);
}

.nucleo-marcas span:nth-child(2) {
  transform: translateX(310px);
}

.nucleo-marcas span:nth-child(3) {
  transform: translateY(310px);
}

.nucleo-marcas span:nth-child(4) {
  transform: translateX(-310px);
}

.nucleo-centro {
  position: absolute;
  top: 50%;
  right: 34px;
  width: 175px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transform: translateY(-50%);
}

.nucleo-etiqueta {
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: 2px;
}

.nucleo-emblema {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 70px;
  height: 70px;
  margin: 8px 0;
}

.grafico-logo {
  display: block;
  position: relative;
  z-index: 1;
  width: 48px;
  height: 48px;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.emblema-punto {
  position: absolute;
  right: 5px;
  bottom: 8px;
  z-index: 2;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-principal);
}

.nucleo-centro h3 {
  margin: 0;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: 2.15rem;
  line-height: 1;
  font-weight: 600;
}

.nucleo-centro h3 span {
  display: block;
  color: var(--color-principal);
  font-style: italic;
}

.nucleo-centro p {
  max-width: 155px;
  margin: 12px 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: .75rem;
  line-height: 1.6;
}

.nucleo-linea {
  width: 35px;
  height: 1px;
  background: var(--color-principal);
}

/* ========================================
   CONEXIONES ANIMADAS
======================================== */

.rayos-sectores {
  position: absolute;
  z-index: 1;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.rayos-base,
.rayos-animados {
  fill: none;
  stroke-linecap: round;
}

.rayos-base {
  stroke: rgba(191,0,0,.32);
  stroke-width: 1.5;
  stroke-dasharray: 5 7;
}

.rayo-luz {
  stroke: url(#rayo-rojo);
  stroke-width: 2.5;
  stroke-dasharray: 35 800;
  animation: recorrer-linea 3.2s linear infinite;
  animation-delay: var(--retraso);
}

.puntos-recorrido {
  fill: rgba(191,0,0,.32);
}

.punto-luz {
  filter: drop-shadow(0 0 4px rgba(191,0,0,.75));
}

.centro-conexiones {
  position: absolute;
  z-index: 3;
  top: 50%;
  left: 0;
  width: 13px;
  height: 13px;
  border: 2px solid var(--color-principal);
  border-radius: 50%;
  background: #FFFFFF;
  transform: translate(-50%,-50%);
  box-shadow:
    0 0 0 6px rgba(191,0,0,.06),
    0 0 18px rgba(191,0,0,.15);
}

.centro-conexiones span {
  position: absolute;
  inset: -8px;
  border: 1px solid rgba(191,0,0,.28);
  border-radius: 50%;
  animation: onda-centro 2.8s ease-out infinite;
}

/* ========================================
   LISTA DE SECTORES
======================================== */

.lista-sectores {
  position: relative;
  z-index: 4;
  width: 70%;
  margin-left: auto;
  padding-right: 5%;
  display: grid;
  grid-template-rows: repeat(8, minmax(112px, auto));
}

.sector-radial {
  position: relative;
  display: grid;
  grid-template-columns: 82px minmax(0,1fr);
  align-items: center;
  gap: 23px;
  min-width: 0;
  padding: 12px 0;
  opacity: 0;
  visibility: hidden;
  transform: translateX(35px);
  transition:
    opacity .7s ease,
    transform .8s cubic-bezier(.16,1,.3,1),
    visibility 0s linear .8s;
  transition-delay: calc(var(--indice) * 100ms);
}

.seccion-visible .sector-radial {
  opacity: 1;
  visibility: visible;
  transform: translateX(0);
  transition:
    opacity .7s ease,
    transform .8s cubic-bezier(.16,1,.3,1),
    visibility 0s;
  transition-delay: calc(var(--indice) * 100ms);
}

/* ICONOS */

.icono-sector {
  position: relative;
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(191,0,0,.35);
  border-radius: 50%;
  color: var(--color-principal);
  background: #FFFFFF;
  box-shadow:
    0 0 0 5px rgba(191,0,0,.035),
    0 8px 25px rgba(80,0,0,.04);
  transition: transform .45s ease, box-shadow .45s ease;
}

.icono-sector::before {
  content: '';
  position: absolute;
  inset: -8px;
  border: 1px dashed rgba(191,0,0,.25);
  border-radius: 50%;
  transition: transform .5s ease;
}

.icono-sector > div {
  width: 36px;
  height: 36px;
}

.icono-sector :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
}

.numero-sector {
  position: absolute;
  top: 7px;
  left: 10px;
  font-family: var(--fuente-principal);
  font-size: .60rem;
  font-weight: 700;
}

/* INFORMACIÓN */

.informacion-sector {
  min-width: 0;
  max-width: 700px;
  padding: 5px 0;
}

.numero-etiqueta {
  display: block;
  margin-bottom: 6px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: .68rem;
  font-weight: 600;
  letter-spacing: 1.2px;
}

.informacion-sector h3 {
  margin: 0 0 6px;
  color: var(--color-texto);
  font-family: var(--fuente-principal);
  font-size: 1.12rem;
  font-weight: 600;
  line-height: 1.35;
  transition: color .3s ease;
  
}

.informacion-sector p {
  margin: 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: .88rem;
  font-weight: 400;
  line-height: 1.65;
  text-align: justify;
  text-justify: inter-word;
}

/* INTERACCIÓN */

.sector-radial:hover .icono-sector {
  transform: scale(1.07);
  box-shadow:
    0 0 0 8px rgba(191,0,0,.05),
    0 12px 30px rgba(80,0,0,.08);
}

.sector-radial:hover .icono-sector::before {
  transform: rotate(30deg);
}

.sector-radial:hover .informacion-sector h3 {
  color: var(--color-principal);
}

/* ========================================
   CIERRE
======================================== */

.cierre-sectores {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin: 40px auto 0;
  padding: 22px 20px 0;
  border-top: 1px solid rgba(191,0,0,.12);
  text-align: center;
}

.cierre-sectores p {
  margin: 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: .88rem;
  line-height: 1.7;
}

.cierre-sectores strong {
  color: var(--color-principal);
  font-weight: 600;
}

.punto-cierre {
  width: 6px;
  height: 6px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--color-principal);
}

/* ========================================
   TABLET
======================================== */

@media (min-width: 601px) and (max-width: 1100px) {
  .seccion-sectores {
    padding: 55px 0;
  }

  .encabezado-sectores {
    margin-bottom: 40px;
  }

  .composicion-sectores {
    min-height: 0;
    overflow: hidden;
  }

  .nucleo-sectores {
    position: absolute;
    z-index: 0;
    top: 0;
    left: -500px;
    width: 600px;
    height: 100%;
    min-height: 100%;
    border-radius: 0 50% 50% 0;
    transform: none;
    animation: none;
  }

  .nucleo-anillo-uno {
    width: 545px;
    height: 545px;
  }

  .nucleo-anillo-dos {
    width: 475px;
    height: 475px;
  }

  .nucleo-anillo-tres {
    width: 405px;
    height: 405px;
  }

  .nucleo-centro,
  .nucleo-marcas {
    display: none;
  }

  .lista-sectores {
    width: auto;
    margin: 0 0 0 112px;
    padding: 0 28px 0 8px;
    grid-template-rows: none;
    grid-auto-rows: auto;
  }

  .sector-radial {
    grid-template-columns: 62px minmax(0,1fr);
    gap: 17px;
    min-height: 116px;
    padding: 15px 0;
    border-bottom: 1px solid rgba(191,0,0,.10);
  }

  .sector-radial:last-child {
    border-bottom: 0;
  }

  .icono-sector {
    width: 56px;
    height: 56px;
  }

  .icono-sector > div {
    width: 30px;
    height: 30px;
  }

  .informacion-sector h3 {
    font-size: 1.05rem;
    line-height: 1.3;
  }

  .informacion-sector p {
    font-size: .82rem;
    line-height: 1.6;
  }

  .numero-etiqueta {
    font-size: .62rem;
    letter-spacing: 1px;
  }

  .rayos-sectores,
  .centro-conexiones {
    display: none;
  }

  .sector-radial::before {
    content: '';
    position: absolute;
    top: 50%;
    left: -105px;
    width: 90px;
    height: 1px;
    background: linear-gradient(
      90deg,
      rgba(191,0,0,.12),
      rgba(191,0,0,.55)
    );
  }

  .sector-radial::after {
    content: '';
    position: absolute;
    top: calc(50% - 3px);
    left: -18px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-principal);
    box-shadow: 0 0 7px rgba(191,0,0,.35);
    animation: pulso-punto 2.5s ease-in-out infinite;
  }

  .cierre-sectores {
    margin-top: 30px;
  }
}

/* ========================================
   TABLET ESTRECHA
======================================== */

@media (min-width: 601px) and (max-width: 760px) {
  .lista-sectores {
    margin-left: 94px;
    padding-right: 18px;
    padding-left: 7px;
  }

  .sector-radial {
    grid-template-columns: 53px minmax(0,1fr);
    gap: 13px;
    min-height: 0;
    padding: 17px 0;
  }

  .icono-sector {
    width: 49px;
    height: 49px;
  }

  .icono-sector > div {
    width: 26px;
    height: 26px;
  }

  .sector-radial::before {
    left: -87px;
    width: 75px;
  }

  .informacion-sector h3 {
    font-size: 1rem;
  }

  .informacion-sector p {
    font-size: .78rem;
  }
}

/* ========================================
   CELULAR
======================================== */

@media (max-width: 600px) {
  .seccion-sectores {
    padding: 45px 18px 40px;
  }

  .encabezado-sectores {
    margin-bottom: 32px;
    padding: 0;
  }

  .encabezado-sectores h2 span {
    display: block;
  }

  .composicion-sectores {
    min-height: 0;
    overflow: hidden;
  }

  .nucleo-sectores {
    position: absolute;
    z-index: 0;
    top: 0;
    left: -102px;
    width: 150px;
    height: 100%;
    min-height: 100%;
    border-radius: 0 100% 100% 0;
    transform: none;
    animation: none;
  }

  .nucleo-anillo-uno {
    width: 125px;
    height: 125px;
  }

  .nucleo-anillo-dos,
  .nucleo-anillo-tres,
  .nucleo-marcas,
  .nucleo-centro {
    display: none;
  }

  .lista-sectores {
    position: relative;
    z-index: 4;
    width: 100%;
    margin: 0;
    padding: 0 0 0 58px;
    grid-template-rows: none;
    grid-auto-rows: auto;
  }

  .sector-radial {
    grid-template-columns: 46px minmax(0,1fr);
    gap: 13px;
    min-height: 0;
    padding: 17px 0;
    border-bottom: 1px solid rgba(191,0,0,.11);
    transform: translateX(20px);
  }

  .sector-radial:last-child {
    border-bottom: 0;
  }

  .seccion-visible .sector-radial {
    transform: translateX(0);
  }

  .icono-sector {
    width: 44px;
    height: 44px;
    box-shadow: 0 0 0 3px rgba(191,0,0,.035);
  }

  .icono-sector::before {
    inset: -5px;
  }

  .icono-sector > div {
    width: 24px;
    height: 24px;
  }

  .numero-sector {
    top: 4px;
    left: 6px;
  }

  .informacion-sector {
    width: 100%;
    max-width: none;
    padding: 2px 0;
  }

  .numero-etiqueta {
    margin-bottom: 5px;
    letter-spacing: .8px;
  }

  .informacion-sector h3 {
    margin-bottom: 5px;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }

  .informacion-sector p {
    line-height: 1.65;
    overflow-wrap: anywhere;
  }

  .rayos-sectores,
  .centro-conexiones {
    display: none;
  }

  .sector-radial::before {
    content: '';
    position: absolute;
    top: 50%;
    left: -58px;
    width: 48px;
    height: 1px;
    background: linear-gradient(
      90deg,
      rgba(191,0,0,.12),
      rgba(191,0,0,.55)
    );
  }

  .sector-radial::after {
    content: '';
    position: absolute;
    top: calc(50% - 3px);
    left: -14px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-principal);
    box-shadow: 0 0 6px rgba(191,0,0,.4);
    animation: pulso-punto 2.5s ease-in-out infinite;
  }

  .cierre-sectores {
    gap: 8px;
    margin-top: 24px;
    padding: 18px 0 0;
  }
}

/* ========================================
   CELULAR MUY ESTRECHO
======================================== */

@media (max-width: 359px) {
  .seccion-sectores {
    padding-right: 12px;
    padding-left: 12px;
  }

  .lista-sectores {
    padding-left: 52px;
  }

  .sector-radial {
    grid-template-columns: 41px minmax(0,1fr);
    gap: 11px;
    padding: 15px 0;
  }

  .icono-sector {
    width: 40px;
    height: 40px;
  }

  .icono-sector > div {
    width: 22px;
    height: 22px;
  }

  .sector-radial::before {
    left: -52px;
    width: 42px;
  }
}

/* ========================================
   ANIMACIONES
======================================== */

@keyframes latido-solar {
  0%, 100% {
    scale: 1;
  }

  50% {
    scale: 1.012;
  }
}

@keyframes giro-marcas {
  to {
    transform: rotate(360deg);
  }
}

@keyframes recorrer-linea {
  0% {
    stroke-dashoffset: 835;
    opacity: 0;
  }

  15% {
    opacity: 1;
  }

  85% {
    opacity: 1;
  }

  100% {
    stroke-dashoffset: 0;
    opacity: 0;
  }
}

@keyframes onda-centro {
  0% {
    transform: scale(.7);
    opacity: .7;
  }

  100% {
    transform: scale(2.1);
    opacity: 0;
  }
}

@keyframes pulso-punto {
  0%, 100% {
    opacity: .55;
    transform: scale(.85);
  }

  50% {
    opacity: 1;
    transform: scale(1.3);
  }
}

/* ========================================
   ACCESIBILIDAD
======================================== */

@media (prefers-reduced-motion: reduce) {
  .nucleo-sectores,
  .nucleo-marcas,
  .rayos-animados,
  .puntos-recorrido,
  .centro-conexiones span,
  .sector-radial,
  .encabezado-sectores,
  .sector-radial::after {
    animation: none !important;
    transition: none !important;
  }

  .sector-radial,
  .encabezado-sectores {
    opacity: 1;
    visibility: visible;
    transform: none;
  }
}

/* ========================================
   UNIFICACIÓN TIPOGRÁFICA RESPONSIVE
======================================== */

/* TABLET */
@media (min-width: 601px) and (max-width: 1100px) {
  .encabezado-sectores h2 {
    font-size: clamp(2.5rem, 4.5vw, 3.2rem);
  }

  .encabezado-sectores p {
    font-size: .88rem;
    line-height: 1.75;
    text-align: justify;
  }
}

/* CELULAR */
@media (max-width: 600px) {
  .sobretitulo {
    margin-bottom: 18px;
    font-size: .76rem;
    letter-spacing: .19em;
  }

  .encabezado-sectores h2 {
    font-size: 2.5rem;
    line-height: 1.05;
    letter-spacing: -.035em;
  }

  .encabezado-sectores p {
    margin-top: 23px;
    font-size: .88rem;
    line-height: 1.75;
    text-align: justify;
  }

  .informacion-sector h3 {
    font-size: 1rem;
  }

  .informacion-sector p {
    font-size: .82rem;
  }

  .cierre-sectores p {
    font-size: .82rem;
  }
}
/* JUSTIFICACIÓN DE DESCRIPCIONES */
.informacion-sector p {
  text-align: justify;
  text-justify: inter-word;
}

/* ========================================
   PANTALLA HORIZONTAL 1138 × 712
======================================== */

@media (min-width: 1101px) and (max-width: 1499px) and (max-height: 800px) {

  .nucleo-sectores {
    left: -250px;
    width: 500px;
    height: 500px;
  }

  .nucleo-anillo-uno {
    width: 450px;
    height: 450px;
  }

  .nucleo-anillo-dos {
    width: 390px;
    height: 390px;
  }

  .nucleo-anillo-tres {
    width: 330px;
    height: 330px;
  }

  .nucleo-marcas span:nth-child(1) {
    transform: translateY(-240px);
  }

  .nucleo-marcas span:nth-child(2) {
    transform: translateX(240px);
  }

  .nucleo-marcas span:nth-child(3) {
    transform: translateY(240px);
  }

  .nucleo-marcas span:nth-child(4) {
    transform: translateX(-240px);
  }
}
/* ========================================
   ESCRITORIO GRANDE
   1920 × 1080
======================================== */

@media (min-width: 1800px) and (min-height: 801px) {

  .seccion-sectores {
    padding: 65px 0 45px;
  }

  .encabezado-sectores {
    max-width: 1100px;
    margin-bottom: 35px;
  }

  .encabezado-sectores h2 {
    font-size: 3.6rem;
  }

  .encabezado-sectores p {
    max-width: 750px;
    font-size: .95rem;
    margin-top: 18px;
    text-align: justify;
  }

  .linea-encabezado {
    margin-top: 18px;
  }

  .composicion-sectores {
    min-height: 850px;
  }

  /* NÚCLEO CENTRAL */

  .nucleo-sectores {
    left: -325px;
    width: 650px;
    height: 650px;
  }

  .nucleo-anillo-uno {
    width: 590px;
    height: 590px;
  }

  .nucleo-anillo-dos {
    width: 520px;
    height: 520px;
  }

  .nucleo-anillo-tres {
    width: 440px;
    height: 440px;
  }

  .nucleo-marcas span:nth-child(1) {
    transform: translateY(-310px);
  }

  .nucleo-marcas span:nth-child(2) {
    transform: translateX(310px);
  }

  .nucleo-marcas span:nth-child(3) {
    transform: translateY(310px);
  }

  .nucleo-marcas span:nth-child(4) {
    transform: translateX(-310px);
  }

  .nucleo-centro {
    right: 34px;
    width: 190px;
  }

  /* LISTA DE SECTORES */

  .lista-sectores {
    width: 73%;
    padding-right: 7%;
    grid-template-rows: repeat(8, minmax(105px, auto));
  }

  .sector-radial {
    grid-template-columns: 78px minmax(0, 1fr);
    gap: 25px;
    padding: 9px 0;
  }

  .icono-sector {
    width: 70px;
    height: 70px;
  }

  .icono-sector > div {
    width: 38px;
    height: 38px;
  }

  .informacion-sector {
    max-width: 1050px;
  }

  .informacion-sector h3 {
    font-size: 1.15rem;
  }

  .informacion-sector p {
    font-size: .88rem;
    line-height: 1.5;
  }

  .numero-etiqueta {
    margin-bottom: 4px;
    font-size: .65rem;
  }

  .cierre-sectores {
    margin-top: 25px;
    padding-top: 16px;
  }
}
/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  .seccion-sectores {
    padding: 100px 0 80px;
  }

  .encabezado-sectores {
    max-width: 1250px;
    margin-bottom: 65px;
  }

  .sobretitulo {
    font-size: .95rem;
    margin-bottom: 24px;
  }

  .encabezado-sectores h2 {
    font-size: 5rem;
  }

  .encabezado-sectores p {
    max-width: 900px;
    margin-top: 30px;
    font-size: 1.1rem;
    line-height: 1.85;
  }

  .linea-encabezado {
    width: 65px;
    margin-top: 30px;
  }

  .composicion-sectores {
    min-height: 1150px;
  }

  /* NÚCLEO CENTRAL */

  .nucleo-sectores {
    left: -390px;
    width: 780px;
    height: 780px;
  }

  .nucleo-anillo-uno {
    width: 710px;
    height: 710px;
  }

  .nucleo-anillo-dos {
    width: 625px;
    height: 625px;
  }

  .nucleo-anillo-tres {
    width: 530px;
    height: 530px;
  }

  .nucleo-marcas span:nth-child(1) {
    transform: translateY(-375px);
  }

  .nucleo-marcas span:nth-child(2) {
    transform: translateX(375px);
  }

  .nucleo-marcas span:nth-child(3) {
    transform: translateY(375px);
  }

  .nucleo-marcas span:nth-child(4) {
    transform: translateX(-375px);
  }

  .nucleo-centro {
    right: 42px;
    width: 220px;
  }

  .nucleo-etiqueta {
    font-size: .9rem;
  }

  .nucleo-emblema {
    width: 90px;
    height: 90px;
    margin: 12px 0;
  }

  .grafico-logo {
    width: 62px;
    height: 62px;
  }

  .nucleo-centro h3 {
    font-size: 2.6rem;
  }

  .nucleo-centro p {
    max-width: 190px;
    font-size: .9rem;
  }

  /* LISTA DE SECTORES */

  .lista-sectores {
    width: 73%;
    padding-right: 7%;
    grid-template-rows: repeat(8, minmax(132px, auto));
  }

  .sector-radial {
    grid-template-columns: 100px minmax(0, 1fr);
    gap: 30px;
    padding: 15px 0;
  }

  .icono-sector {
    width: 86px;
    height: 86px;
  }

  .icono-sector > div {
    width: 46px;
    height: 46px;
  }

  .numero-sector {
    font-size: .72rem;
  }

  .informacion-sector {
    max-width: 1100px;
  }

  .numero-etiqueta {
    margin-bottom: 9px;
    font-size: .82rem;
    letter-spacing: 1.5px;
  }

  .informacion-sector h3 {
    margin-bottom: 9px;
    font-size: 1.4rem;
    line-height: 1.35;
  }

  .informacion-sector p {
    font-size: 1.08rem;
    line-height: 1.7;
  }

  /* CIERRE */

  .cierre-sectores {
    gap: 20px;
    margin-top: 45px;
    padding-top: 25px;
  }

  .cierre-sectores p {
    font-size: 1.05rem;
  }

  .punto-cierre {
    width: 8px;
    height: 8px;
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

  .seccion-sectores {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
