
<script setup>
import despacho1 from '../assets/images/despacho1.png'
import despacho2 from '../assets/images/despacho2.png'
import despacho3 from '../assets/images/despacho3.png'
import despacho4 from '../assets/images/despacho4.png'
import despacho5 from '../assets/images/despacho5.png'

const etapas = [
  {
    anio: '2022',
    etiqueta: 'LOS PRIMEROS PASOS',
    titulo: 'El comienzo',
    descripcion:
      'Comienza una nueva etapa profesional con la apertura del despacho y el compromiso de ofrecer servicios contables.',
    imagen: despacho1
  },
  {
    anio: '2023',
    etiqueta: 'APRENDIZAJE Y EXPERIENCIA',
    titulo: 'Construyendo experiencia',
    descripcion:
      'Un año de aprendizaje, nuevos retos y experiencias que contribuyen al fortalecimiento del despacho.',
    imagen: despacho2
  },
  {
    anio: '2024',
    etiqueta: 'NUEVAS OPORTUNIDADES',
    titulo: 'Creciendo juntos',
    descripcion:
      'Nuevas oportunidades y experiencias forman parte del crecimiento y desarrollo de este proyecto.',
    imagen: despacho3
  },
  {
    anio: '2025',
    etiqueta: 'TRABAJO Y CONSTANCIA',
    titulo: 'Consolidando el camino',
    descripcion:
      'El trabajo constante y la confianza de los clientes continúan impulsando esta trayectoria.',
    imagen: despacho4
  },
  {
    anio: '2026',
    etiqueta: 'CINCO AÑOS DE HISTORIA',
    titulo: 'Una historia que continúa',
    descripcion:
      'Cinco años de esfuerzo, aprendizaje y evolución que representan una etapa importante en la historia del despacho.',
    imagen: despacho5
  }
]
</script>

<template>
  <section id="historia" class="seccion-historia">
    <div class="historia-contenedor">

      <!-- ENCABEZADO -->
      <header class="historia-encabezado">
        <div class="encabezado-contenido">
          <span class="historia-etiqueta">SOBRE MI | MI CONTA BRENDA</span>

          <h2>Una historia construida con esfuerzo y dedicación.</h2>

          <p>
            Cinco años de trabajo, aprendizaje y crecimiento. 
            Una trayectoria que comenzó con un proyecto profesional 
            y que, con el tiempo, se convirtió en un despacho
             impulsado por la constancia, la confianza y el compromiso con cada cliente.
          </p>
        </div>

        <div class="encabezado-aniversario">
  <span>2022</span>

  <div class="aniversario-trazos">
    <span class="trazo trazo-1"></span>
    <span class="trazo trazo-2"></span>
    <span class="trazo trazo-3"></span>
    <span class="trazo trazo-4"></span>
    <span class="trazo trazo-5"></span>
  </div>

  <strong>2026</strong>
  <small>5 AÑOS DE HISTORIA</small>
</div>
      </header>

      <!-- HISTORIA -->
      <div class="historia-contenido">

        <div class="galeria-encabezado">
          <div>
            <span class="galeria-etiqueta">NUESTRA TRAYECTORIA</span>
            <h3>Cinco años de evolución</h3>
          </div>

          <p>
            Cada año representa una nueva experiencia
            y un paso más en nuestra historia.
          </p>
        </div>

        <!-- ETAPAS -->
        <div class="historia-etapas">

          <article
            v-for="(etapa, index) in etapas"
            :key="etapa.anio"
            class="etapa"
            :class="[
              `etapa-${index + 1}`,
              { 'etapa-invertida': index % 2 !== 0 }
            ]"
          >

            <!-- FOTOGRAFÍA -->
            <div class="etapa-visual">

              <div class="etapa-fotografia">
                <img
                  :src="etapa.imagen"
                  :alt="`Fotografía del despacho correspondiente a ${etapa.anio}`"
                  class="fotografia-imagen"
                  loading="lazy"
                />
              </div>

              <span class="fotografia-marco"></span>

              <span class="fotografia-numero">
                {{ String(index + 1).padStart(2, '0') }}
              </span>

            </div>

            <!-- INFORMACIÓN -->
            <div class="etapa-informacion">

              <div class="etapa-indicador">
                <span class="indicador-punto"></span>
                <span class="indicador-linea"></span>
              </div>

              <div class="etapa-texto">
                <span class="etapa-anio">{{ etapa.anio }}</span>

                <span class="etapa-etiqueta">
                  {{ etapa.etiqueta }}
                </span>

                <h4>{{ etapa.titulo }}</h4>

                <p>{{ etapa.descripcion }}</p>
              </div>

            </div>

          </article>

        </div>
      </div>

      <!-- CIERRE -->
      <footer class="historia-cierre">
        <span class="cierre-linea"></span>
        <p>Y esta historia continúa...</p>
        <span class="cierre-linea"></span>
      </footer>

    </div>
  </section>
</template>

<style scoped>
/* ========================================
   SECCIÓN GENERAL
======================================== */

.seccion-historia {
  padding: 100px 6%;
  background: #FFFFFF;
  color: #252525;
  overflow: hidden;
}

.historia-contenedor {
  max-width: 1200px;
  margin: 0 auto;
}

/* ========================================
   ENCABEZADO VINO
======================================== */

.historia-encabezado {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 50px;
  min-height: 290px;
  padding: 55px 65px;
  margin-bottom: 85px;
  overflow: hidden;
  border-radius: 3px;
  background: linear-gradient(115deg, #BF0000, #8F001B);
  color: #FFFFFF;
}

.historia-encabezado::before,
.historia-encabezado::after {
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;
  content: '';
  pointer-events: none;
}

.historia-encabezado::before {
  top: -130px;
  right: -90px;
  width: 430px;
  height: 430px;
}

.historia-encabezado::after {
  top: -75px;
  right: -35px;
  width: 320px;
  height: 320px;
}

.encabezado-contenido {
  position: relative;
  z-index: 1;
  max-width: 650px;
}

.historia-etiqueta {
  display: inline-block;
  margin-bottom: 15px;
  color: rgba(255, 255, 255, 0.75);
  font-family: var(--fuente-principal);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.historia-encabezado h2 {
  max-width: 620px;
  margin: 0 0 17px;
  color: #FFFFFF;
  font-family: var(--fuente-marca);
  font-size: clamp(38px, 5vw, 58px);
  font-weight: 600;
  line-height: 1.05;
}

.historia-encabezado p {
  max-width: 540px;
  margin: 0;
  color: rgba(255, 255, 255, 0.82);
  font-family: var(--fuente-principal);
  font-size: 14px;
  line-height: 1.8;
  text-align: justify;
}

.encabezado-aniversario {
  position: relative;
  z-index: 1;
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  min-width: 120px;
}

.encabezado-aniversario > span,
.encabezado-aniversario strong {
  font-family: var(--fuente-marca);
  font-size: 35px;
  font-weight: 600;
}

.encabezado-aniversario strong {
  font-size: 48px;
}

/* ========================================
   CINCO LÍNEAS DE CRECIMIENTO
======================================== */

.aniversario-trazos {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 100px;
  margin: 2px 0;
}

.trazo {
  display: block;
  height: 3px;
  border-radius: 50%;
  background: #FFFFFF;
  transform-origin: center;
  animation: crecer-trazo 3s ease-in-out infinite alternate;
}

/* Cada línea representa un año */

.trazo-1 {
  width: 22px;
  transform: rotate(-2deg);
  animation-delay: 0s;
}

.trazo-2 {
  width: 38px;
  transform: rotate(2deg);
  animation-delay: 0.15s;
}

.trazo-3 {
  width: 54px;
  transform: rotate(-2deg);
  animation-delay: 0.3s;
}

.trazo-4 {
  width: 70px;
  transform: rotate(2deg);
  animation-delay: 0.45s;
}

.trazo-5 {
  width: 88px;
  transform: rotate(-2deg);
  animation-delay: 0.6s;
}

/* Movimiento ondulado */

@keyframes crecer-trazo {
  0% {
    transform: translateX(-3px) rotate(-3deg);
  }

  50% {
    transform: translateX(3px) rotate(3deg);
  }

  100% {
    transform: translateX(-2px) rotate(-2deg);
  }
}

.encabezado-aniversario small {
  color: rgba(255, 255, 255, 0.75);
  font-family: var(--fuente-principal);
  font-size: 9px;
  letter-spacing: 1.5px;
}

/* ========================================
   ENCABEZADO DE TRAYECTORIA
======================================== */

.galeria-encabezado {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 30px;
  margin-bottom: 65px;
}

.galeria-etiqueta {
  color: #BF0000;
  font-family: var(--fuente-principal);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.galeria-encabezado h3 {
  margin: 9px 0 0;
  font-family: var(--fuente-marca);
  font-size: 38px;
  font-weight: 600;
}

.galeria-encabezado p {
  max-width: 250px;
  margin: 0 0 5px;
  color: #666666;
  font-family: var(--fuente-principal);
  font-size: 12px;
  line-height: 1.7;
  text-align: right;
}

/* ========================================
   COMPOSICIÓN EDITORIAL
======================================== */

.historia-etapas {
  display: flex;
  flex-direction: column;
  gap: 75px;
}

.etapa {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 75px;
  min-height: 265px;
}

.etapa-invertida {
  grid-template-columns: 0.85fr 1.15fr;
}

.etapa-invertida .etapa-visual {
  order: 2;
}

.etapa-invertida .etapa-informacion {
  order: 1;
}

/* ========================================
   FOTOGRAFÍAS
======================================== */

.etapa-visual {
  position: relative;
  min-width: 0;
  height: 260px;
  isolation: isolate;
}

.etapa-fotografia {
  position: absolute;
  inset: 0 18% 18px 18%;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  background: #FFFFFF;
}

.fotografia-imagen {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  transition: transform 0.5s ease;
}

.etapa-visual:hover .fotografia-imagen {
  transform: scale(1.08);
}

.fotografia-marco {
  position: absolute;
  z-index: 0;
  inset: 17px 18% 0 18%;
  border: 2px solid #BF0000;
  pointer-events: none;
}

.fotografia-numero {
  position: absolute;
  z-index: 2;
  right: 18%;
  bottom: 0;
  color: #BF0000;
  font-family: var(--fuente-marca);
  font-size: 25px;
  font-weight: 600;
}

/* Variación de tamaños */

.etapa-1 .etapa-visual {
  height: 310px;
}

.etapa-2 .etapa-visual {
  height: 230px;
}

.etapa-3 .etapa-visual {
  height: 275px;
}

.etapa-4 .etapa-visual {
  height: 225px;
}

.etapa-5 .etapa-visual {
  height: 300px;
}

/* ========================================
   ETAPAS INVERTIDAS
======================================== */

.etapa-invertida .etapa-fotografia {
  inset: 0 18% 18px 18%;
}

.etapa-invertida .fotografia-marco {
  inset: 17px 18% 0 18%;
}

.etapa-invertida .fotografia-numero {
  right: 18%;
  left: auto;
}

/* ========================================
   INFORMACIÓN DE CADA ETAPA
======================================== */

.etapa-informacion {
  display: grid;
  grid-template-columns: 35px minmax(0, 1fr);
  align-items: start;
  gap: 20px;
  min-width: 0;
}

.etapa-indicador {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 8px;
}

.indicador-punto {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  border: 3px solid #BF0000;
  border-radius: 50%;
  background: #FFFFFF;
}

.indicador-linea {
  width: 32px;
  height: 1px;
  margin-top: 0;
  background: #E8DADA;
}

.etapa-texto {
  max-width: 390px;
}

.etapa-anio {
  display: block;
  margin-bottom: 7px;
  color: #BF0000;
  font-family: var(--fuente-marca);
  font-size: 48px;
  font-weight: 600;
  line-height: 1;
}

.etapa-etiqueta {
  display: block;
  margin-bottom: 10px;
  color: #888888;
  font-family: var(--fuente-principal);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.7px;
}

.etapa-texto h4 {
  margin: 0 0 12px;
  color: #252525;
  font-family: var(--fuente-marca);
  font-size: 30px;
  font-weight: 600;
  line-height: 1.15;
}

.etapa-texto p {
  max-width: 380px;
  margin: 0;
  color: #666666;
  font-family: var(--fuente-principal);
  font-size: 13px;
  line-height: 1.9;
}

/* ========================================
   DIFERENCIAS ENTRE ETAPAS
======================================== */

.etapa-1 {
  padding-right: 35px;
}

.etapa-2 {
  padding-left: 45px;
}

.etapa-3 {
  padding-right: 20px;
}

.etapa-4 {
  padding-left: 55px;
}

.etapa-5 {
  padding-right: 30px;
}

/* ========================================
   CIERRE
======================================== */

.historia-cierre {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 85px;
}

.historia-cierre p {
  margin: 0;
  color: #BF0000;
  font-family: var(--fuente-marca);
  font-size: 25px;
  font-style: italic;
}

.cierre-linea {
  width: 45px;
  height: 1px;
  background: #E8DADA;
}

/* ========================================
   TABLET
======================================== */

@media (max-width: 850px) {
  .seccion-historia {
    padding: 85px 5%;
  }

  .historia-encabezado {
    padding: 45px;
  }

  .historia-etapas {
    gap: 60px;
  }

  .etapa,
  .etapa-invertida {
    grid-template-columns: 1fr 1fr;
    gap: 35px;
    padding: 0;
  }

  .etapa-visual,
  .etapa-1 .etapa-visual,
  .etapa-2 .etapa-visual,
  .etapa-3 .etapa-visual,
  .etapa-4 .etapa-visual,
  .etapa-5 .etapa-visual {
    height: 220px;
  }

  .etapa-anio {
    font-size: 40px;
  }

  .etapa-texto h4 {
    font-size: 26px;
  }

  .etapa-informacion {
    grid-template-columns: 25px minmax(0, 1fr);
    gap: 12px;
  }
}

/* ========================================
   MÓVIL
======================================== */

@media (max-width: 520px) {
  .seccion-historia {
    padding: 65px 6%;
  }

  .historia-encabezado {
    flex-direction: column;
    align-items: flex-start;
    gap: 30px;
    min-height: auto;
    padding: 35px 25px;
    margin-bottom: 60px;
  }

  .historia-encabezado h2 {
    font-size: 39px;
  }

  .historia-encabezado p {
    font-size: 13px;
  }

  .encabezado-aniversario {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 12px;
  }

  .encabezado-aniversario > span {
    font-size: 25px;
  }

  .encabezado-aniversario strong {
    font-size: 34px;
  }

  .aniversario-linea {
    width: 30px;
  }

  .galeria-encabezado {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 45px;
  }

  .galeria-encabezado h3 {
    font-size: 32px;
  }

  .galeria-encabezado p {
    text-align: left;
  }

  .historia-etapas {
    gap: 48px;
  }

  .etapa,
  .etapa-invertida {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 25px;
    padding: 0;
  }

  .etapa-invertida .etapa-visual,
  .etapa-invertida .etapa-informacion {
    order: initial;
  }

  .etapa-visual,
  .etapa-1 .etapa-visual,
  .etapa-2 .etapa-visual,
  .etapa-3 .etapa-visual,
  .etapa-4 .etapa-visual,
  .etapa-5 .etapa-visual {
    width: 88%;
    height: 215px;
  }

  .etapa-fotografia {
    inset: 0 10% 18px 10%;
  }

  .fotografia-marco {
    inset: 17px 10% 0 10%;
  }

  .fotografia-numero {
    right: 10%;
  }

  .etapa-invertida .etapa-fotografia {
    inset: 0 10% 18px 10%;
  }

  .etapa-invertida .fotografia-marco {
    inset: 17px 10% 0 10%;
  }

  .etapa-invertida .fotografia-numero {
    right: 10%;
    left: auto;
  }

  .etapa:nth-child(even) .etapa-visual {
    align-self: flex-end;
  }

  .etapa:nth-child(odd) .etapa-visual {
    align-self: flex-start;
  }

  .etapa-informacion {
    grid-template-columns: 25px minmax(0, 1fr);
    gap: 12px;
    padding: 0 5px;
  }

  .etapa-anio {
    font-size: 40px;
  }

  .etapa-texto h4 {
    font-size: 28px;
  }

  .etapa-texto p {
    font-size: 13px;
  }

  .historia-cierre {
    gap: 12px;
    margin-top: 60px;
  }

  .historia-cierre p {
    font-size: 21px;
    white-space: nowrap;
  }

  .cierre-linea {
    width: 25px;
  }
  /* ========================================
   TRAZOS VERTICALES EN MÓVIL
======================================== */

.aniversario-trazos {
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 75px;
  height: 55px;
  gap: 4px;
}

.trazo {
  width: 3px;
  border-radius: 50%;
  animation: crecer-trazo-vertical 3s ease-in-out infinite alternate;
}

.trazo-1 {
  height: 12px;
}

.trazo-2 {
  height: 20px;
}

.trazo-3 {
  height: 29px;
}

.trazo-4 {
  height: 38px;
}

.trazo-5 {
  height: 48px;
}

@keyframes crecer-trazo-vertical {
  0% {
    transform: translateY(3px) rotate(-3deg);
  }

  50% {
    transform: translateY(-3px) rotate(3deg);
  }

  100% {
    transform: translateY(2px) rotate(-2deg);
  }
}
}

/* ========================================
   ACCESIBILIDAD
======================================== */

@media (prefers-reduced-motion: reduce) {
  .fotografia-imagen {
    transition: none;
  }
}

</style>
