
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import imagenIMSS from '../assets/images/imss.png'
import imagenCOFEPRIS from '../assets/images/cofepris.png'
import imagenAsesoria from '../assets/images/asesoria.png'
import imagenSAT from '../assets/images/sat.png'
import imagenSEFIN from '../assets/images/sefin2.png'
import Asesorias from '../components/Asesorias.vue'
import GestionTramites from '../components/GestionTramites.vue'
import Sectores from '../components/Sectores.vue'
const servicios = [
  {
    id: 1,
    nombre: 'SAT',
    categoria: 'SERVICIOS FISCALES',
    descripcion:
      'Asesoría, gestión y cumplimiento de obligaciones fiscales para personas físicas y negocios.',
    detalle:
      'Servicios de asesoría fiscal, elaboración y presentación de declaraciones, facturación electrónica, devoluciones de impuestos, regularización de obligaciones, actualización de información fiscal y gestión de trámites ante el Servicio de Administración Tributaria (SAT).',
    imagen:
      imagenSAT
  },
  {
    id: 2,
    nombre: 'IMSS',
    categoria: 'SEGURIDAD SOCIAL',
    descripcion:
      'Gestión y asesoría en materia de seguridad social para patrones y contribuyentes.',
    detalle:
      'Acompañamiento en trámites y procesos administrativos relacionados con el Instituto Mexicano del Seguro Social, incluyendo movimientos afiliatorios, determinación de cuotas obrero-patronales y cumplimiento de obligaciones patronales.',
    imagen:
      imagenIMSS
  },
  {
    id: 3,
    nombre: 'COFEPRIS',
    categoria: 'GESTIÓN ADMINISTRATIVA',
    descripcion:
      'Asesoría y gestión de trámites administrativos ante COFEPRIS.',
    detalle:
      'Acompañamiento en la integración de requisitos y realización de trámites ante la Comisión Federal para la Protección contra Riesgos Sanitarios (COFEPRIS), incluyendo avisos y gestiones administrativas relacionadas con sus disposiciones aplicables.',
    imagen:
      imagenCOFEPRIS
  },
  {
    id: 4,
    nombre: 'SEFIN',
    categoria: 'OBLIGACIONES ESTATALES',
    descripcion:
      'Asesoría y gestión de obligaciones fiscales de ámbito estatal.',
    detalle:
      'Acompañamiento en el cumplimiento de obligaciones estatales, presentación de declaraciones, gestión del Impuesto Sobre Nóminas (ISN) y trámites administrativos ante la Secretaría de Finanzas correspondiente.',
    imagen:
      imagenSEFIN
  }
]

const indiceActual = ref(0)

let intervalo = null

function posicionTarjeta(indice) {
  const total = servicios.length
  let diferencia = (indice - indiceActual.value + total) % total

  if (diferencia > Math.floor(total / 2)) {
    diferencia -= total
  }

  return diferencia
}

function estiloTarjeta(indice) {
  const posicion = posicionTarjeta(indice)
  const visible = Math.abs(posicion) <= 1

  return {
    transform: `
      translateX(${posicion * 82}%)
      scale(${posicion === 0 ? 1 : 0.80})
    `,
    opacity: visible ? (posicion === 0 ? 1 : 0.78) : 0,
    zIndex: posicion === 0 ? 3 : 2,
    pointerEvents: visible ? 'auto' : 'none'
  }
}

function avanzarServicio() {
  indiceActual.value = (indiceActual.value + 1) % servicios.length
}

function regresarServicio() {
  indiceActual.value =
    (indiceActual.value - 1 + servicios.length) % servicios.length
}

function reiniciarIntervalo() {
  clearInterval(intervalo)

  intervalo = setInterval(() => {
    avanzarServicio()
  }, 5000)
}

function navegarAnterior() {
  regresarServicio()
  reiniciarIntervalo()
}

function navegarSiguiente() {
  avanzarServicio()
  reiniciarIntervalo()
}

onMounted(() => {
  indiceActual.value = 0

  intervalo = setInterval(() => {
    avanzarServicio()
  }, 5000)
})

onUnmounted(() => {
  clearInterval(intervalo)
})
</script>

<template>
  <section id="servicios" class="seccion-servicios">

    <header class="encabezado-servicios">
      <span class="etiqueta-servicios">
        ¿CÓMO PODEMOS AYUDARTE?
      </span>

      <h2>Nuestros servicios</h2>

      <p>
        Una oferta de servicios contables, fiscales y administrativos 
        enfocada en el cumplimiento de obligaciones, la gestión de trámites
        y la atención de cada contribuyente.
      </p>
    </header>

    <div class="carrusel-servicios">

      <button
        class="flecha-servicios flecha-anterior"
        type="button"
        aria-label="Ver servicio anterior"
        @click="navegarAnterior"
      >
        &#10094;
      </button>

      <article
        v-for="(servicio, indice) in servicios"
        :key="servicio.id"
        class="tarjeta-servicio"
        :class="{
          'tarjeta-centro': posicionTarjeta(indice) === 0
        }"
        :style="{
          ...estiloTarjeta(indice),
          '--imagen': `url('${servicio.imagen}')`
        }"
      >
        <div class="imagen-servicio"></div>
        <div class="capa-servicio"></div>

        <div class="contenido-servicio">

          <span class="numero-servicio">
            {{ String(servicio.id).padStart(2, '0') }}
          </span>

          <div class="informacion-servicio">

            <span class="categoria-servicio">
              {{ servicio.categoria }}
            </span>

            <h3>{{ servicio.nombre }}</h3>

            <p class="descripcion-servicio">
              {{ servicio.descripcion }}
            </p>

            <p class="detalle-servicio">
              {{ servicio.detalle }}
            </p>

          </div>

          <div class="pie-servicio">
            <span>MI CONTA BRENDA</span>
            <span>
              {{ String(indiceActual + 1).padStart(2, '0') }}
              / {{ String(servicios.length).padStart(2, '0') }}
            </span>
          </div>

        </div>
      </article>

      <button
        class="flecha-servicios flecha-siguiente"
        type="button"
        aria-label="Ver servicio siguiente"
        @click="navegarSiguiente"
      >
        &#10095;
      </button>

    </div>

    <div class="indicadores-servicios">
      <span
        v-for="(servicio, indice) in servicios"
        :key="servicio.id"
        class="indicador"
        :class="{ activo: indiceActual === indice }"
      ></span>
    </div>

    <p class="nota-servicios">
      Cada necesidad merece atención y orientación personalizada.
    </p>

  </section>
   <Asesorias />
   <GestionTramites />
   
</template>

<style scoped>
.seccion-servicios {
  width: 100%;
  min-height: 100vh;
  padding: 75px 4% 60px;
  background: #FAF7F7;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.encabezado-servicios {
  width: 100%;
  max-width: 720px;
  margin: 0 auto 35px;
  text-align: center;
}

.etiqueta-servicios {
  display: inline-block;
  margin-bottom: 18px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
}
.encabezado-servicios h2 {
  margin: 0;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.encabezado-servicios p {
  max-width: 470px;
  margin: 23px auto 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
}

.carrusel-servicios {
  width: 100%;
  max-width: 1150px;
  height: 480px;
  margin: 0 auto;
  position: relative;
}

.tarjeta-servicio {
  position: absolute;
  top: 25px;
  left: 26%;
  width: 48%;
  height: 420px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 15px 35px rgba(37, 37, 37, 0.16);
  transition:
    transform 1s cubic-bezier(.2, .7, .2, 1),
    opacity 1s ease,
    box-shadow 0.7s ease;
}

.imagen-servicio {
  position: absolute;
  inset: 0;
  background-image: var(--imagen);
  background-position: center;
  background-size: cover;
  transition: transform 1s ease;
}

.capa-servicio {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(20, 10, 10, 0.38) 0%,
    rgba(20, 10, 10, 0.62) 35%,
    rgba(20, 10, 10, 0.82) 70%,
    rgba(20, 10, 10, 0.95) 100%
  );
}

.contenido-servicio {
  position: absolute;
  inset: 0;
  padding: 30px 35px 25px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #FFFFFF !important;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.75);
}

.numero-servicio {
  color: #FFFFFF !important;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 3px;
}

.informacion-servicio {
  width: 100%;
  max-width: 580px;
}

.categoria-servicio {
  display: block;
  color: #FFDADA !important;
  font-size: 0.85rem;
  letter-spacing: 1.5px;
  margin-bottom: 9px;
}

.informacion-servicio h3 {
  color: #FFFFFF !important;
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  font-weight: 700;
  margin: 0 0 15px;
  line-height: 1.15;
  text-align: center;
}

.descripcion-servicio {
  color: #FFFFFF !important;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.6;
  margin: 0 0 10px;
  text-align: center;
}

.detalle-servicio {
  color: #FFFFFF !important;
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 0;
  text-align: justify;
  text-align-last: left;
  word-spacing: normal;
  letter-spacing: -0.2px;
  line-height: 1.5;
 
}

.pie-servicio {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #FFFFFF !important;
  font-size: 0.7rem;
  letter-spacing: 2px;
  font-weight: 600;
}

.pie-servicio span {
  color: #FFFFFF !important;
}

/* FLECHAS DE NAVEGACIÓN */
.flecha-servicios {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(191, 0, 0, 0.25);
  border-radius: 50%;
  background: #FFFFFF;
  color: #BF0000;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background 0.3s ease,
    color 0.3s ease,
    box-shadow 0.3s ease;
}

.flecha-servicios:hover {
  background: #BF0000;
  color: #FFFFFF;
  box-shadow: 0 5px 15px rgba(191, 0, 0, 0.2);
}

.flecha-anterior {
  left: 2%;
}

.flecha-siguiente {
  right: 2%;
}

.flecha-servicios:focus-visible {
  outline: 3px solid rgba(191, 0, 0, 0.35);
  outline-offset: 3px;
}

.indicadores-servicios {
  display: flex;
  justify-content: center;
  gap: 9px;
  margin-top: 8px;
}

.indicador {
  width: 7px;
  height: 7px;
  border-radius: 10px;
  background: #D9BABA;
  transition: all 0.4s ease;
}

.indicador.activo {
  width: 26px;
  background: #BF0000;
}

.nota-servicios {
  color: #666666 !important;
  text-align: center;
  font-size: 0.85rem;
  margin-top: 22px;
}

/* ========================================
   MONITOR AMPLIO — 1500px EN ADELANTE
======================================== */

@media (min-width: 1800px) {
  .seccion-servicios {
    padding: 90px 5% 70px;
  }

  .encabezado-servicios {
    max-width: 900px;
    margin-bottom: 45px;
  }

  .encabezado-servicios h2 {
    font-size: 4.2rem;
  }

  .encabezado-servicios p {
    max-width: 650px;
    font-size: 1rem;
  }

  .carrusel-servicios {
    max-width: 1450px;
    height: 560px;
  }

  .tarjeta-servicio {
    top: 25px;
    left: 26%;
    width: 48%;
    height: 490px;
  }

  .contenido-servicio {
    padding: 38px 45px 30px;
  }

  .informacion-servicio {
    max-width: 680px;
    margin: 0 auto;
  }

  .informacion-servicio h3 {
    font-size: 3rem;
  }

  .descripcion-servicio {
    font-size: 1.1rem;
  }

  .detalle-servicio {
    font-size: 1rem;
    line-height: 1.7;
  }

  .flecha-anterior {
    left: 4%;
  }

  .flecha-siguiente {
    right: 4%;
  }

  .nota-servicios {
    font-size: 0.95rem;
    margin-top: 25px;
  }
}

/* ========================================
   LAPTOP — 1101px A 1499px
======================================== */

@media (min-width: 1101px) and (max-width: 1499px) {
  .seccion-servicios {
    padding: 75px 4% 60px;
  }

  .carrusel-servicios {
    max-width: 1200px;
    height: 490px;
  }

  .tarjeta-servicio {
    left: 26%;
    width: 48%;
    height: 430px;
  }

  .contenido-servicio {
    padding: 30px 32px 25px;
  }

  .detalle-servicio {
    font-size: 0.86rem;
  }
}

/* ========================================
   TABLET HORIZONTAL — 769px A 1100px
======================================== */

@media (min-width: 769px) and (max-width: 1100px) {
  .seccion-servicios {
    min-height: auto;
    padding: 70px 30px 55px;
  }

  .encabezado-servicios {
    max-width: 680px;
    margin-bottom: 30px;
  }

  .encabezado-servicios h2 {
    font-size: 3.1rem;
  }

  .carrusel-servicios {
    max-width: 900px;
    height: 460px;
  }

  .tarjeta-servicio {
    top: 20px;
    left: 19%;
    width: 62%;
    height: 420px;
  }

  .contenido-servicio {
    padding: 27px 30px 24px;
  }

  .informacion-servicio {
    max-width: 540px;
    margin: 0 auto;
  }

  .informacion-servicio h3 {
    font-size: 2.1rem;
  }

  .descripcion-servicio {
    font-size: 0.94rem;
  }

  .detalle-servicio {
    font-size: 0.84rem;
    line-height: 1.55;
  }

  .flecha-anterior {
    left: 1%;
  }

  .flecha-siguiente {
    right: 1%;
  }
}

/* ========================================
   TABLET VERTICAL — 601px A 768px
======================================== */

@media (min-width: 601px) and (max-width: 768px) {
  .seccion-servicios {
    min-height: auto;
    padding: 65px 25px 50px;
  }

  .encabezado-servicios {
    max-width: 600px;
    margin-bottom: 28px;
  }

  .encabezado-servicios h2 {
    font-size: 3rem;
  }

  .encabezado-servicios p {
    font-size: 0.86rem;
  }

  .carrusel-servicios {
    max-width: 680px;
    height: 450px;
  }

  .tarjeta-servicio {
    top: 20px;
    left: 12%;
    width: 76%;
    height: 410px;
  }

  .contenido-servicio {
    padding: 25px 28px 22px;
  }

  .informacion-servicio h3 {
    font-size: 2rem;
  }

  .descripcion-servicio {
    font-size: 0.9rem;
  }

  .detalle-servicio {
    font-size: 0.82rem;
    line-height: 1.55;
  }

  .flecha-anterior {
    left: 0;
  }

  .flecha-siguiente {
    right: 0;
  }
}

/* ========================================
   CELULAR — HASTA 600px
======================================== */

@media (max-width: 600px) {
  .seccion-servicios {
    min-height: auto;
    padding: 55px 16px 45px;
  }

  .encabezado-servicios {
    margin-bottom: 25px;
  }

  .etiqueta-servicios {
    font-size: 0.67rem;
    letter-spacing: 0.14em;
    margin-bottom: 14px;
  }

  .encabezado-servicios h2 {
    font-size: 2.5rem;
  }

  .encabezado-servicios p {
    max-width: 100%;
    margin-top: 16px;
    font-size: 0.84rem;
    line-height: 1.7;
  }

  .carrusel-servicios {
    width: 100%;
    height: 440px;
    overflow: hidden;
  }

  .tarjeta-servicio {
    top: 15px;
    left: 8%;
    width: 84%;
    height: 410px;
    border-radius: 15px;
  }

  .contenido-servicio {
    padding: 21px 19px 20px;
  }

  .numero-servicio {
    font-size: 0.78rem;
  }

  .informacion-servicio {
    width: 100%;
  }

  .categoria-servicio {
    font-size: 0.7rem;
    letter-spacing: 1px;
    margin-bottom: 8px;
  }

  .informacion-servicio h3 {
    font-size: 1.75rem;
    margin-bottom: 12px;
  }

  .descripcion-servicio {
    font-size: 0.86rem;
    line-height: 1.5;
    margin-bottom: 10px;
  }

  .detalle-servicio {
    font-size: 0.78rem;
    line-height: 1.5;
    text-align: left;
  }

  .pie-servicio {
    font-size: 0.58rem;
    letter-spacing: 1.2px;
  }

  .flecha-servicios {
    width: 32px;
    height: 32px;
    font-size: 0.75rem;
    background: rgba(255, 255, 255, 0.96);
  }

  .flecha-anterior {
    left: 1px;
  }

  .flecha-siguiente {
    right: 1px;
  }

  .indicadores-servicios {
    margin-top: 10px;
  }

  .nota-servicios {
    padding: 0 8px;
    margin-top: 18px;
    font-size: 0.76rem;
    line-height: 1.5;
  }
}

/* ========================================
   CELULARES PEQUEÑOS — HASTA 380px
======================================== */

@media (max-width: 380px) {
  .seccion-servicios {
    padding-right: 12px;
    padding-left: 12px;
  }

  .encabezado-servicios h2 {
    font-size: 2.25rem;
  }

  .carrusel-servicios {
    height: 450px;
  }

  .tarjeta-servicio {
    left: 6%;
    width: 88%;
    height: 420px;
  }

  .contenido-servicio {
    padding: 18px 15px;
  }

  .informacion-servicio h3 {
    font-size: 1.55rem;
  }

  .descripcion-servicio {
    font-size: 0.82rem;
  }

  .detalle-servicio {
    font-size: 0.74rem;
  }

  .pie-servicio {
    font-size: 0.53rem;
    letter-spacing: 0.8px;
  }
}

/* ========================================
   MOVIMIENTO REDUCIDO
======================================== */

@media (prefers-reduced-motion: reduce) {
  .tarjeta-servicio,
  .imagen-servicio,
  .indicador {
    transition: none;
  }
}
/* ========================================
   CELULAR HORIZONTAL
   PANTALLAS DE 601px A 950px
======================================== */

@media (orientation: landscape)
  and (min-width: 601px)
  and (max-width: 950px) {

  .seccion-servicios {
    min-height: auto;
    padding: 30px 4% 35px;
  }

  .encabezado-servicios {
    margin-bottom: 18px;
  }

  .etiqueta-servicios {
    font-size: 0.65rem;
    margin-bottom: 8px;
  }

  .encabezado-servicios h2 {
    font-size: 2rem;
  }

  .encabezado-servicios p {
    margin-top: 10px;
    font-size: 0.72rem;
    line-height: 1.45;
  }

  .carrusel-servicios {
    max-width: 680px;
    height: 340px;
  }

  .tarjeta-servicio {
    top: 10px;
    left: 19%;
    width: 62%;
    height: 310px;
    border-radius: 14px;
  }

  .contenido-servicio {
    padding: 17px 22px 15px;
  }

  .numero-servicio {
    font-size: 0.7rem;
  }

  .categoria-servicio {
    font-size: 0.65rem;
    margin-bottom: 5px;
  }

  .informacion-servicio h3 {
    font-size: 1.6rem;
    margin-bottom: 8px;
  }

  .descripcion-servicio {
    font-size: 0.76rem;
    line-height: 1.4;
    margin-bottom: 7px;
  }

  .detalle-servicio {
    font-size: 0.68rem;
    line-height: 1.4;
  }

  .pie-servicio {
    font-size: 0.55rem;
    letter-spacing: 1px;
  }

  .flecha-servicios {
    width: 34px;
    height: 34px;
    font-size: 0.75rem;
  }

  .indicadores-servicios {
    margin-top: 5px;
  }

  .nota-servicios {
    margin-top: 12px;
    font-size: 0.68rem;
  }
}
/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  .seccion-servicios {
    min-height: 100vh;
    padding: 120px 5% 90px;
  }

  /* ENCABEZADO */

  .encabezado-servicios {
    max-width: 1100px;
    margin-bottom: 60px;
  }

  .etiqueta-servicios {
    font-size: 1rem;
    margin-bottom: 24px;
  }

  .encabezado-servicios h2 {
    font-size: 5rem;
  }

  .encabezado-servicios p {
    max-width: 750px;
    margin-top: 30px;
    font-size: 1.15rem;
    line-height: 1.85;
  }

  /* CARRUSEL */

  .carrusel-servicios {
    max-width: 1850px;
    height: 720px;
  }

  .tarjeta-servicio {
    top: 30px;
    left: 26%;
    width: 48%;
    height: 650px;
    border-radius: 25px;
  }

  /* CONTENIDO */

  .contenido-servicio {
    padding: 48px 60px 38px;
  }

  .numero-servicio {
    font-size: 1.1rem;
  }

  .informacion-servicio {
    max-width: 950px;
  }

  .categoria-servicio {
    font-size: 1rem;
    margin-bottom: 15px;
    letter-spacing: 2px;
  }

  .informacion-servicio h3 {
    font-size: 4rem;
    margin-bottom: 22px;
  }

  .descripcion-servicio {
    font-size: 1.3rem;
    line-height: 1.7;
    margin-bottom: 18px;
  }

  .detalle-servicio {
    font-size: 1.15rem;
    line-height: 1.8;
    letter-spacing: 0;
  }

  .pie-servicio {
    font-size: 0.9rem;
    letter-spacing: 2.5px;
  }

  /* FLECHAS */

  .flecha-servicios {
    width: 58px;
    height: 58px;
    font-size: 1.3rem;
  }

  .flecha-anterior {
    left: 4%;
  }

  .flecha-siguiente {
    right: 4%;
  }

  /* INDICADORES */

  .indicadores-servicios {
    gap: 13px;
    margin-top: 18px;
  }

  .indicador {
    width: 10px;
    height: 10px;
  }

  .indicador.activo {
    width: 36px;
  }

  .nota-servicios {
    margin-top: 30px;
    font-size: 1.05rem;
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

  .seccion-tramites {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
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

  .seccion-servicios {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
