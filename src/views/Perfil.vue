﻿```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import retrato from '../assets/images/foto1.jpg'

const perfilSeccion = ref(null)
const animarTarjetas = ref(false)

let observador = null

onMounted(() => {
  observador = new IntersectionObserver(
    ([entrada]) => {
      if (entrada.isIntersecting) {
        animarTarjetas.value = false

        requestAnimationFrame(() => {
          animarTarjetas.value = true
        })
      } else {
        animarTarjetas.value = false
      }
    },
    {
      threshold: 0.2
    }
  )

  if (perfilSeccion.value) {
    observador.observe(perfilSeccion.value)
  }
})

onUnmounted(() => {
  if (observador) {
    observador.disconnect()
  }
})
</script>

<template>
  <section
    id="perfil"
    ref="perfilSeccion"
    class="seccion-perfil"
  >
    <div class="perfil-contenido">

      <!-- ENCABEZADO -->
      <header class="perfil-encabezado">
        <div class="perfil-etiqueta">
          <span></span>
          Detrás de Mi Conta Brenda
          <span></span>
        </div>

        <h2>Perfil profesional</h2>

        <p>
          Una formación profesional respaldada por 
          experiencia y actualización constante.
        </p>
      </header>

      <!-- COMPOSICIÓN CENTRAL -->
      <div class="perfil-escenario">

        <!-- FOTOGRAFÍA -->
        <div class="perfil-marco">
          <div class="perfil-fotografia">
            <img
              :src="retrato"
              alt="Fotografía profesional de Brenda García"
            />
          </div>
        </div>

        <!-- FORMACIÓN -->
        <article
          class="perfil-tarjeta tarjeta-formacion"
          :class="{ 'tarjetas-animadas': animarTarjetas }"
        >
          <span class="tarjeta-numero">01 / FORMACIÓN</span>

          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M3 17 24 6l21 11-21 11L3 17Z" />
            <path d="M11 21v12c8 7 18 7 26 0V21" />
            <path d="M45 18v15" />
            <path d="M42 36h6" />
          </svg>

          <h3>Formación académica</h3>
          <p>Licenciatura en Contador Público.</p>
          <p><strong>Céd. Prof. 15549765</strong></p>
          <span class="tarjeta-linea"></span>
        </article>

        <!-- EXPERIENCIA -->
        <article
          class="perfil-tarjeta tarjeta-experiencia"
          :class="{ 'tarjetas-animadas': animarTarjetas }"
        >
          <span class="tarjeta-numero">02 / EXPERIENCIA</span>

          <svg viewBox="0 0 48 48" aria-hidden="true">
            <rect x="5" y="15" width="38" height="27" rx="4" />
            <path d="M17 15V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6" />
            <path d="M5 25h38" />
            <path d="M20 25v5h8v-5" />
          </svg>

          <h3>Experiencia profesional</h3>
          <p>
            Gestión contable, declaraciones fiscales y
            atención a contribuyentes.
          </p>

          <span class="tarjeta-linea"></span>
        </article>

        <!-- ESPECIALIZACIÓN -->
        <article
          class="perfil-tarjeta tarjeta-especializacion"
          :class="{ 'tarjetas-animadas': animarTarjetas }"
        >
          <span class="tarjeta-numero">03 / ESPECIALIZACIÓN</span>

          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M5 42h38" />
            <rect x="8" y="29" width="8" height="13" />
            <rect x="21" y="21" width="8" height="21" />
            <rect x="34" y="11" width="8" height="31" />
            <path d="m7 23 13-9 9 2 12-11" />
            <path d="M33 5h8v8" />
          </svg>

          <h3>Especialidad</h3>
          <p>
            Contabilidad Gubernamental
          </p>

          <span class="tarjeta-linea"></span>
        </article>

        <!-- ENFOQUE -->
        <article
          class="perfil-tarjeta tarjeta-enfoque"
          :class="{ 'tarjetas-animadas': animarTarjetas }"
        >
          <span class="tarjeta-numero">04 / ENFOQUE</span>

          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="m5 20 8-10 8 5-7 12-9-7Z" />
            <path d="m43 20-8-10-8 5 7 12 9-7Z" />
            <path d="m14 27 10 10a4 4 0 0 0 6-5l-8-8" />
            <path d="m20 23 12 12a4 4 0 0 0 6-5L27 19" />
            <path d="m7 22-4 5 8 8 4-5" />
            <path d="m41 22 4 5-8 8-4-5" />
          </svg>

          <h3>Enfoque profesional</h3>
          <p>
            Atención personalizada, comunicación clara y
            soluciones adaptadas.
          </p>

          <span class="tarjeta-linea"></span>
        </article>

        <!-- IDENTIFICACIÓN -->
        <div class="perfil-sello">
          <span class="sello-nombre">Brenda García</span>
          <span class="sello-profesion">
            <i></i>
            CONTADOR PÚBLICO
            <i></i>
          </span>
          <!--<span class="sello-cedula">
            Céd. Prof. 15549765
          </span>-->

          
        </div>

      </div>

      <!-- DESCRIPCIÓN -->
      <div class="perfil-descripcion">
        <p>
          Soy Brenda García, Contadora Pública y fundadora de Mi Conta Brenda. 
          Me dedico a brindar servicios de asesoría contable y fiscal, 
          acompañando a personas físicas, emprendedores y negocios 
          en el cumplimiento de sus obligaciones y la gestión de sus trámites.
        
        </p>

        <p>
          A lo largo de mi trayectoria he desarrollado experiencia en procesos contables, 
          declaraciones fiscales, trámites ante instituciones y orientación a contribuyentes. 
          Mi trabajo se distingue por la atención personalizada, la comunicación clara y 
          el compromiso de ofrecer soluciones de acuerdo con las necesidades de cada cliente.
          
        </p>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* ========================================
   SECCIÓN GENERAL
======================================== */

.seccion-perfil {
  position: relative;
  padding: 85px 5% 100px;
  overflow: hidden;
  background: #fbf7f2;
}

.perfil-contenido {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

/* ========================================
   ENCABEZADO
======================================== */

.perfil-encabezado {
  max-width: 850px;
  margin: 0 auto 28px;
  text-align: center;
}

.perfil-etiqueta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: .76rem;
  font-weight: 700;
  letter-spacing: .19em;
}

.perfil-etiqueta span {
  display: block;
  width: 55px;
  height: 1px;
  background: #a67c43;
}

.perfil-encabezado h2 {
  margin: 10px 0 5px;
  color: #211719;
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  line-height: 1.05;
  font-weight: 600;
  letter-spacing: -.035em;
}

.perfil-encabezado p {
  max-width: 650px;
  margin: 8px auto 0;
  color: #382b2b;
  font-family: var(--fuente-principal);
  font-size: .88rem;
  font-style: italic;
  line-height: 1.75;
}

/* ========================================
   ESCENARIO CENTRAL
======================================== */

.perfil-escenario {
  position: relative;
  width: 100%;
  max-width: 1060px;
  height: 680px;
  margin: 0 auto;
}

/* ========================================
   FOTOGRAFÍA
======================================== */

.perfil-marco {
  position: absolute;
  z-index: 1;
  top: 0;
  left: 50%;
  width: 440px;
  height: 650px;
  padding: 10px;
  transform: translateX(-50%);
  border: 2px solid #b9955e;
  border-radius: 225px 225px 0 0;
}

.perfil-fotografia {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 215px 215px 0 0;
  background: #e8ded3;
}

.perfil-fotografia img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  transition: transform .8s ease;
}

.perfil-marco:hover .perfil-fotografia img {
  transform: scale(1.035);
}

/* ========================================
   TARJETAS
======================================== */

.perfil-tarjeta {
  position: absolute;
  z-index: 3;
  width: 230px;
  min-height: 285px;
  padding: 25px 19px 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background: #fffaf5;
  border: 1px solid rgba(105, 48, 57, .12);
  border-radius: 17px;
  box-shadow: 0 8px 22px rgba(54, 30, 28, .13);
  opacity: 0;
  transform: translateY(45px);
  box-shadow: 0 8px 22px rgba(54, 30, 28, .13);
}

/* ANIMACIÓN ACTIVADA POR VISIBILIDAD */

.perfil-tarjeta.tarjetas-animadas {
  animation: aparecerTarjeta .9s ease both;
}

/* RETRASOS ENTRE TARJETAS */

.tarjeta-formacion.tarjetas-animadas {
  animation-delay: .15s;
}

.tarjeta-experiencia.tarjetas-animadas {
  animation-delay: .3s;
}

.tarjeta-especializacion.tarjetas-animadas {
  animation-delay: .45s;
}

.tarjeta-enfoque.tarjetas-animadas {
  animation-delay: .6s;
}

/* EFECTO AL PASAR EL CURSOR */

.perfil-tarjeta:hover {
  box-shadow: 0 12px 26px rgba(54, 30, 28, .18),
              0 3px 8px rgba(54, 30, 28, .08);
  z-index: 5;
}

.tarjeta-numero {
  width: 100%;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: .65rem;
  font-weight: 700;
  letter-spacing: .15em;
}

.perfil-tarjeta svg {
  width: 48px;
  height: 48px;
  margin: 17px 0 12px;
  fill: none;
  stroke: var(--color-principal);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke .35s ease, transform .35s ease;
}

/* ICONOS EN ROJO AL PASAR EL CURSOR */
.perfil-tarjeta:hover svg {
 stroke: #BF0000;
  fill:rgba(54, 30, 28, 0);
}

.perfil-tarjeta h3 {
  margin: 0 0 13px;
  color: #211719;
  font-family: var(--fuente-principal);
  font-size: 1rem;
  line-height: 1.4;
  font-weight: 700;
}

.perfil-tarjeta p {
  margin: 0;
  color: #382b2b;
  font-family: var(--fuente-principal);
  font-size: .82rem;
  line-height: 1.75;
}

.tarjeta-formacion p strong {
  font-weight: 700;
  font-style: normal;
}

.tarjeta-linea {
  width: 70px;
  height: 2px;
  margin-top: auto;
  background: var(--color-principal);
}

/* ========================================
   POSICIONES DE TARJETAS
======================================== */

.tarjeta-formacion {
  top: 75px;
  left: 0;
}

.tarjeta-experiencia {
  top: 75px;
  right: 0;
}

.tarjeta-especializacion {
  top: 390px;
  left: 0;
}

.tarjeta-enfoque {
  top: 390px;
  right: 0;
}

/* ========================================
   IDENTIFICACIÓN
======================================== */

.perfil-sello {
  position: absolute;
  z-index: 4;
  bottom: -12px;
  left: 50%;
  width: fit-content;
  min-width: 0;
  padding: 10px 24px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translateX(-50%);
  background: var(--color-principal);
  border: 2px solid #c6a36d;
  border-radius: 45px;
  box-shadow: 0 7px 20px rgba(52, 20, 29, .22);
}

.sello-nombre {
  color: #fff8f0;
  font-family: var(--fuente-marca);
  font-size: 1.8rem;
  font-style: italic;
  font-weight: 600;
  line-height: 1.05;
  white-space: nowrap;
}

.sello-profesion {
  margin-top: 5px;
  display: flex;
  align-items: center;
  gap: 9px;
  color: #fff8f0;
  font-family: var(--fuente-principal);
  font-size: .65rem;
  font-weight: 700;
  letter-spacing: .15em;
  white-space: nowrap;
}

.sello-profesion i {
  width: 20px;
  height: 1px;
  background: #d5b47d;
}

/* ========================================
   DESCRIPCIÓN
======================================== */

.perfil-descripcion {
  box-sizing: border-box;
  width: 100%;
  max-width: 850px;
  margin: 85px auto 0;
  padding: 12px 35px;
  border-left: 3px solid var(--color-principal);
  border-right: 3px solid var(--color-principal);
}

.perfil-descripcion p {
  margin: 0 0 22px;
  color: #292020;
  font-family: var(--fuente-principal);
  font-size: clamp(.88rem, .9vw, 1rem);
  line-height: 1.75;
  text-align: justify;
  text-justify: inter-word;
}

.perfil-descripcion p:last-child {
  margin-bottom: 0;
}

/* ========================================
   ANIMACIÓN DE ENTRADA
======================================== */

@keyframes aparecerTarjeta {
  from {
    opacity: 0;
    transform: translateY(45px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ========================================
   TABLET
======================================== */

@media (min-width: 651px) and (max-width: 950px) {

  .seccion-perfil {
    padding: 75px 25px 85px;
  }

  .perfil-escenario {
    width: 100%;
    max-width: 820px;
    height: 640px;
  }

  /* FOTOGRAFÍA */

  .perfil-marco {
    width: clamp(300px, 44vw, 360px);
    height: 580px;
    padding: 9px;
    border-radius: 190px 190px 0 0;
  }

  .perfil-fotografia {
    border-radius: 180px 180px 0 0;
  }

  /* TARJETAS */

  .perfil-tarjeta {
    width: clamp(145px, 22vw, 175px);
    min-height: 250px;
    padding: 19px 10px 17px;
    border-radius: 15px;
  }

  .tarjeta-numero {
    font-size: .59rem;
    letter-spacing: .11em;
  }

  .perfil-tarjeta svg {
    width: 43px;
    height: 43px;
    margin: 14px 0 10px;
  }

  .perfil-tarjeta h3 {
    font-size: .88rem;
    line-height: 1.35;
    margin-bottom: 10px;
  }

  .perfil-tarjeta p {
    font-size: .73rem;
    line-height: 1.65;
  }

  .tarjeta-linea {
    width: 55px;
  }

  /* POSICIONES */

  .tarjeta-formacion,
  .tarjeta-experiencia {
    top: 65px;
  }

  .tarjeta-especializacion,
  .tarjeta-enfoque {
    top: 350px;
  }

  .tarjeta-formacion,
  .tarjeta-especializacion {
    left: 0;
  }

  .tarjeta-experiencia,
  .tarjeta-enfoque {
    right: 0;
  }

  /* IDENTIFICACIÓN */

  .perfil-sello {
    bottom: -12px;
  }

  /* DESCRIPCIÓN */

  .perfil-descripcion {
    margin-top: 75px;
  }
}

/* ========================================
   MÓVIL
======================================== */

@media (max-width: 650px) {

  .seccion-perfil {
    padding: 65px 20px 75px;
  }

  .perfil-encabezado {
    margin-bottom: 28px;
  }

  .perfil-etiqueta {
    gap: 10px;
    font-size: .65rem;
    letter-spacing: .15em;
  }

  .perfil-etiqueta span {
    width: 30px;
  }

  .perfil-encabezado h2 {
    font-size: 2.5rem;
    letter-spacing: -.035em;
  }

  .perfil-encabezado p {
    font-size: .88rem;
  }

  .perfil-escenario {
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
  }

  .sello-cedula {
    font-size: .65rem;
    letter-spacing: .08em;
  }

  /* FOTOGRAFÍA */

  .perfil-marco {
    position: relative;
    top: auto;
    left: auto;
    width: min(100%, 260px);
    height: 390px;
    margin-bottom: 0;
    transform: none;
    border-radius: 135px 135px 0 0;
  }

  .perfil-fotografia {
    border-radius: 125px 125px 0 0;
  }

  .perfil-fotografia img {
    object-position: center 35%;
  }

  /* IDENTIFICACIÓN */

  .perfil-sello {
    position: relative;
    order: 1;
    bottom: auto;
    left: auto;
    transform: none;
    width: fit-content;
    min-width: 0;
    max-width: 100%;
    margin: -5px 0 12px;
    padding: 9px 17px 10px;
    border-radius: 35px;
  }

  .sello-nombre {
    font-size: 1.55rem;
  }

  .sello-profesion {
    gap: 6px;
    font-size: .6rem;
    letter-spacing: .12em;
  }

  .sello-profesion i {
    width: 14px;
  }

  /* TARJETAS */

  .perfil-tarjeta {
    position: relative;
    top: auto;
    right: auto;
    left: auto;
    width: 100%;
    max-width: 380px;
    min-height: 235px;
    padding: 23px 20px;
  }

  .tarjeta-formacion {
    order: 2;
  }

  .tarjeta-experiencia {
    order: 3;
  }

  .tarjeta-especializacion {
    order: 4;
  }

  .tarjeta-enfoque {
    order: 5;
  }

  .perfil-tarjeta svg {
    margin: 14px 0 10px;
  }

  .perfil-tarjeta h3 {
    font-size: 1rem;
  }

  .perfil-tarjeta p {
    font-size: .82rem;
  }

  .tarjeta-linea {
    margin-top: 18px;
  }

  /* DESCRIPCIÓN */

  .perfil-descripcion {
    margin-top: 40px;
    padding: 10px 18px;
  }

  .perfil-descripcion p {
  font-size: .82rem;
  line-height: 1.6;
  margin-bottom: 12px;
}
}

.sello-cedula {
  margin-top: 3px;
  color: #fff8f0;
  font-family: var(--fuente-principal);
  font-size: .65rem;
  font-weight: 500;
  letter-spacing: .08em;
  line-height: 1.2;
  white-space: nowrap;
}

/* ========================================
   MOVIMIENTO REDUCIDO
======================================== */

@media (prefers-reduced-motion: reduce) {

  .perfil-tarjeta {
    opacity: 1;
    transform: none;
  }

  .perfil-tarjeta.tarjetas-animadas {
    animation: none !important;
  }

  .perfil-escenario *,
  .perfil-escenario *::before,
  .perfil-escenario *::after {
    transition: none !important;
  }
}
/* ========================================
   ESCRITORIO AMPLIO
   PANTALLAS DE 1500 PX EN ADELANTE
======================================== */

@media (min-width: 1800px) {

  .seccion-perfil {
    padding: 100px 5% 110px;
  }

  .perfil-contenido {
    max-width: 1800px;
  }

  /* ENCABEZADO */

  .perfil-encabezado {
    max-width: 1000px;
    margin-bottom: 35px;
  }

  .perfil-encabezado h2 {
    font-size: clamp(3.6rem, 3.5vw, 4.5rem);
  }

  .perfil-encabezado p {
    max-width: 800px;
    font-size: 1rem;
  }

  .perfil-etiqueta {
    font-size: .85rem;
  }

  /* COMPOSICIÓN CENTRAL */

  .perfil-escenario {
    max-width: 1400px;
    height: 780px;
  }

  /* FOTOGRAFÍA */

  .perfil-marco {
    width: 540px;
    height: 730px;
    padding: 12px;
    border-radius: 275px 275px 0 0;
  }

  .perfil-fotografia {
    border-radius: 265px 265px 0 0;
  }

  /* TARJETAS */

  .perfil-tarjeta {
    width: 280px;
    min-height: 300px;
    padding: 30px 24px 25px;
  }

  .tarjeta-numero {
    font-size: .72rem;
  }

  .perfil-tarjeta svg {
    width: 55px;
    height: 55px;
    margin: 20px 0 15px;
  }

  .perfil-tarjeta h3 {
    font-size: 1.12rem;
  }

  .perfil-tarjeta p {
    font-size: .92rem;
    line-height: 1.8;
  }

  /* POSICIONES */

  .tarjeta-formacion,
  .tarjeta-experiencia {
    top: 85px;
  }

  .tarjeta-especializacion,
  .tarjeta-enfoque {
    top: 430px;
  }

  /* IDENTIFICACIÓN */

  .perfil-sello {
    bottom: -12px;
    padding: 13px 30px 15px;
  }

  .sello-nombre {
    font-size: 2rem;
  }

  .sello-profesion {
    font-size: .72rem;
  }

  /* DESCRIPCIÓN */

  .perfil-descripcion {
    max-width: 1000px;
    margin-top: 100px;
    padding: 15px 45px;
  }

  .perfil-descripcion p {
  font-size: 1rem;
  line-height: 1.75;
}
}
/* ========================================
   MÓVILES EN HORIZONTAL
======================================== */

@media (max-width: 950px)
  and (orientation: landscape)
  and (max-height: 500px) {

  .seccion-perfil {
    padding: 35px 4% 45px;
  }

  .perfil-encabezado {
    margin-bottom: 15px;
  }

  .perfil-encabezado h2 {
    font-size: 2rem;
  }

  .perfil-encabezado p {
    font-size: .75rem;
    line-height: 1.4;
  }

  .perfil-escenario {
    height: 500px;
  }

  .perfil-marco {
    width: 230px;
    height: 360px;
  }

  .perfil-tarjeta {
    width: 155px;
    min-height: 190px;
    padding: 12px 9px;
  }

  .perfil-tarjeta svg {
    width: 30px;
    height: 30px;
    margin: 8px 0;
  }

  .perfil-tarjeta h3 {
    font-size: .75rem;
    margin-bottom: 6px;
  }

  .perfil-tarjeta p {
    font-size: .65rem;
    line-height: 1.4;
  }

  .tarjeta-formacion,
  .tarjeta-experiencia {
    top: 35px;
  }

  .tarjeta-especializacion,
  .tarjeta-enfoque {
    top: 260px;
  }

  .perfil-sello {
    bottom: -10px;
    padding: 7px 15px;
  }

  .sello-nombre {
    font-size: 1.2rem;
  }

  .sello-profesion {
    font-size: .5rem;
  }

  .perfil-descripcion {
    margin-top: 35px;
    padding: 8px 18px;
  }

  .perfil-descripcion p {
    font-size: .82rem;
    line-height: 1.5;
  }
}
/* ========================================
   TABLET VERTICAL 1080 × 1920
   CORREGIR ALTURA DE PERFIL
======================================== */

@media (min-width: 1001px) and (max-width: 1100px)
  and (orientation: portrait) {

  .seccion-perfil {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
/* ========================================
   ESCRITORIO COMPACTO
   PANTALLAS COMO 1138 × 712
======================================== */

@media (min-width: 1101px) and (max-width: 1499px)
  and (max-height: 800px) {

  .perfil-contenido {
    max-width: 1100px;
  }

  .perfil-escenario {
    max-width: 1000px;
    height: 600px;
  }

  /* FOTOGRAFÍA */

  .perfil-marco {
    width: 340px;
    height: 560px;
    padding: 9px;
    border-radius: 175px 175px 0 0;
  }

  .perfil-fotografia {
    border-radius: 165px 165px 0 0;
  }

  /* TARJETAS */

  .perfil-tarjeta {
    width: 195px;
    min-height: 245px;
    padding: 19px 14px 18px;
  }

  .tarjeta-numero {
    font-size: .58rem;
  }

  .perfil-tarjeta svg {
    width: 40px;
    height: 40px;
    margin: 12px 0 9px;
  }

  .perfil-tarjeta h3 {
    font-size: .88rem;
    margin-bottom: 9px;
  }

  .perfil-tarjeta p {
    font-size: .74rem;
    line-height: 1.6;
  }

  /* POSICIONES */

  .tarjeta-formacion,
  .tarjeta-experiencia {
    top: 55px;
  }

  .tarjeta-especializacion,
  .tarjeta-enfoque {
    top: 335px;
  }

  .tarjeta-formacion,
  .tarjeta-especializacion {
    left: 15px;
  }

  .tarjeta-experiencia,
  .tarjeta-enfoque {
    right: 15px;
  }

  /* IDENTIFICACIÓN */

  .perfil-sello {
    bottom: -10px;
    padding: 9px 22px 11px;
  }

  .sello-nombre {
    font-size: 1.55rem;
  }

  .sello-profesion {
    font-size: .58rem;
  }

  /* DESCRIPCIÓN */

  .perfil-descripcion {
    max-width: 800px;
    margin-top: 75px;
  }
}/* ========================================
   PANTALLAS COMPACTAS EN HORIZONTAL
======================================== */

@media (orientation: landscape)
  and (max-height: 600px)
  and (max-width: 1100px) {

  .seccion-perfil {
    padding: 35px 4% 45px;
  }

  .perfil-encabezado {
    margin-bottom: 15px;
  }

  .perfil-etiqueta {
    font-size: clamp(10px, 1.1vw, 12px);
  }

  .perfil-encabezado h2 {
    font-size: clamp(25px, 3.2vw, 30px);
    line-height: 1.15;
  }

  .perfil-encabezado p {
    font-size: clamp(12px, 1.5vw, 14px);
    line-height: 1.5;
  }

  .perfil-escenario {
    height: 500px;
  }

  .perfil-marco {
    width: 230px;
    height: 360px;
  }

  .perfil-tarjeta {
    width: 155px;
    min-height: 190px;
    padding: 12px 9px;
  }

  .tarjeta-numero {
    font-size: 9px;
  }

  .perfil-tarjeta svg {
    width: 30px;
    height: 30px;
    margin: 8px 0;
  }

  .perfil-tarjeta h3 {
    font-size: clamp(11px, 1.3vw, 13px);
    line-height: 1.35;
    margin-bottom: 6px;
  }

  .perfil-tarjeta p {
    font-size: clamp(10px, 1.15vw, 12px);
    line-height: 1.45;
  }

  .tarjeta-formacion,
  .tarjeta-experiencia {
    top: 35px;
  }

  .tarjeta-especializacion,
  .tarjeta-enfoque {
    top: 260px;
  }

  .perfil-sello {
    bottom: -10px;
    padding: 7px 15px;
  }

  .sello-nombre {
    font-size: 20px;
  }

  .sello-profesion {
    font-size: 9px;
  }

  .perfil-descripcion {
    margin-top: 35px;
    padding: 8px 18px;
  }

  .perfil-descripcion p {
    font-size: clamp(11px, 1.25vw, 13px);
    line-height: 1.55;
  }
}
/* ========================================
   MÓVIL HORIZONTAL 640 × 360
======================================== */

@media (orientation: landscape)
  and (min-width: 550px)
  and (max-width: 700px)
  and (max-height: 450px) {

  .seccion-perfil {
    padding: 25px 18px 35px;
  }

  .perfil-contenido {
    max-width: 100%;
  }

  .perfil-encabezado {
    margin-bottom: 15px;
  }

  .perfil-etiqueta {
    font-size: 10px;
    gap: 8px;
  }

  .perfil-etiqueta span {
    width: 25px;
  }

  .perfil-encabezado h2 {
    font-size: 25px;
    line-height: 1.15;
    margin: 7px 0 3px;
  }

  .perfil-encabezado p {
    font-size: 11px;
    line-height: 1.4;
    margin-top: 5px;
  }

  /* ESCENARIO */

  .perfil-escenario {
    position: relative;
    width: 100%;
    height: 410px;
    max-width: 600px;
    margin: 0 auto;
    display: block;
  }

  /* FOTOGRAFÍA */

  .perfil-marco {
    position: absolute;
    top: 15px;
    left: 50%;
    width: 180px;
    height: 285px;
    padding: 6px;
    transform: translateX(-50%);
    border-radius: 95px 95px 0 0;
  }

  .perfil-fotografia {
    border-radius: 90px 90px 0 0;
  }

  /* TARJETAS */

  .perfil-tarjeta {
    position: absolute;
    width: 145px;
    min-height: 145px;
    padding: 10px 8px;
    border-radius: 11px;
  }

  .tarjeta-numero {
    font-size: 8px;
    letter-spacing: .08em;
  }

  .perfil-tarjeta svg {
    width: 27px;
    height: 27px;
    margin: 7px 0;
  }

  .perfil-tarjeta h3 {
    font-size: 11px;
    line-height: 1.3;
    margin-bottom: 5px;
  }

  .perfil-tarjeta p {
    font-size: 9px;
    line-height: 1.4;
  }

  .tarjeta-linea {
    width: 40px;
  }

  /* POSICIÓN DE LAS CUATRO TARJETAS */

  .tarjeta-formacion {
    top: 15px;
    left: 0;
  }

  .tarjeta-experiencia {
    top: 15px;
    right: 0;
  }

  .tarjeta-especializacion {
    top: 185px;
    left: 0;
  }

  .tarjeta-enfoque {
    top: 185px;
    right: 0;
  }

  /* SELLO DEBAJO DE LA FOTOGRAFÍA */

  .perfil-sello {
    position: absolute;
    top: 320px;
    bottom: auto;
    left: 50%;
    transform: translateX(-50%);
    z-index: 4;
    margin: 0;
    padding: 6px 12px 7px;
  }

  .sello-nombre {
    font-size: 17px;
  }

  .sello-profesion {
    font-size: 8px;
    gap: 5px;
  }

  .sello-profesion i {
    width: 12px;
  }

  /* DESCRIPCIÓN */

  .perfil-descripcion {
    max-width: 540px;
    margin-top: 30px;
    padding: 8px 14px;
  }

  .perfil-descripcion p {
    font-size: 10px;
    line-height: 1.5;
    margin-bottom: 12px;
  }
}
/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  .seccion-perfil {
    padding: 105px 5% 115px;
  }

  .perfil-contenido {
    max-width: 1950px;
  }

  .perfil-encabezado {
    max-width: 1150px;
    margin-bottom: 40px;
  }

  .perfil-etiqueta {
    font-size: .9rem;
    gap: 20px;
  }

  .perfil-etiqueta span {
    width: 65px;
  }

  .perfil-encabezado h2 {
    font-size: 5rem;
  }

  .perfil-encabezado p {
    max-width: 900px;
    font-size: 1.1rem;
  }

  /* ESCENARIO */

  .perfil-escenario {
    max-width: 1850px;
    height: 790px;
  }

  /* FOTOGRAFÍA */

  .perfil-marco {
    width: 590px;
    height: 740px;
    padding: 13px;
    border-radius: 300px 300px 0 0;
  }

  .perfil-fotografia {
    border-radius: 285px 285px 0 0;
  }

  /* FICHAS */

  .perfil-tarjeta {
    width: 285px;
    min-height: 320px;
    padding: 32px 25px 27px;
    border-radius: 20px;
  }

  .tarjeta-numero {
    font-size: .75rem;
  }

  .perfil-tarjeta svg {
    width: 58px;
    height: 58px;
    margin: 22px 0 17px;
  }

  .perfil-tarjeta h3 {
    font-size: 1.18rem;
    line-height: 1.4;
  }

  .perfil-tarjeta p {
    font-size: .98rem;
    line-height: 1.7;
  }

  /* SEPARACIÓN HORIZONTAL */

  .tarjeta-formacion,
  .tarjeta-especializacion {
    left: 70px;
  }

  .tarjeta-experiencia,
  .tarjeta-enfoque {
    right: 70px;
  }

  /* POSICIÓN VERTICAL */

  .tarjeta-formacion,
  .tarjeta-experiencia {
    top: 55px;
  }

  .tarjeta-especializacion,
  .tarjeta-enfoque {
    top: 455px;
  }

  .perfil-sello {
    bottom: -12px;
    padding: 15px 36px 17px;
  }

  .sello-nombre {
    font-size: 2.2rem;
  }

  .sello-profesion {
    font-size: .8rem;
  }

  /* DESCRIPCIÓN */

  .perfil-descripcion {
    max-width: 1150px;
    margin-top: 95px;
    padding: 18px 50px;
  }

  .perfil-descripcion p {
    font-size: 1.1rem;
    line-height: 1.8;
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

  .seccion-perfil {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}

</style>
```