<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import logoSitio from '../assets/images/logo-sitioB.png'

const conceptos = [
  'Claridad en cada proceso.',
  'Acompañamiento en cada proceso.'
]

const conceptoActual = ref(0)

let intervalo = null

onMounted(() => {
  intervalo = setInterval(() => {
    conceptoActual.value =
      (conceptoActual.value + 1) % conceptos.length
  }, 3500)
})

onUnmounted(() => {
  if (intervalo) clearInterval(intervalo)
})
</script>

<template>
  <section id="presentacion" class="presentacion">

    <!-- FONDO DECORATIVO -->
    <div class="fondo-decorativo" aria-hidden="true">

      <div class="fondo-brillo"></div>

      <div class="fondo-cintas">
        <div class="cinta cinta-superior"></div>
        <div class="cinta cinta-inferior"></div>
      </div>

      <div class="circulo circulo-grande"></div>
      <div class="circulo circulo-mediano"></div>
      <div class="circulo circulo-pequeno"></div>

      <div class="destello destello-uno"></div>
      <div class="destello destello-dos"></div>

    </div>

    <!-- CONTENIDO -->
    <div class="presentacion-contenido">

      <div class="presentacion-texto">

        <h1>
          Contabilidad y 
          <span>asesoría fiscal</span>
          con confianza
        </h1>

        <div
          class="concepto-animado"
          :key="conceptoActual"
        >
          {{ conceptos[conceptoActual] }}
        </div>

        <p>
          Servicios contables y fiscales con atención 
          profesional, personalizada y enfocada 
          en el cumplimiento de tus obligaciones.
        </p>

        <div class="presentacion-firma">
  <span class="firma-linea"></span>

  <div class="firma-datos">
    <span>C.P. BRENDA GARCÍA</span>
    <span class="firma-telefono">494 106 2512</span>
  </div>

  <span class="firma-linea"></span>
</div>

      </div>

      <!-- ELEMENTO GRÁFICO -->
      <div class="presentacion-grafico" aria-hidden="true">

        <div class="grafico-orbita orbita-externa"></div>
        <div class="grafico-orbita orbita-media"></div>
        <div class="grafico-orbita orbita-interna"></div>

        <!-- LOGOTIPO EN LUGAR DE LA B -->
        <img
          :src="logoSitio"
          alt=""
          class="grafico-logo"
        />

        <!-- RAYO DE IDENTIDAD: CONSERVADO -->
        <div class="grafico-rayo">
          <svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg">
            <path
              class="rayo-silueta"
              d="M58 5 L18 79 H45 L34 145 L84 61 H55 Z"
            />
          </svg>
        </div>

        <div class="grafico-iniciales">
          <span>Tu contadora de confianza</span>
          <span>CONTADOR PÚBLICO</span>
        </div>

        <div class="grafico-punto punto-uno"></div>
        <div class="grafico-punto punto-dos"></div>
        <div class="grafico-punto punto-tres"></div>
        <div class="grafico-punto punto-cuatro"></div>

      </div>

    </div>

  </section>
</template>

<style scoped>

/* ========================================
   PRESENTACIÓN
======================================== */

.presentacion {
  --vino-profundo: #3B0102;
  --vino-oscuro: #420305;
  --vino-medio: #62080D;
  --vino-claro: #78161B;
  --rojo-suave: #A97172;
  --blanco: #FFFFFF;
  --blanco-suave: rgba(255,255,255,.78);

  position: relative;
  isolation: isolate;
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;

  display: flex;
  align-items: center;

  overflow: hidden;
  color: var(--blanco);

  background:
    radial-gradient(
      ellipse at 78% 45%,
      rgba(120,22,27,.85),
      transparent 43%
    ),
    linear-gradient(
      120deg,
      var(--vino-profundo),
      var(--vino-medio) 65%,
      var(--vino-oscuro)
    );
}

/* ========================================
   FONDO DECORATIVO
======================================== */

.fondo-decorativo {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.fondo-brillo {
  position: absolute;
  width: 650px;
  height: 650px;
  top: 50%;
  right: -200px;
  transform: translateY(-50%);
  border-radius: 50%;

  background: radial-gradient(
    circle,
    rgba(255,255,255,.13),
    rgba(169,113,114,.06) 35%,
    transparent 68%
  );

  animation: brillo-fondo 7s ease-in-out infinite;
}

/* ========================================
   CINTAS DECORATIVAS
======================================== */

.fondo-cintas {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.cinta {
  position: absolute;
  pointer-events: none;
}

.cinta-superior {
  width: 115%;
  height: 30%;
  top: -15%;
  left: -7%;

  border-radius: 0 0 55% 35%;
  transform: rotate(-8deg);

  background:
    linear-gradient(
      165deg,
      rgba(180,20,31,.42),
      rgba(100,3,10,.18) 48%,
      transparent
    );

  border-bottom: 1px solid rgba(255,170,170,.17);
}

.cinta-inferior {
  width: 120%;
  height: 25%;
  bottom: -10%;
  left: -10%;

  border-radius: 55% 45% 0 0;
  transform: rotate(5deg);

  background:
    linear-gradient(
      175deg,
      rgba(180,20,35,.35),
      rgba(100,3,12,.18) 55%,
      rgba(45,0,5,.1)
    );

  border-top: 1px solid rgba(255,170,170,.18);
}

.cinta-superior::after,
.cinta-inferior::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;

  background: linear-gradient(
    110deg,
    transparent 15%,
    rgba(255,255,255,.08) 35%,
    transparent 55%
  );

  opacity: .5;
}

/* ========================================
   CÍRCULOS DEL FONDO
======================================== */

.circulo {
  position: absolute;
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 50%;
}

.circulo-grande {
  width: 760px;
  height: 760px;
  top: 50%;
  right: -230px;
  transform: translateY(-50%);
  animation: flotar 12s ease-in-out infinite;
}

.circulo-mediano {
  width: 580px;
  height: 580px;
  top: 50%;
  right: -140px;
  transform: translateY(-50%);
  border-color: rgba(255,255,255,.13);
  animation: flotar 10s ease-in-out infinite reverse;
}

.circulo-pequeno {
  width: 390px;
  height: 390px;
  top: 50%;
  right: -45px;
  transform: translateY(-50%);
  border-color: rgba(255,255,255,.17);
}

/* ========================================
   DESTELLOS DEL FONDO
======================================== */

.destello {
  position: absolute;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #FFFFFF;

  box-shadow:
    0 0 8px 3px rgba(255,255,255,.6),
    0 0 18px 7px rgba(255,255,255,.25);

  animation: destello-intenso 2.5s ease-in-out infinite;
}

.destello-uno {
  top: 24%;
  right: 24%;
}

.destello-dos {
  bottom: 25%;
  left: 16%;
  animation-delay: 1.2s;
}

/* ========================================
   CONTENIDO
======================================== */

.presentacion-contenido {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1350px;
  margin: 0 auto;
  padding: 100px 8%;

  display: grid;
  grid-template-columns: 1.1fr .9fr;
  align-items: center;
  gap: 35px;
}

/* ========================================
   TEXTO
======================================== */

.presentacion-texto {
  max-width: 680px;
  animation: aparecer 1s ease both;
}

.presentacion-texto h1 {
  margin: 32px 0 22px;
  color: var(--blanco);

  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(48px, 4.9vw, 62px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -1.5px;
}

.presentacion-texto h1 span {
  display: block;
  color: var(--rojo-suave);
}

/* CONCEPTO CAMBIANTE */

.concepto-animado {
  min-height: 38px;
  color: var(--blanco);

  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(21px, 2.2vw, 27px);
  font-style: italic;

  animation: aparecer-concepto .7s ease both;
}

/* DESCRIPCIÓN */

.presentacion-texto p {
  max-width: 510px;
  margin-top: 24px;

  color: var(--blanco-suave);
  font-size: 14px;
  line-height: 1.95;
  text-align: justify;
}

/* FIRMA */

.presentacion-firma {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 38px;

  color: var(--blanco);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 3px;
}

/* FIRMA */

.presentacion-firma {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 14px;
  margin-top: 38px;

  color: var(--blanco);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 3px;
}

.firma-datos {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  text-align: center;
}

.firma-telefono {
  color: var(--blanco-suave);
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 2px;
}

.firma-linea {
  width: 35px;
  height: 1px;
  flex-shrink: 0;
  background: var(--rojo-suave);
}

/* ========================================
   GRÁFICO Y ÓRBITAS
======================================== */

.presentacion-grafico {
  position: relative;
  min-height: 480px;

  display: flex;
  align-items: center;
  justify-content: center;
}

.grafico-orbita {
  position: absolute;
  border: 1px solid rgba(255,255,255,.25);
  border-radius: 50%;
}

.orbita-externa {
  width: 390px;
  height: 390px;
  animation: rotar 35s linear infinite;
  box-shadow: 0 0 25px rgba(255,255,255,.08);
}

.orbita-media {
  width: 310px;
  height: 310px;
  border-style: dashed;
  border-color: rgba(255,255,255,.3);
  animation: rotar 45s linear infinite reverse;
  box-shadow: 0 0 30px rgba(255,255,255,.12);
}

.orbita-interna {
  width: 230px;
  height: 230px;
  border-color: rgba(255,255,255,.32);
  animation: orbita-brillo 4s ease-in-out infinite;
}

/* LOGOTIPO: REEMPLAZA ÚNICAMENTE LA B */

.grafico-logo {
  position: relative;
  z-index: 1;

  display: block;
  width: 220px;
  height: 260px;
  object-fit: contain;

  animation: monograma-luminoso 5s ease-in-out infinite;
}

/* ========================================
   RAYO DE IDENTIDAD
======================================== */

.grafico-rayo {
  position: absolute;
  z-index: 2;

  width: 58px;
  height: 92px;

  left: calc(50% + 82px);
  top: 50%;

  transform: translateY(-50%) rotate(8deg);

  display: flex;
  align-items: center;
  justify-content: center;

  filter:
    drop-shadow(0 0 8px rgba(255,255,255,.35))
    drop-shadow(0 0 20px rgba(255,255,255,.18));

  animation: rayo-luminoso 4s ease-in-out infinite;
}

.grafico-rayo svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.rayo-silueta {
  fill: #FFFFFF;
  stroke: rgba(255,255,255,.8);
  stroke-width: 2;
  stroke-linejoin: round;
}

/* IDENTIDAD */

.grafico-iniciales {
  position: absolute;
  bottom: 20px;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  color: var(--blanco);
}

.grafico-iniciales span:first-child {
  font-family: 'Cormorant Garamond', serif;
  font-size: 25px;
  letter-spacing: 5px;
}

.grafico-iniciales span:last-child {
  color: var(--blanco-suave);
  font-size: 8px;
  letter-spacing: 3px;
}

/* ========================================
   PUNTOS LUMINOSOS DEL GRÁFICO
======================================== */

.grafico-punto {
  position: absolute;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #FFFFFF;

  box-shadow:
    0 0 10px 3px rgba(255,255,255,.8),
    0 0 25px 8px rgba(255,255,255,.4);

  animation: punto-brillante 2.5s ease-in-out infinite;
}

.punto-uno {
  top: 45px;
  right: 100px;
}

.punto-dos {
  bottom: 95px;
  left: 65px;
  animation-delay: .8s;
}

.punto-tres {
  top: 150px;
  left: 45px;
  animation-delay: 1.5s;
}

.punto-cuatro {
  bottom: 135px;
  right: 55px;
  animation-delay: 2s;
}

/* ========================================
   INDICADOR INFERIOR
======================================== */

.presentacion-indicador {
  position: absolute;
  z-index: 2;
  left: 8%;
  bottom: 30px;

  display: flex;
  align-items: center;
  gap: 13px;

  color: var(--blanco-suave);
  font-size: 9px;
  letter-spacing: 2px;
}

.indicador-numero {
  color: var(--blanco);
  font-weight: 700;
}

.indicador-linea {
  width: 42px;
  height: 1px;
  background: var(--rojo-suave);
}

/* ========================================
   ANIMACIONES
======================================== */

@keyframes aparecer {
  from {
    opacity: 0;
    transform: translateY(25px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes aparecer-concepto {
  from {
    opacity: 0;
    transform: translateY(12px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes flotar {
  0%, 100% {
    translate: 0 0;
  }

  50% {
    translate: 0 -14px;
  }
}

@keyframes rotar {
  from {
    rotate: 0deg;
  }

  to {
    rotate: 360deg;
  }
}

@keyframes destello-intenso {
  0%, 100% {
    opacity: .3;
    transform: scale(.7);
    filter: brightness(.9);
  }

  50% {
    opacity: .9;
    transform: scale(1.4);
    filter: brightness(1.6);
  }
}

@keyframes punto-brillante {
  0%, 100% {
    opacity: .4;
    transform: scale(.7);

    box-shadow:
      0 0 5px 2px rgba(255,255,255,.5),
      0 0 12px 4px rgba(255,255,255,.2);
  }

  50% {
    opacity: 1;
    transform: scale(1.8);

    box-shadow:
      0 0 12px 5px rgba(255,255,255,1),
      0 0 30px 12px rgba(255,255,255,.7);
  }
}

@keyframes orbita-brillo {
  0%, 100% {
    border-color: rgba(255,255,255,.2);
    box-shadow: 0 0 10px rgba(255,255,255,.05);
  }

  50% {
    border-color: rgba(255,255,255,.85);
    box-shadow:
      0 0 28px rgba(255,255,255,.25),
      inset 0 0 18px rgba(255,255,255,.08);
  }
}

@keyframes monograma-luminoso {
  0%, 100% {
    transform: translateY(0) scale(1);
    filter: drop-shadow(0 0 8px rgba(255,255,255,.12));
  }

  50% {
    transform: translateY(-12px) scale(1.04);
    filter:
      drop-shadow(0 0 20px rgba(255,255,255,.3))
      drop-shadow(0 0 45px rgba(255,255,255,.2));
  }
}

@keyframes rayo-luminoso {
  0%, 100% {
    opacity: .72;
    scale: 1;
    filter:
      drop-shadow(0 0 5px rgba(255,255,255,.25))
      drop-shadow(0 0 12px rgba(255,255,255,.12));
  }

  50% {
    opacity: 1;
    scale: 1.09;
    filter:
      drop-shadow(0 0 10px rgba(255,255,255,.65))
      drop-shadow(0 0 25px rgba(255,255,255,.3));
  }
}

@keyframes brillo-fondo {
  0%, 100% {
    opacity: .4;
    scale: 1;
  }

  50% {
    opacity: 1;
    scale: 1.2;
  }
}

/* ========================================
   TABLET
======================================== */

@media (max-width: 1000px) {

  .presentacion-contenido {
    grid-template-columns: 1fr .8fr;
    padding: 90px 5%;
    gap: 10px;
  }

  .grafico-logo {
    width: 190px;
    height: 220px;
  }

  .grafico-rayo {
    width: 48px;
    height: 78px;
    left: calc(50% + 65px);
  }

  .orbita-externa {
    width: 320px;
    height: 320px;
  }

  .orbita-media {
    width: 260px;
    height: 260px;
  }

  .orbita-interna {
    width: 195px;
    height: 195px;
  }

  .presentacion-texto h1 {
    font-size: clamp(48px, 6vw, 68px);
  }

}


/* ========================================
   IPAD PRO Y TABLETS GRANDES
======================================== */

@media (min-width: 1001px) and (max-width: 1100px) {

  .presentacion {
    min-height: calc(100svh - 185px);
  }

  .presentacion-contenido {
    grid-template-columns: 1fr 0.95fr;
    padding: 35px 5%;
    gap: 15px;
  }

  /* TEXTO MÁS GRANDE */

  .presentacion-texto {
    max-width: 100%;
  }

  .presentacion-texto h1 {
    margin: 15px 0 20px;
    font-size: 68px;
    line-height: 1;
  }

  .concepto-animado {
    font-size: 25px;
    min-height: 38px;
  }

  .presentacion-texto p {
    max-width: 100%;
    margin-top: 20px;
    font-size: 16px;
    line-height: 1.8;
  }

  .presentacion-firma {
    margin-top: 28px;
  }

  /* GRÁFICO MÁS GRANDE */

  .presentacion-grafico {
    min-height: 430px;
  }

  .orbita-externa {
    width: 360px;
    height: 360px;
  }

  .orbita-media {
    width: 300px;
    height: 300px;
  }

  .orbita-interna {
    width: 225px;
    height: 225px;
  }

  .grafico-logo {
    width: 215px;
    height: 250px;
  }

  .grafico-rayo {
    width: 52px;
    height: 85px;
    left: calc(50% + 78px);
  }

  .grafico-iniciales span:first-child {
    font-size: 24px;
  }
}

/* ========================================
   CELULAR
======================================== */

@media (max-width: 700px) {

  .presentacion {
    min-height: 100svh;
    align-items: center;
  }

  .presentacion-contenido {
    grid-template-columns: 1fr;
    padding: 75px 25px 85px;
    gap: 0;
  }

  .presentacion-texto {
    width: 100%;
    max-width: 100%;
    text-align: center;
  }

  .presentacion-texto h1 {
    margin: 25px 0 18px;
    font-size: clamp(43px, 11vw, 60px);
    line-height: 1;
    text-align: center;
  }

  .presentacion-texto h1 span {
    text-align: center;
  }

  .concepto-animado {
    min-height: 32px;
    font-size: 21px;
    text-align: center;
  }

  .presentacion-texto p {
    max-width: 510px;
    margin: 18px auto 0;
    font-size: 13px;
    line-height: 1.8;
    text-align: center;
  }

  .presentacion-firma {
    justify-content: center;
    margin-top: 25px;
    font-size: 9px;
  }

  .presentacion-grafico {
    min-height: 245px;
    margin-top: 5px;
  }

  .orbita-externa {
    width: 220px;
    height: 220px;
  }

  .orbita-media {
    width: 180px;
    height: 180px;
  }

  .orbita-interna {
    width: 135px;
    height: 135px;
  }

  .grafico-logo {
    width: 145px;
    height: 170px;
  }

  .grafico-rayo {
    width: 38px;
    height: 62px;
    left: calc(50% + 48px);
  }

  .grafico-iniciales {
    bottom: -3px;
  }

  .grafico-iniciales span:first-child {
    font-size: 18px;
  }

  .grafico-iniciales span:last-child {
    font-size: 7px;
  }

  .punto-uno {
    top: 18px;
    right: 23%;
  }

  .punto-dos {
    bottom: 48px;
    left: 18%;
  }

  .punto-tres {
    top: 85px;
    left: 14%;
  }

  .punto-cuatro {
    bottom: 65px;
    right: 16%;
  }

  .destello-uno {
    top: 20%;
    right: 15%;
  }

  .destello-dos {
    bottom: 18%;
    left: 12%;
  }

  .presentacion-indicador {
    left: 25px;
    bottom: 22px;
  }

  .circulo-grande {
    width: 420px;
    height: 420px;
    right: -230px;
  }

  .circulo-mediano {
    width: 320px;
    height: 320px;
    right: -180px;
  }

  .circulo-pequeno {
    width: 220px;
    height: 220px;
    right: -130px;
  }

  .fondo-brillo {
    width: 400px;
    height: 400px;
    right: -230px;
  }

  .grafico-iniciales {
  left: 0;
  width: 100%;
  align-items: center;
  text-align: center;
}

.grafico-iniciales span:first-child {
  display: block;
  width: 100%;
  text-align: center;
  font-size: 18px;
  letter-spacing: 3px;
  line-height: 1.3;
}
.firma-datos {
  align-items: center;
}

.firma-telefono {
  font-size: 10px;
  letter-spacing: 1.5px;
}
}

/* ========================================
   CELULARES PEQUEÑOS
======================================== */

@media (max-width: 380px) {

  .presentacion-contenido {
    padding-right: 19px;
    padding-left: 19px;
  }

  .presentacion-texto h1 {
    font-size: 42px;
  }

  .presentacion-grafico {
    min-height: 210px;
  }

  .grafico-logo {
    width: 130px;
    height: 150px;
  }

  .grafico-rayo {
    width: 32px;
    height: 54px;
    left: calc(50% + 43px);
  }

  .presentacion-indicador {
    left: 19px;
  }
.grafico-iniciales span:first-child {
  display: block;
  width: 100%;
  text-align: center;
  font-size: 18px;
  letter-spacing: 3px;
  line-height: 1.3;
}


}

/* ========================================
   ACCESIBILIDAD
======================================== */

@media (prefers-reduced-motion: reduce) {

  .presentacion *,
  .presentacion *::before,
  .presentacion *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }

}

.presentacion-texto h1 {
  animation: entradaTitulo 1s ease-out both;
}

.presentacion-texto h1 span {
  display: inline-block;
  animation: entradaClaridad 1.2s ease-out both;
  animation-delay: 0.25s;
}

.presentacion-texto h1 {
  animation-delay: 0s;
}

.presentacion-texto h1 span {
  animation-delay: 0.25s;
}

@keyframes entradaTitulo {
  from {
    opacity: 0;
    transform: translateY(12px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes entradaClaridad {
  from {
    opacity: 0.5;
    filter: brightness(0.8);
  }

  to {
    opacity: 1;
    filter: brightness(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .presentacion-texto h1,
  .presentacion-texto h1 span {
    animation: none;
  }
}

/* ========================================
   TABLETS: IPAD MINI, IPAD PRO Y SURFACE PRO
======================================== */

@media (min-width: 701px) and (max-width: 1100px) {

  .presentacion {
    min-height: clamp(620px, calc(100svh - 185px), 950px);
    height: auto;
    align-items: center;
  }

  /* CONTENIDO GENERAL */

  .presentacion-contenido {
    width: 100%;
    grid-template-columns: 1.05fr .95fr;
    align-items: center;
    gap: 12px;

    padding: 30px 5%;
    margin: auto;
  }

  /* TEXTO */

  .presentacion-texto {
    width: 100%;
    max-width: 100%;
  }

  .presentacion-texto h1 {
    margin: 0 0 14px;
    font-size: clamp(40px, 5.2vw, 56px);
    line-height: 1.02;
    letter-spacing: -1px;
  }

  .concepto-animado {
    min-height: 32px;
    font-size: clamp(19px, 2.3vw, 24px);
  }

  .presentacion-texto p {
    max-width: 100%;
    margin-top: 15px;
    font-size: 13px;
    line-height: 1.75;
  }

  .presentacion-firma {
    margin-top: 24px;
    gap: 10px;
    font-size: 9px;
    letter-spacing: 2px;
  }

  .firma-linea {
    width: 25px;
  }

  /* GRÁFICO */

  .presentacion-grafico {
    width: 100%;
    min-height: 350px;
    margin: 0;
  }

  .orbita-externa {
    width: clamp(270px, 34vw, 330px);
    height: clamp(270px, 34vw, 330px);
  }

  .orbita-media {
    width: clamp(220px, 28vw, 270px);
    height: clamp(220px, 28vw, 270px);
  }

  .orbita-interna {
    width: clamp(165px, 22vw, 210px);
    height: clamp(165px, 22vw, 210px);
  }

  .grafico-logo {
    width: clamp(155px, 20vw, 190px);
    height: 210px;
  }

  .grafico-rayo {
    width: 43px;
    height: 72px;
    left: calc(50% + 62px);
  }

  .grafico-iniciales {
    bottom: 0;
    left: 0;
    width: 100%;
    text-align: center;
  }

  .grafico-iniciales span:first-child {
    font-size: clamp(18px, 2.2vw, 23px);
    letter-spacing: 3px;
    text-align: center;
  }

  .grafico-iniciales span:last-child {
    font-size: 7px;
  }

  /* ELEMENTOS DECORATIVOS */

  .circulo-grande {
    width: 570px;
    height: 570px;
    right: -190px;
  }

  .circulo-mediano {
    width: 440px;
    height: 440px;
    right: -140px;
  }

  .circulo-pequeno {
    width: 310px;
    height: 310px;
    right: -90px;
  }

  .fondo-brillo {
    width: 500px;
    height: 500px;
    right: -160px;
  }
}

/* ========================================
   IPAD MINI: 768 PX
======================================== */

@media (min-width: 701px) and (max-width: 800px) {

  .presentacion-contenido {
    grid-template-columns: 1.1fr .9fr;
    padding: 25px 4%;
    gap: 5px;
  }

  .presentacion-texto h1 {
    font-size: clamp(39px, 5.5vw, 45px);
  }

  .presentacion-texto p {
    font-size: 12px;
  }

  .presentacion-grafico {
    min-height: 310px;
  }

  .grafico-logo {
    width: 150px;
    height: 185px;
  }

  .grafico-rayo {
    left: calc(50% + 52px);
  }
}

/* ========================================
   CENTRADO DE IDENTIDAD EN TODOS LOS DISPOSITIVOS
======================================== */

.grafico-iniciales {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 20px;
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;
}

.grafico-iniciales span:first-child {
  display: block;
  width: 100%;
  text-align: center;

  font-family: 'Cormorant Garamond', serif;
  letter-spacing: 3px;
  line-height: 1.3;
}

.grafico-iniciales span:last-child {
  width: 100%;
  text-align: center;
}
/* ========================================
   TABLET VERTICAL 1080 × 1920
   AJUSTE DE ESPACIOS VERTICALES
======================================== */

@media (min-width: 1001px) and (max-width: 1100px)
  and (orientation: portrait) {

  .presentacion {
    min-height: auto;
    height: auto;
  }

  .presentacion-contenido {
    padding-top: 55px;
    padding-bottom: 55px;
  }

  .presentacion-texto h1 {
    margin-top: 18px;
    margin-bottom: 20px;
  }

  .presentacion-texto p {
    margin-top: 18px;
  }

  .presentacion-firma {
    margin-top: 25px;
  }

  .presentacion-grafico {
    min-height: 420px;
  }
}
/* ========================================
   PANTALLA GRANDE 1920 × 1080
======================================== */

@media (min-width: 1500px) and (min-height: 900px) {

  .presentacion-contenido {
    max-width: 1700px;
    grid-template-columns: 1.1fr .9fr;
    gap: 100px;
    padding: 80px 7%;
  }

  .presentacion-texto {
    max-width: 780px;
  }

  .presentacion-texto h1 {
    font-size: 76px;
    line-height: 1.05;
    margin-bottom: 28px;
  }

  .concepto-animado {
    font-size: 30px;
    min-height: 45px;
  }

  .presentacion-texto p {
    max-width: 620px;
    font-size: 17px;
    line-height: 2;
    margin-top: 28px;
  }

  .presentacion-firma {
    margin-top: 42px;
  }

  .presentacion-grafico {
    min-height: 620px;
  }

  .orbita-externa {
    width: 510px;
    height: 510px;
  }

  .orbita-media {
    width: 410px;
    height: 410px;
  }

  .orbita-interna {
    width: 310px;
    height: 310px;
  }

  .grafico-logo {
    width: 280px;
    height: 330px;
  }

  .grafico-rayo {
    width: 68px;
    height: 110px;
    left: calc(50% + 105px);
  }

  .grafico-iniciales {
    bottom: 15px;
  }

  .grafico-iniciales span:first-child {
    font-size: 30px;
    letter-spacing: 5px;
  }

  .grafico-iniciales span:last-child {
    font-size: 10px;
    letter-spacing: 4px;
  }

  .circulo-grande {
    width: 950px;
    height: 950px;
    right: -280px;
  }

  .circulo-mediano {
    width: 730px;
    height: 730px;
    right: -190px;
  }

  .circulo-pequeno {
    width: 520px;
    height: 520px;
    right: -85px;
  }

  .fondo-brillo {
    width: 800px;
    height: 800px;
    right: -250px;
  }
}
/* ========================================
   TABLETS
   AJUSTE DE ESPACIOS
======================================== */

@media (min-width: 701px) and (max-width: 1100px) {

  .presentacion {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

  .presentacion-contenido {
    padding-top: 55px;
    padding-bottom: 55px;
  }

  .presentacion-texto h1 {
    margin-top: 18px;
    margin-bottom: 20px;
  }

  .presentacion-texto p {
    margin-top: 18px;
  }

  .presentacion-firma {
    margin-top: 25px;
  }

  .presentacion-grafico {
    min-height: 350px;
  }
}


/* AJUSTE SUPERIOR EN PANTALLAS HORIZONTALES Y MÓVILES */

@media (max-width: 700px),
       (min-width: 701px) and (max-width: 950px) and (orientation: landscape) and (max-height: 500px) {

  .presentacion {
    margin-top: -106px !important;
  }

}
/* ========================================
   PANTALLAS HORIZONTALES
======================================== */

@media (max-width: 950px) and (orientation: landscape) {

  .presentacion {
    margin-top: -106px !important;
  }

  .presentacion-contenido {
    grid-template-columns: 1.1fr .9fr;
    padding: 25px 5%;
    gap: 12px;
  }

  .presentacion-texto h1 {
    font-size: clamp(30px, 4.5vw, 44px);
    margin: 0 0 10px;
    line-height: 1;
  }

  .concepto-animado {
    font-size: clamp(16px, 2vw, 20px);
    min-height: 25px;
  }

  .presentacion-texto p {
    margin-top: 10px;
    font-size: 11px;
    line-height: 1.5;
  }

  .presentacion-firma {
    margin-top: 12px;
    gap: 8px;
  }

  .presentacion-grafico {
    min-height: 240px;
  }

  .orbita-externa {
    width: 220px;
    height: 220px;
  }

  .orbita-media {
    width: 175px;
    height: 175px;
  }

  .orbita-interna {
    width: 130px;
    height: 130px;
  }

  .grafico-logo {
    width: 125px;
    height: 150px;
  }

  .grafico-rayo {
    width: 34px;
    height: 55px;
    left: calc(50% + 43px);
  }

  .grafico-iniciales {
    bottom: 0;
  }

  .grafico-iniciales span:first-child {
    font-size: 16px;
  }

  .grafico-iniciales span:last-child {
    font-size: 7px;
  }

}
/* ========================================
   MONITORES ULTRA GRANDES
   2200px EN ADELANTE
======================================== */

@media (min-width: 2200px) and (min-height: 1200px) {

  /* CONTENIDO GENERAL */

  .presentacion-contenido {
    width: 100%;
    max-width: 2200px;
    grid-template-columns: 1.1fr .9fr;
    gap: 120px;
    padding: 110px 7%;
  }

  /* TEXTO PRINCIPAL */

  .presentacion-texto {
    max-width: 950px;
  }

  .presentacion-texto h1 {
    font-size: 100px;
    line-height: 1.05;
    letter-spacing: -2px;
    margin-bottom: 35px;
  }

  .concepto-animado {
    font-size: 40px;
    min-height: 55px;
  }

  .presentacion-texto p {
    max-width: 850px;
    font-size: 21px;
    line-height: 1.9;
    margin-top: 35px;
  }

  /* FIRMA */

  .presentacion-firma {
    margin-top: 50px;
    gap: 20px;
    font-size: 14px;
    letter-spacing: 3px;
  }

  .firma-linea {
    width: 55px;
  }

  .firma-telefono {
    font-size: 14px;
  }

  /* GRÁFICO CENTRAL */

  .presentacion-grafico {
    min-height: 760px;
  }

  .orbita-externa {
    width: 620px;
    height: 620px;
  }

  .orbita-media {
    width: 500px;
    height: 500px;
  }

  .orbita-interna {
    width: 380px;
    height: 380px;
  }

  .grafico-logo {
    width: 350px;
    height: 410px;
  }

  .grafico-rayo {
    width: 85px;
    height: 135px;
    left: calc(50% + 130px);
  }

  /* IDENTIDAD INFERIOR */

  .grafico-iniciales {
    bottom: 30px;
  }

  .grafico-iniciales span:first-child {
    font-size: 38px;
    letter-spacing: 6px;
  }

  .grafico-iniciales span:last-child {
    font-size: 12px;
    letter-spacing: 4px;
  }

  /* ELEMENTOS DECORATIVOS */

  .circulo-grande {
    width: 1150px;
    height: 1150px;
    right: -340px;
  }

  .circulo-mediano {
    width: 880px;
    height: 880px;
    right: -240px;
  }

  .circulo-pequeno {
    width: 630px;
    height: 630px;
    right: -110px;
  }

  .fondo-brillo {
    width: 1000px;
    height: 1000px;
    right: -320px;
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

  .presentacion {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>