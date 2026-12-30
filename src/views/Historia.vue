```vue
<script setup>
import despacho1 from '../assets/images/h1.jpeg'
import despacho2 from '../assets/images/h2.jpeg'
import despacho3 from '../assets/images/despacho3.png'
import despacho4 from '../assets/images/despacho4.png'
import despacho5 from '../assets/images/despacho2.png'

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
          <span class="historia-etiqueta">
            SOBRE MÍ | MI CONTA BRENDA
          </span>

          <h2>Una historia construida con esfuerzo y dedicación.</h2>

          <p>
            Cinco años de trabajo, aprendizaje y crecimiento.
            Una trayectoria que comenzó con un proyecto profesional
            y que, con el tiempo, se convirtió en un despacho
            impulsado por la constancia, la confianza y el compromiso
            con cada cliente.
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

          <strong>2027</strong>
          <small>5 AÑOS DE HISTORIA</small>
        </div>
      </header>

      <!-- TRAYECTORIA -->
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

        <!-- LÍNEA DEL TIEMPO -->
        <div class="historia-linea-tiempo">

          <article
            v-for="(etapa, index) in etapas"
            :key="etapa.anio"
            class="etapa"
            :class="{
              'etapa-derecha': index % 2 === 0,
              'etapa-izquierda': index % 2 !== 0
            }"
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

            <!-- NODO CENTRAL -->
            <div class="etapa-eje">
              <span class="eje-punto"></span>
            </div>

            <!-- INFORMACIÓN -->
            <div class="etapa-informacion">
              <span class="etapa-anio">{{ etapa.anio }}</span>

              <span class="etapa-etiqueta">
                {{ etapa.etiqueta }}
              </span>

              <h4>{{ etapa.titulo }}</h4>

              <p>{{ etapa.descripcion }}</p>
            </div>

          </article>

          <!-- FINAL DE LA LÍNEA DEL TIEMPO -->
          <div class="linea-continuacion">
            <span class="continuacion-punto"></span>

            <span class="continuacion-flecha">↓</span>

            <span class="continuacion-texto">CONTINUAMOS</span>

            <span class="continuacion-anio">2027</span>

            <span class="continuacion-detalle">
              UNA HISTORIA QUE SIGUE CRECIENDO
            </span>
          </div>

        </div>
      </div>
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
   ENCABEZADO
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
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
}

.historia-encabezado h2 {
  max-width: 620px;
  margin: 0 0 17px;
  color: #FFFFFF;
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.historia-encabezado p {
  max-width: 540px;
  margin: 0;
  color: rgba(255, 255, 255, 0.82);
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
  text-align: justify;
}

/* ========================================
   ANIVERSARIO
======================================== */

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
  font-size: 2.2rem;
  font-weight: 600;
}

.encabezado-aniversario strong {
  font-size: 3rem;
}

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

.trazo-1 {
  width: 22px;
  animation-delay: 0s;
}

.trazo-2 {
  width: 38px;
  animation-delay: 0.15s;
}

.trazo-3 {
  width: 54px;
  animation-delay: 0.3s;
}

.trazo-4 {
  width: 70px;
  animation-delay: 0.45s;
}

.trazo-5 {
  width: 88px;
  animation-delay: 0.6s;
}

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
  font-size: 0.56rem;
  letter-spacing: 0.15em;
}

/* ========================================
   ENCABEZADO DE TRAYECTORIA
======================================== */

.galeria-encabezado {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 30px;
  margin-bottom: 75px;
}

.galeria-etiqueta {
  color: #BF0000;
  font-family: var(--fuente-principal);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
}

.galeria-encabezado h3 {
  margin: 9px 0 0;
  font-family: var(--fuente-marca);
  font-size: 2.8rem;
  font-weight: 600;
  letter-spacing: -0.035em;
}

.galeria-encabezado p {
  max-width: 250px;
  margin: 0 0 5px;
  color: #666666;
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
  text-align: justify;
}

/* ========================================
   LÍNEA DEL TIEMPO
======================================== */

.historia-linea-tiempo {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 95px;
  padding: 15px 0 0;
}

.historia-linea-tiempo::before {
  position: absolute;
  top: 45px;
  bottom: 30px;
  left: 50%;
  width: 2px;
  background: linear-gradient(
    to bottom,
    rgba(191, 0, 0, 0.18),
    #BF0000 15%,
    #BF0000 85%,
    rgba(191, 0, 0, 0.18)
  );
  content: '';
  transform: translateX(-50%);
}

/* ========================================
   ETAPAS
======================================== */

.etapa {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 60px minmax(0, 1fr);
  align-items: center;
  gap: 35px;
  min-height: 290px;
}

.etapa-derecha .etapa-visual {
  grid-column: 1;
  grid-row: 1;
}

.etapa-derecha .etapa-eje {
  grid-column: 2;
  grid-row: 1;
}

.etapa-derecha .etapa-informacion {
  grid-column: 3;
  grid-row: 1;
  padding-left: 12px;
}

.etapa-izquierda .etapa-visual {
  grid-column: 3;
  grid-row: 1;
}

.etapa-izquierda .etapa-eje {
  grid-column: 2;
  grid-row: 1;
}

.etapa-izquierda .etapa-informacion {
  grid-column: 1;
  grid-row: 1;
  padding-right: 12px;
  text-align: justify;
}

/* ========================================
   NODOS
======================================== */

.etapa-eje {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.eje-punto {
  position: relative;
  display: block;
  width: 19px;
  height: 19px;
  border: 4px solid #BF0000;
  border-radius: 50%;
  background: #FFFFFF;
  box-shadow: 0 0 0 7px rgba(191, 0, 0, 0.08);
}

.eje-punto::after {
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: #BF0000;
  content: '';
}

/* ========================================
   FOTOGRAFÍAS
======================================== */

.etapa-visual {
  position: relative;
  width: 100%;
  height: 270px;
  min-width: 0;
  isolation: isolate;
}

.etapa-fotografia {
  position: absolute;
  inset: 0 35px 20px 15px;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  background: #FAF7F7;
}

.fotografia-imagen {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  transition: transform 0.6s ease;
}

.etapa-visual:hover .fotografia-imagen {
  transform: scale(1.06);
}

.fotografia-marco {
  position: absolute;
  z-index: 0;
  inset: 17px 15px 0 35px;
  border: 1px solid #BF0000;
  pointer-events: none;
}

.fotografia-numero {
  position: absolute;
  z-index: 3;
  right: 0;
  bottom: -8px;
  padding: 5px 10px;
  color: #BF0000;
  background: #FFFFFF;
  font-family: var(--fuente-marca);
  font-size: 1.55rem;
  font-weight: 600;
  line-height: 1;
}

.etapa-izquierda .etapa-fotografia {
  inset: 0 15px 20px 35px;
}

.etapa-izquierda .fotografia-marco {
  inset: 17px 35px 0 15px;
}

.etapa-izquierda .fotografia-numero {
  right: auto;
  left: 0;
}

/* Variación de alturas */

.etapa-1 .etapa-visual {
  height: 300px;
}

.etapa-2 .etapa-visual {
  height: 250px;
}

.etapa-3 .etapa-visual {
  height: 285px;
}

.etapa-4 .etapa-visual {
  height: 255px;
}

.etapa-5 .etapa-visual {
  height: 300px;
}

/* ========================================
   INFORMACIÓN
======================================== */

.etapa-informacion {
  min-width: 0;
  max-width: 410px;
}

.etapa-anio {
  display: block;
  margin-bottom: 9px;
  color: #BF0000;
  font-family: var(--fuente-marca);
  font-size: 3.3rem;
  font-weight: 600;
  line-height: 1;
}

.etapa-etiqueta {
  display: block;
  margin-bottom: 12px;
  color: #888888;
  font-family: var(--fuente-principal);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.15em;
}

.etapa-informacion h4 {
  margin: 0 0 12px;
  color: #252525;
  font-family: var(--fuente-marca);
  font-size: 2rem;
  font-weight: 600;
  line-height: 1.15;
}

.etapa-informacion p {
  max-width: 390px;
  margin: 0;
  color: #666666;
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
}

/* ========================================
   CONTINUACIÓN
======================================== */

.linea-continuacion {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 100%;
  margin-top: -65px;
  padding: 8px 0 0;
  background: #FFFFFF;
}

.continuacion-punto {
  width: 11px;
  height: 11px;
  border: 2px solid #BF0000;
  border-radius: 50%;
  background: #FFFFFF;
}

.continuacion-flecha {
  color: #BF0000;
  font-family: var(--fuente-principal);
  font-size: 1.4rem;
  line-height: 1;
  animation: flecha-continuacion 1.5s ease-in-out infinite;
}

.continuacion-texto {
  color: #BF0000;
  font-family: var(--fuente-principal);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.15em;
}

@keyframes flecha-continuacion {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(5px);
  }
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
  font-size: 1.55rem;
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

@media (max-width: 850px) and (min-width: 521px) {
  .seccion-historia {
    padding: 80px 5%;
  }

  .historia-encabezado {
    padding: 42px;
    gap: 30px;
  }

  .historia-encabezado h2 {
    font-size: 2.7rem;
  }

  .historia-linea-tiempo {
    gap: 75px;
  }

  .etapa {
    grid-template-columns: minmax(0, 1fr) 42px minmax(0, 1fr);
    gap: 20px;
    min-height: 240px;
  }

  .etapa-visual,
  .etapa-1 .etapa-visual,
  .etapa-2 .etapa-visual,
  .etapa-3 .etapa-visual,
  .etapa-4 .etapa-visual,
  .etapa-5 .etapa-visual {
    height: 210px;
  }

  .etapa-anio {
    font-size: 2.7rem;
  }

  .etapa-informacion h4 {
    font-size: 1.7rem;
  }

  .etapa-informacion p {
    font-size: 0.82rem;
  }

  .etapa-etiqueta {
    font-size: 0.52rem;
  }

  .fotografia-numero {
    font-size: 1.4rem;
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
  .historia-encabezado p,
.galeria-encabezado p,
.etapa-informacion p,
.historia-cierre p {
  text-align: justify;
}

  .historia-encabezado h2 {
    font-size: 2.5rem;
  }

  .historia-encabezado p {
    font-size: 0.88rem;
    line-height: 1.75;
    text-align: justify;
  }

  .encabezado-aniversario {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 12px;
  }

  .encabezado-aniversario > span {
    font-size: 1.6rem;
  }

  .encabezado-aniversario strong {
    font-size: 2.1rem;
  }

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

  .trazo-1 { height: 12px; }
  .trazo-2 { height: 20px; }
  .trazo-3 { height: 29px; }
  .trazo-4 { height: 38px; }
  .trazo-5 { height: 48px; }

  @keyframes crecer-trazo-vertical {
    0% {
      transform: translateY(3px);
    }

    50% {
      transform: translateY(-3px);
    }

    100% {
      transform: translateY(2px);
    }
  }

  .galeria-encabezado {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 50px;
  }

  .galeria-encabezado h3 {
    font-size: 2.2rem;
  }

  .galeria-encabezado p {
    font-size: 0.88rem;
    line-height: 1.75;
    text-align: justify;
  }

  /* LÍNEA VERTICAL LATERAL */

  .historia-linea-tiempo {
    gap: 65px;
    padding: 0 0 0 23px;
  }

  .historia-linea-tiempo::before {
    top: 15px;
    bottom: 30px;
    left: 8px;
    transform: none;
  }

  .etapa,
  .etapa-derecha,
  .etapa-izquierda {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 22px;
    min-height: auto;
  }

  .etapa-eje {
    position: absolute;
    top: 8px;
    left: -23px;
    width: 17px;
    height: 20px;
  }

  .eje-punto {
    width: 15px;
    height: 15px;
    border-width: 3px;
    box-shadow: 0 0 0 5px rgba(191, 0, 0, 0.08);
  }

  /* FOTOGRAFÍAS */

  .etapa-visual,
  .etapa-1 .etapa-visual,
  .etapa-2 .etapa-visual,
  .etapa-3 .etapa-visual,
  .etapa-4 .etapa-visual,
  .etapa-5 .etapa-visual {
    width: 100%;
    height: 220px;
    align-self: stretch;
  }

  .etapa-fotografia {
    inset: 0 30px 17px 0;
  }

  .fotografia-marco {
    inset: 15px 0 0 30px;
  }

  .fotografia-numero {
    right: 5px;
    bottom: -5px;
    padding: 5px 8px;
    font-size: 1.4rem;
  }

  .etapa-izquierda .etapa-fotografia {
    inset: 0 0 17px 30px;
  }

  .etapa-izquierda .fotografia-marco {
    inset: 15px 30px 0 0;
  }

  .etapa-izquierda .fotografia-numero {
    right: auto;
    left: 5px;
  }

  /* INFORMACIÓN */

  .etapa-informacion,
  .etapa-izquierda .etapa-informacion,
  .etapa-derecha .etapa-informacion {
    width: 100%;
    max-width: none;
    padding: 0;
    text-align: left;
  }

  .etapa-anio {
    font-size: 2.6rem;
  }

  .etapa-informacion h4 {
    font-size: 1.8rem;
  }

  .etapa-informacion p {
    font-size: 0.88rem;
    line-height: 1.75;
  }

  .etapa-etiqueta {
    font-size: 0.52rem;
  }

  /* FINAL DE LA LÍNEA */

  .linea-continuacion {
    width: calc(100% + 23px);
    margin-top: -40px;
    margin-left: -23px;
  }

  /* CIERRE */

  .historia-cierre {
    gap: 12px;
    margin-top: 70px;
  }

  .historia-cierre p {
    font-size: 1.35rem;
    white-space: nowrap;
  }

  .cierre-linea {
    width: 25px;
  }
}
/* ========================================
   CONTINUACIÓN
======================================== */

.linea-continuacion {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  margin-top: -65px;
  padding: 18px 0 10px;
  background: #FFFFFF;
}

.continuacion-punto {
  width: 13px;
  height: 13px;
  border: 3px solid #BF0000;
  border-radius: 50%;
  background: #FFFFFF;
  box-shadow: 0 0 0 6px rgba(191, 0, 0, 0.08);
}

.continuacion-flecha {
  color: #BF0000;
  font-family: var(--fuente-principal);
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1;
  animation: flecha-continuacion 1.5s ease-in-out infinite;
}

.continuacion-texto {
  display: inline-block;
  padding: 9px 20px;
  border: 1px solid #BF0000;
  background: #BF0000;
  color: #FFFFFF;
  font-family: var(--fuente-principal);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.22em;
}

.continuacion-anio {
  color: #BF0000;
  font-family: var(--fuente-marca);
  font-size: clamp(4rem, 8vw, 6rem);
  font-weight: 600;
  line-height: 0.95;
  letter-spacing: -0.055em;
}

.continuacion-detalle {
  color: #666666;
  font-family: var(--fuente-principal);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-align: center;
}

@keyframes flecha-continuacion {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(5px);
  }
}

/* ========================================
   ACCESIBILIDAD
======================================== */

@media (prefers-reduced-motion: reduce) {
  .fotografia-imagen,
  .trazo,
  .continuacion-flecha {
    transition: none;
    animation: none;
  }
}
/* ========================================
   PANTALLAS GRANDES
   TABLET GRANDE Y ESCRITORIO
======================================== */

@media (min-width: 1800px) {

  /* CONTENEDOR */

  .seccion-historia {
    padding: clamp(90px, 6vw, 130px) 5%;
  }

  .historia-contenedor {
    width: 100%;
    max-width: 1700px;
    margin: 0 auto;
  }

  /* ENCABEZADO PRINCIPAL */

  .historia-encabezado {
    min-height: clamp(320px, 22vw, 390px);
    padding: clamp(55px, 4.5vw, 85px);
    gap: clamp(60px, 7vw, 120px);
    margin-bottom: clamp(85px, 6vw, 115px);
  }

  .encabezado-contenido {
    width: 100%;
    max-width: 950px;
  }

  .historia-encabezado h2 {
    max-width: 850px;
    font-size: clamp(3.2rem, 4.2vw, 4.5rem);
  }

  .historia-encabezado p {
    max-width: 800px;
    font-size: clamp(.95rem, 1vw, 1.1rem);
  }

  .encabezado-aniversario {
    min-width: 180px;
  }

  .encabezado-aniversario > span {
    font-size: clamp(2.5rem, 3vw, 3.2rem);
  }

  .encabezado-aniversario strong {
    font-size: clamp(3.5rem, 4vw, 4.3rem);
  }

  /* ENCABEZADO DE TRAYECTORIA */

  .galeria-encabezado {
    gap: 70px;
    margin-bottom: clamp(75px, 6vw, 105px);
  }

  .galeria-encabezado h3 {
    font-size: clamp(3rem, 3.5vw, 3.8rem);
  }

  .galeria-encabezado p {
    max-width: 450px;
    font-size: clamp(.95rem, 1vw, 1.1rem);
  }

  /* LÍNEA DEL TIEMPO */

  .historia-linea-tiempo {
    gap: clamp(110px, 8vw, 145px);
  }

  /* ETAPAS */

  .etapa {
    grid-template-columns:
      minmax(0, 1.1fr)
      80px
      minmax(0, 1.1fr);
    gap: clamp(45px, 5vw, 85px);
    min-height: 370px;
  }

  /* FOTOGRAFÍAS */

  .etapa-visual {
    height: clamp(320px, 23vw, 410px);
  }

  .etapa-1 .etapa-visual,
  .etapa-2 .etapa-visual,
  .etapa-3 .etapa-visual,
  .etapa-4 .etapa-visual,
  .etapa-5 .etapa-visual {
    height: clamp(320px, 23vw, 410px);
  }

  /* INFORMACIÓN */

  .etapa-informacion {
    width: 100%;
    max-width: 600px;
  }

  .etapa-anio {
    font-size: clamp(3.6rem, 4vw, 4.5rem);
  }

  .etapa-informacion h4 {
    font-size: clamp(2.2rem, 2.5vw, 2.8rem);
  }

  .etapa-informacion p {
    max-width: 560px;
    font-size: clamp(.95rem, 1vw, 1.1rem);
    line-height: 1.8;
  }

  .etapa-etiqueta {
    font-size: clamp(.6rem, .7vw, .75rem);
  }

  /* CONTINUACIÓN */

  .linea-continuacion {
    margin-top: -75px;
  }

}
/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  /* CONTENEDOR GENERAL */

  .seccion-historia {
    padding: 145px 6% 130px;
  }

  .historia-contenedor {
    max-width: 2050px;
  }

  /* ENCABEZADO PRINCIPAL */

  .historia-encabezado {
    min-height: 430px;
    padding: 75px 90px;
    gap: 100px;
    margin-bottom: 125px;
    border-radius: 5px;
  }

  .historia-encabezado::before {
    top: -170px;
    right: -110px;
    width: 570px;
    height: 570px;
  }

  .historia-encabezado::after {
    top: -95px;
    right: -45px;
    width: 430px;
    height: 430px;
  }

  .encabezado-contenido {
    max-width: 1100px;
  }

  .historia-etiqueta {
    margin-bottom: 24px;
    font-size: .95rem;
  }

  .historia-encabezado h2 {
    max-width: 1000px;
    margin-bottom: 25px;
    font-size: 5rem;
  }

  .historia-encabezado p {
    max-width: 900px;
    font-size: 1.1rem;
    line-height: 1.85;
  }

  /* ANIVERSARIO */

  .encabezado-aniversario {
    min-width: 230px;
    gap: 15px;
  }

  .encabezado-aniversario > span {
    font-size: 3.4rem;
  }

  .encabezado-aniversario strong {
    font-size: 4.3rem;
  }

  .aniversario-trazos {
    width: 135px;
    gap: 7px;
    margin: 5px 0;
  }

  .trazo {
    height: 4px;
  }

  .trazo-1 { width: 30px; }
  .trazo-2 { width: 50px; }
  .trazo-3 { width: 75px; }
  .trazo-4 { width: 100px; }
  .trazo-5 { width: 125px; }

  .encabezado-aniversario small {
    font-size: .7rem;
  }

  /* ENCABEZADO DE TRAYECTORIA */

  .galeria-encabezado {
    gap: 90px;
    margin-bottom: 110px;
  }

  .galeria-etiqueta {
    font-size: .95rem;
  }

  .galeria-encabezado h3 {
    margin-top: 14px;
    font-size: 4rem;
  }

  .galeria-encabezado p {
    max-width: 550px;
    font-size: 1.05rem;
    line-height: 1.85;
  }

  /* LÍNEA DEL TIEMPO */

  .historia-linea-tiempo {
    gap: 150px;
    padding-top: 25px;
  }

  .historia-linea-tiempo::before {
    top: 55px;
    bottom: 45px;
    width: 3px;
  }

  /* ETAPAS */

  .etapa {
    grid-template-columns:
      minmax(0, 1.1fr)
      90px
      minmax(0, 1.1fr);
    gap: 85px;
    min-height: 430px;
  }

  .etapa-derecha .etapa-informacion {
    padding-left: 20px;
  }

  .etapa-izquierda .etapa-informacion {
    padding-right: 20px;
  }

  /* NODOS */

  .eje-punto {
    width: 24px;
    height: 24px;
    border-width: 5px;
    box-shadow: 0 0 0 9px rgba(191, 0, 0, .08);
  }

  .eje-punto::after {
    inset: 4px;
  }

  /* FOTOGRAFÍAS */

  .etapa-visual,
  .etapa-1 .etapa-visual,
  .etapa-2 .etapa-visual,
  .etapa-3 .etapa-visual,
  .etapa-4 .etapa-visual,
  .etapa-5 .etapa-visual {
    height: 410px;
  }

  .etapa-fotografia {
    inset: 0 50px 28px 20px;
  }

  .fotografia-marco {
    inset: 22px 20px 0 50px;
    border-width: 2px;
  }

  .etapa-izquierda .etapa-fotografia {
    inset: 0 20px 28px 50px;
  }

  .etapa-izquierda .fotografia-marco {
    inset: 22px 50px 0 20px;
  }

  .fotografia-numero {
    right: 5px;
    bottom: -10px;
    padding: 8px 15px;
    font-size: 2rem;
  }

  .etapa-izquierda .fotografia-numero {
    right: auto;
    left: 5px;
  }

  /* INFORMACIÓN */

  .etapa-informacion {
    max-width: 700px;
  }

  .etapa-anio {
    margin-bottom: 15px;
    font-size: 5rem;
  }

  .etapa-etiqueta {
    margin-bottom: 18px;
    font-size: .75rem;
    letter-spacing: .17em;
  }

  .etapa-informacion h4 {
    margin-bottom: 18px;
    font-size: 2.8rem;
  }

  .etapa-informacion p {
    max-width: 650px;
    font-size: 1.08rem;
    line-height: 1.9;
  }

  /* CONTINUACIÓN */

  .linea-continuacion {
    gap: 16px;
    margin-top: -85px;
    padding: 25px 0 15px;
  }

  .continuacion-punto {
    width: 16px;
    height: 16px;
    border-width: 3px;
    box-shadow: 0 0 0 8px rgba(191, 0, 0, .08);
  }

  .continuacion-flecha {
    font-size: 2.2rem;
  }

  .continuacion-texto {
    padding: 12px 25px;
    font-size: .9rem;
  }

  .continuacion-anio {
    font-size: 7rem;
  }

  .continuacion-detalle {
    font-size: .8rem;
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

  .seccion-historia {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
```