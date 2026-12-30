```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import galeria01 from '../assets/images/galeria01.png'
import galeria02 from '../assets/images/galeria02.png'
import galeria03 from '../assets/images/galeria03.jpeg'
import galeria04 from '../assets/images/galeria04.png'
import galeria05 from '../assets/images/galeria05.png'
import galeria06 from '../assets/images/galeria06.png'
import Colaboracion from './Colaboraciones.vue'

/* ========================================
   FOTOGRAFÍAS
======================================== */

const fotografias = [
  galeria01,
  galeria02,
  galeria03,
  galeria04,
  galeria05,
  galeria06
  
]

/* ========================================
   ACTIVIDADES INDEPENDIENTES
======================================== */

const actividades = [
  'CONFERENCIAS',
  'REUNIONES',
  'NETWORKING',
  'CAPACITACIÓN',
  'COLABORACIÓN',
  'EVENTOS'
]

const fotografiaActual = ref(0)

let intervalo = null

// NAVEGACIÓN

const cambiarFotografia = (indice) => {
  fotografiaActual.value =
    (indice + fotografias.length) % fotografias.length
}

const siguiente = () => {
  cambiarFotografia(fotografiaActual.value + 1)
}

const anterior = () => {
  cambiarFotografia(fotografiaActual.value - 1)
}

const seleccionar = (indice) => {
  cambiarFotografia(indice)
  reiniciarAutoplay()
}

// AUTOPLAY

const iniciarAutoplay = () => {
  if (intervalo || fotografias.length <= 1) return

  intervalo = setInterval(siguiente, 5000)
}

const detenerAutoplay = () => {
  if (intervalo !== null) {
    clearInterval(intervalo)
    intervalo = null
  }
}

const reiniciarAutoplay = () => {
  detenerAutoplay()
  iniciarAutoplay()
}

// CICLO DE VIDA

onMounted(() => {
  iniciarAutoplay()

  gsap.from('.galeria-encabezado', {
    opacity: 0,
    y: 25,
    duration: 0.8,
    ease: 'power2.out'
  })

  gsap.from('.galeria-contenido', {
    opacity: 0,
    y: 30,
    duration: 0.9,
    delay: 0.2,
    ease: 'power2.out'
  })
})

onUnmounted(() => {
  detenerAutoplay()
})
</script>

<template>
  <section id="galeria" class="galeria-seccion">

    <div class="galeria-contenedor">

      <!-- ENCABEZADO -->

      <header class="galeria-encabezado">

        <span class="galeria-etiqueta">
          EXPERIENCIAS QUE SUMAN
        </span>

        <h2>
          Galería
          <span>MI CONTA BRENDA</span>
        </h2>

      </header>

      <!-- CONTENIDO PRINCIPAL -->

      <div class="galeria-contenido">

        <!-- CARRUSEL -->

        <div
          class="galeria-visor"
          @mouseenter="detenerAutoplay"
          @mouseleave="iniciarAutoplay"
        >

          <div class="galeria-fotografia">

            <Transition name="cambio-foto" mode="out-in">

              <img
                :key="fotografiaActual"
                :src="fotografias[fotografiaActual]"
                :alt="`Fotografía ${fotografiaActual + 1} de Mi Conta Brenda`"
                class="fotografia-principal"
              />

            </Transition>

            <!-- LOGOTIPO SIN CUADRO BLANCO -->

            <div class="fotografia-marca">

              <img
                src="/logo-sitio2.png"
                alt="Mi Conta Brenda"
                class="fotografia-logo"
              />

            </div>

            <!-- NAVEGACIÓN -->

            <button
              class="galeria-flecha galeria-anterior"
              aria-label="Fotografía anterior"
              @click="anterior"
            >
              &#10094;
            </button>

            <button
              class="galeria-flecha galeria-siguiente"
              aria-label="Fotografía siguiente"
              @click="siguiente"
            >
              &#10095;
            </button>

            <!-- CONTADOR -->

            <div class="fotografia-contador">
              <span>{{ String(fotografiaActual + 1).padStart(2, '0') }}</span>
              <i></i>
              <span>{{ String(fotografias.length).padStart(2, '0') }}</span>
            </div>

          </div>

          <!-- INDICADORES -->

          <div class="galeria-controles">

            <span class="galeria-control-etiqueta">
              EXPLORA NUESTRA GALERÍA
            </span>

            <div class="galeria-indicadores">

              <button
                v-for="(foto, indice) in fotografias"
                :key="indice"
                :class="{ activo: fotografiaActual === indice }"
                :aria-label="`Ver fotografía ${indice + 1}`"
                :aria-current="fotografiaActual === indice ? 'true' : undefined"
                @click="seleccionar(indice)"
              />

            </div>

          </div>

          <!-- MINIATURAS -->

          <div class="galeria-miniaturas">

            <button
              v-for="(foto, indice) in fotografias"
              :key="indice"
              class="miniatura"
              :class="{ seleccionada: fotografiaActual === indice }"
              :aria-label="`Seleccionar fotografía ${indice + 1}`"
              @click="seleccionar(indice)"
            >

              <img
                :src="foto"
                :alt="`Miniatura ${indice + 1}`"
                loading="lazy"
              />

            </button>

          </div>

        </div>

        <!-- PANEL DE ACTIVIDADES -->

        <aside class="galeria-panel">

          <div class="panel-superior">

            <span class="panel-etiqueta">
              ESPACIOS DE ENCUENTRO
            </span>

            <span class="panel-acento"></span>

          </div>

          <div class="galeria-lista">

            <div
              v-for="(actividad, indice) in actividades"
              :key="actividad"
              class="galeria-actividad"
            >

              <span class="actividad-numero">
                {{ String(indice + 1).padStart(2, '0') }}
              </span>

              <span class="actividad-titulo">
                {{ actividad }}
              </span>

              <span class="actividad-flecha">
                ↗
              </span>

            </div>

          </div>

          <!-- PIE DEL PANEL -->

          <div class="panel-decoracion">

            <span class="decoracion-linea"></span>

            <span class="decoracion-texto">
              EXPERIENCIAS QUE SUMAN
            </span>

          </div>

        </aside>

      </div>

      <!-- FRASE DE CIERRE -->

      <div class="galeria-cierre">

        <span class="cierre-linea"></span>

        <p>
          Cada paso cuenta.
          <strong>Cada experiencia nos impulsa.</strong>
        </p>

        <span class="cierre-linea"></span>

      </div>

    </div>

    <!-- COLABORACIONES -->

    <Colaboracion />

  </section>
</template>

<style scoped>

/* ========================================
   SECCIÓN GENERAL
======================================== */

.galeria-seccion {
  position: relative;
  width: 100%;
  padding: 105px 6%;
  overflow: hidden;
  background: #FAF7F7;
  color: #252525;
}

.galeria-contenedor {
  width: 100%;
  max-width: 1250px;
  margin: 0 auto;
}

/* ========================================
   ENCABEZADO
======================================== */

.galeria-encabezado {
  max-width: 750px;
  margin: 0 auto 60px;
  text-align: center;
}

.galeria-etiqueta {
  display: inline-block;
  margin-bottom: 18px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
}

.galeria-encabezado h2 {
  margin: 0;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.galeria-encabezado h2 span {
  display: block;
  margin-top: 12px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
  line-height: 1.5;
}

/* ========================================
   DISTRIBUCIÓN PRINCIPAL
======================================== */

.galeria-contenido {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(270px, 0.75fr);
  gap: 28px;
  align-items: stretch;
}

.galeria-visor {
  min-width: 0;
}

/* ========================================
   FOTOGRAFÍA PRINCIPAL
======================================== */

.galeria-fotografia {
  position: relative;
  width: 100%;
  height: 465px;
  overflow: hidden;
  background: #E8DADA;
  border: 1px solid #E8DADA;
}

.fotografia-principal {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* ========================================
   LOGOTIPO TRANSPARENTE
======================================== */

.fotografia-marca {
  position: absolute;
  right: 22px;
  bottom: 22px;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;

  /* Sin placa blanca */
  padding: 0;
  background: transparent;
  border: none;
  box-shadow: none;
}

.fotografia-logo {
  display: block;
  width: 115px;
  max-height: 58px;
  object-fit: contain;
  filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.35));
}

/* ========================================
   CONTADOR
======================================== */

.fotografia-contador {
  position: absolute;
  left: 22px;
  bottom: 24px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 12px;
  background: rgba(30, 25, 25, 0.55);
  color: #FFFFFF;
  font-family: var(--fuente-principal);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  backdrop-filter: blur(5px);
}

.fotografia-contador i {
  width: 17px;
  height: 1px;
  background: rgba(255, 255, 255, 0.75);
}

/* ========================================
   TRANSICIÓN
======================================== */

.cambio-foto-enter-active,
.cambio-foto-leave-active {
  transition:
    opacity 0.45s ease,
    transform 0.45s ease;
}

.cambio-foto-enter-from {
  opacity: 0;
  transform: scale(1.025);
}

.cambio-foto-leave-to {
  opacity: 0;
  transform: scale(0.985);
}

/* ========================================
   FLECHAS
======================================== */

.galeria-flecha {
  position: absolute;
  top: 50%;
  z-index: 4;
  display: grid;
  width: 43px;
  height: 43px;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  background: rgba(191, 0, 0, 0.88);
  color: #FFFFFF;
  font-size: 0.85rem;
  cursor: pointer;
  transform: translateY(-50%);
  transition:
    background 0.25s ease,
    transform 0.25s ease;
}

.galeria-flecha:hover {
  background: #990000;
  transform: translateY(-50%) scale(1.08);
}

.galeria-anterior {
  left: 18px;
}

.galeria-siguiente {
  right: 18px;
}

/* ========================================
   INDICADORES
======================================== */

.galeria-controles {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 17px 2px;
  border-bottom: 1px solid #E8DADA;
}

.galeria-control-etiqueta {
  color: #777777;
  font-family: var(--fuente-principal);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.galeria-indicadores {
  display: flex;
  align-items: center;
  gap: 8px;
}

.galeria-indicadores button {
  width: 7px;
  height: 7px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #CCBDBD;
  cursor: pointer;
  transition: all 0.3s ease;
}

.galeria-indicadores button.activo {
  width: 23px;
  border-radius: 8px;
  background: var(--color-principal);
}

/* ========================================
   MINIATURAS
======================================== */

.galeria-miniaturas {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 9px;
  margin-top: 15px;
}

.miniatura {
  position: relative;
  height: 65px;
  padding: 0;
  overflow: hidden;
  border: 2px solid transparent;
  background: #E8DADA;
  cursor: pointer;
  opacity: 0.68;
  transition:
    opacity 0.25s ease,
    border-color 0.25s ease;
}

.miniatura img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.miniatura:hover {
  opacity: 1;
}

.miniatura.seleccionada {
  border-color: var(--color-principal);
  opacity: 1;
}

/* ========================================
   PANEL LATERAL
======================================== */

.galeria-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 465px;
  padding: 29px 27px 25px;
  overflow: hidden;
  border: 1px solid #E8DADA;
  background: #FFFFFF;
  box-shadow: 0 8px 22px rgba(54, 30, 28, 0.045);
}

.panel-superior {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 19px;
  border-bottom: 1px solid #E8DADA;
}

.panel-etiqueta {
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.panel-acento {
  width: 27px;
  height: 2px;
  background: var(--color-principal);
}

/* ========================================
   LISTA DE ACTIVIDADES
======================================== */

.galeria-lista {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  padding: 10px 0;
}

.galeria-actividad {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) 20px;
  align-items: center;
  gap: 10px;
  min-height: 56px;
  border-bottom: 1px solid #F0E9E9;
  transition:
    padding 0.25s ease,
    background 0.25s ease;
}

.galeria-actividad:last-child {
  border-bottom: none;
}

.galeria-actividad:hover {
  padding-left: 5px;
  background: #FCF9F9;
}

.actividad-numero {
  display: grid;
  width: 29px;
  height: 29px;
  place-items: center;
  border: 1px solid #E8DADA;
  border-radius: 50%;
  color: #999999;
  font-family: var(--fuente-principal);
  font-size: 0.62rem;
  font-weight: 600;
  transition:
    color 0.25s ease,
    border-color 0.25s ease,
    background 0.25s ease;
}

.galeria-actividad:hover .actividad-numero {
  border-color: var(--color-principal);
  background: var(--color-principal);
  color: #FFFFFF;
}

.actividad-titulo {
  color: #555555;
  font-family: var(--fuente-principal);
  font-size: 0.71rem;
  font-weight: 600;
  letter-spacing: 0.085em;
  transition: color 0.25s ease;
}

.galeria-actividad:hover .actividad-titulo {
  color: var(--color-principal);
}

.actividad-flecha {
  color: #BF0000;
  font-size: 0.95rem;
  text-align: right;
  opacity: 0.65;
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.galeria-actividad:hover .actividad-flecha {
  opacity: 1;
  transform: translate(2px, -2px);
}

/* ========================================
   PIE DEL PANEL
======================================== */

.panel-decoracion {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 19px;
  border-top: 1px solid #E8DADA;
}

.decoracion-linea {
  width: 32px;
  height: 1px;
  flex-shrink: 0;
  background: var(--color-principal);
}

.decoracion-texto {
  color: #888888;
  font-family: var(--fuente-principal);
  font-size: 0.59rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

/* ========================================
   FRASE DE CIERRE
======================================== */

.galeria-cierre {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  margin: 70px auto 0;
}

.galeria-cierre p {
  margin: 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-marca);
  text-align: center;
  line-height: 1.4;
  font-size: clamp(1.5rem, 2vw, 2rem);
}

.galeria-cierre strong {
  color: var(--color-principal);
  font-weight: 600;
}

.cierre-linea {
  width: 55px;
  height: 1px;
  flex-shrink: 0;
  background: var(--color-principal);
}

/* ========================================
   TABLET
======================================== */

@media (max-width: 950px) {

  .galeria-contenido {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .galeria-panel {
    min-height: 420px;
    padding: 25px 30px;
  }

  .galeria-actividad {
    min-height: 52px;
  }

}

/* ========================================
   MÓVIL
======================================== */

@media (max-width: 600px) {

  .galeria-seccion {
    padding: 75px 5%;
  }

  .galeria-encabezado {
    margin-bottom: 40px;
  }

  .galeria-etiqueta {
    font-size: 0.68rem;
    letter-spacing: 0.14em;
  }

  .galeria-encabezado h2 {
    font-size: 2.5rem;
  }

  .galeria-encabezado h2 span {
    font-size: 0.68rem;
    letter-spacing: 0.14em;
  }

  .galeria-fotografia {
    height: 350px;
  }

  .fotografia-marca {
    right: 12px;
    bottom: 12px;
  }

  .fotografia-logo {
    width: 90px;
    max-height: 46px;
  }

  .fotografia-contador {
    left: 12px;
    bottom: 13px;
    font-size: 0.62rem;
  }

  .galeria-flecha {
    width: 37px;
    height: 37px;
    font-size: 0.75rem;
  }

  .galeria-control-etiqueta {
    font-size: 0.56rem;
    letter-spacing: 0.09em;
  }

  .galeria-miniaturas {
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }

  .miniatura {
    height: 65px;
  }

  .galeria-panel {
    min-height: 415px;
    padding: 23px 22px;
  }

  .galeria-actividad {
    min-height: 52px;
    grid-template-columns: 34px minmax(0, 1fr) 18px;
  }

  .actividad-titulo {
    font-size: 0.68rem;
  }

  .galeria-cierre {
    gap: 12px;
    margin-top: 48px;
  }

  .galeria-cierre p {
    font-size: 1.2rem;
  }

  .cierre-linea {
    width: 20px;
  }

}

/* ========================================
   MOVIMIENTO REDUCIDO
======================================== */

@media (prefers-reduced-motion: reduce) {

  .cambio-foto-enter-active,
  .cambio-foto-leave-active,
  .galeria-flecha,
  .miniatura,
  .galeria-indicadores button,
  .galeria-actividad,
  .actividad-numero,
  .actividad-titulo,
  .actividad-flecha {
    transition: none;
  }

}
/* ========================================
   PANTALLAS GRANDES
   TABLET GRANDE Y ESCRITORIO
   1001px EN ADELANTE
======================================== */

@media (min-width: 1800px) {

  /* ========================================
     SECCIÓN Y CONTENEDOR
  ======================================== */

  .galeria-seccion {
    padding: clamp(100px, 6vw, 145px) 5%;
  }

  .galeria-contenedor {
    width: 100%;
    max-width: 1700px;
    margin: 0 auto;
  }

  /* ========================================
     ENCABEZADO
  ======================================== */

  .galeria-encabezado {
    width: 100%;
    max-width: 1800px;
    margin: 0 auto clamp(65px, 5vw, 95px);
  }

  .galeria-etiqueta {
    font-size: clamp(.76rem, .85vw, .9rem);
  }

  .galeria-encabezado h2 {
    font-size: clamp(3.4rem, 4.5vw, 5rem);
  }

  .galeria-encabezado h2 span {
    margin-top: 16px;
    font-size: clamp(.8rem, .9vw, .95rem);
  }

  /* ========================================
     DISTRIBUCIÓN PRINCIPAL
  ======================================== */

  .galeria-contenido {
    width: 100%;
    grid-template-columns:
      minmax(0, 1.8fr)
      minmax(340px, .85fr);
    gap: clamp(35px, 3.5vw, 65px);
    align-items: stretch;
  }

  .galeria-visor {
    width: 100%;
    min-width: 0;
  }

  /* ========================================
     FOTOGRAFÍA PRINCIPAL
  ======================================== */

  .galeria-fotografia {
    width: 100%;
    height: clamp(500px, 34vw, 650px);
  }

  .fotografia-principal {
    width: 100%;
    height: 100%;
  }

  .fotografia-marca {
    right: clamp(22px, 2vw, 35px);
    bottom: clamp(22px, 2vw, 35px);
  }

  .fotografia-logo {
    width: clamp(115px, 9vw, 155px);
    max-height: 75px;
  }

  .fotografia-contador {
    left: clamp(22px, 2vw, 35px);
    bottom: clamp(22px, 2vw, 35px);
    font-size: clamp(.7rem, .8vw, .82rem);
    padding: 10px 15px;
  }

  /* ========================================
     FLECHAS
  ======================================== */

  .galeria-flecha {
    width: clamp(45px, 3.2vw, 58px);
    height: clamp(45px, 3.2vw, 58px);
    font-size: clamp(.85rem, .9vw, 1rem);
  }

  .galeria-anterior {
    left: clamp(20px, 2vw, 32px);
  }

  .galeria-siguiente {
    right: clamp(20px, 2vw, 32px);
  }

  /* ========================================
     INDICADORES
  ======================================== */

  .galeria-controles {
    padding: 21px 4px;
  }

  .galeria-control-etiqueta {
    font-size: clamp(.65rem, .75vw, .78rem);
  }

  .galeria-indicadores {
    gap: 10px;
  }

  .galeria-indicadores button {
    width: 8px;
    height: 8px;
  }

  .galeria-indicadores button.activo {
    width: 27px;
  }

  /* ========================================
     MINIATURAS
  ======================================== */

  .galeria-miniaturas {
    gap: clamp(10px, 1vw, 16px);
    margin-top: 19px;
  }

  .miniatura {
    height: clamp(75px, 6vw, 105px);
  }

  /* ========================================
     PANEL LATERAL
  ======================================== */

  .galeria-panel {
    min-width: 0;
    min-height: clamp(500px, 34vw, 650px);
    padding: clamp(30px, 3vw, 48px);
  }

  .panel-superior {
    padding-bottom: 25px;
  }

  .panel-etiqueta {
    font-size: clamp(.7rem, .8vw, .85rem);
  }

  .panel-acento {
    width: clamp(30px, 2.5vw, 42px);
  }

  /* ========================================
     ACTIVIDADES
  ======================================== */

  .galeria-lista {
    padding: 15px 0;
  }

  .galeria-actividad {
    grid-template-columns: 42px minmax(0, 1fr) 24px;
    gap: clamp(12px, 1.2vw, 20px);
    min-height: clamp(62px, 5vw, 78px);
  }

  .actividad-numero {
    width: 34px;
    height: 34px;
    font-size: .7rem;
  }

  .actividad-titulo {
    font-size: clamp(.76rem, .85vw, .92rem);
    letter-spacing: .09em;
  }

  .actividad-flecha {
    font-size: 1.1rem;
  }

  /* ========================================
     PIE DEL PANEL
  ======================================== */

  .panel-decoracion {
    gap: 15px;
    padding-top: 24px;
  }

  .decoracion-linea {
    width: clamp(35px, 3vw, 48px);
  }

  .decoracion-texto {
    font-size: clamp(.62rem, .7vw, .75rem);
  }

  /* ========================================
     FRASE DE CIERRE
  ======================================== */

  .galeria-cierre {
    gap: clamp(25px, 3vw, 45px);
    margin-top: clamp(75px, 6vw, 105px);
  }

  .galeria-cierre p {
    font-size: clamp(1.5rem, 2vw, 2rem);
  }

  .cierre-linea {
    width: clamp(55px, 5vw, 85px);
  }

}

/* ========================================
   ESCRITORIO AMPLIO
   1600px EN ADELANTE
======================================== */

@media (min-width: 1600px) {

  .galeria-contenedor {
    max-width: 1750px;
  }

  .galeria-contenido {
    grid-template-columns:
      minmax(0, 1.9fr)
      minmax(390px, .85fr);
    gap: 65px;
  }

  .galeria-fotografia {
    height: 650px;
  }

  .galeria-panel {
    min-height: 650px;
    padding: 48px;
  }

  .galeria-actividad {
    min-height: 78px;
  }

  .miniatura {
    height: 105px;
  }

}
/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  /* SECCIÓN GENERAL */

  .galeria-seccion {
    padding: 145px 6%;
  }

  .galeria-contenedor {
    max-width: 2050px;
  }

  /* ENCABEZADO */

  .galeria-encabezado {
    max-width: 1100px;
    margin-bottom: 100px;
  }

  .galeria-etiqueta {
    margin-bottom: 25px;
    font-size: .95rem;
  }

  .galeria-encabezado h2 {
    font-size: 5rem;
  }

  .galeria-encabezado h2 span {
    margin-top: 20px;
    font-size: .95rem;
  }

  /* DISTRIBUCIÓN PRINCIPAL */

  .galeria-contenido {
    grid-template-columns:
      minmax(0, 1.8fr)
      minmax(420px, .85fr);
    gap: 65px;
  }

  /* FOTOGRAFÍA PRINCIPAL */

  .galeria-fotografia {
    height: 720px;
  }

  .fotografia-marca {
    right: 38px;
    bottom: 38px;
  }

  .fotografia-logo {
    width: 165px;
    max-height: 85px;
  }

  .fotografia-contador {
    left: 38px;
    bottom: 38px;
    gap: 12px;
    padding: 13px 18px;
    font-size: .9rem;
  }

  .fotografia-contador i {
    width: 23px;
  }

  /* FLECHAS */

  .galeria-flecha {
    width: 62px;
    height: 62px;
    font-size: 1.1rem;
  }

  .galeria-anterior {
    left: 30px;
  }

  .galeria-siguiente {
    right: 30px;
  }

  /* INDICADORES */

  .galeria-controles {
    padding: 25px 4px;
  }

  .galeria-control-etiqueta {
    font-size: .85rem;
  }

  .galeria-indicadores {
    gap: 12px;
  }

  .galeria-indicadores button {
    width: 10px;
    height: 10px;
  }

  .galeria-indicadores button.activo {
    width: 32px;
  }

  /* MINIATURAS */

  .galeria-miniaturas {
    gap: 15px;
    margin-top: 22px;
  }

  .miniatura {
    height: 120px;
    border-width: 3px;
  }

  /* PANEL LATERAL */

  .galeria-panel {
    min-height: 720px;
    padding: 48px 42px 40px;
  }

  .panel-superior {
    padding-bottom: 30px;
  }

  .panel-etiqueta {
    font-size: .85rem;
  }

  .panel-acento {
    width: 42px;
    height: 3px;
  }

  /* ACTIVIDADES */

  .galeria-lista {
    padding: 20px 0;
  }

  .galeria-actividad {
    grid-template-columns: 48px minmax(0, 1fr) 26px;
    gap: 18px;
    min-height: 85px;
  }

  .actividad-numero {
    width: 39px;
    height: 39px;
    font-size: .8rem;
  }

  .actividad-titulo {
    font-size: .95rem;
    letter-spacing: .1em;
  }

  .actividad-flecha {
    font-size: 1.25rem;
  }

  /* PIE DEL PANEL */

  .panel-decoracion {
    gap: 18px;
    padding-top: 28px;
  }

  .decoracion-linea {
    width: 50px;
  }

  .decoracion-texto {
    font-size: .78rem;
  }

  /* FRASE DE CIERRE */

  .galeria-cierre {
    gap: 40px;
    margin-top: 105px;
  }

  .galeria-cierre p {
    font-size: 2.2rem;
  }

  .cierre-linea {
    width: 85px;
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

  .galeria-seccion {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
```