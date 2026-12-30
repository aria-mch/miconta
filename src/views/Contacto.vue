
<template>
  <section id="contacto" ref="seccion" class="proceso-contacto">
    <div class="contacto-contenido">

      <header class="contacto-encabezado">
        <span class="contacto-etiqueta">ESTAMOS PARA ACOMPAÑARTE</span>

        <h2>
          Dar el primer paso
          <span>es muy sencillo.</span>
        </h2>

        <p>
          Conoce nuestros servicios, identifica lo que necesitas
          y demos el siguiente paso.
        </p>
      </header>

      <div class="recorrido">

        <!-- FLECHA ONDULADA: PC -->
        <svg
          class="recorrido-linea linea-horizontal"
          viewBox="0 0 1000 150"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="flecha-recorrido"
              markerWidth="9"
              markerHeight="9"
              refX="7"
              refY="4"
              orient="auto"
              markerUnits="userSpaceOnUse"
            >
              <path
                d="M1 1 L7 4 L1 7"
                fill="none"
                stroke="#BF0000"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </marker>
          </defs>

          <path
            class="linea-base"
            d="M 50 71 C 115 5, 225 5, 300 71 S 475 137, 550 71 S 710 5, 775 71"
          />

          <path
            ref="lineaHorizontal"
            class="linea-animada"
            d="M 50 71 C 115 5, 225 5, 300 71 S 475 137, 550 71 S 710 5, 775 71"
            marker-end="url(#flecha-recorrido)"
          />
        </svg>

        <!-- LÍNEA VERTICAL: TABLET Y MÓVIL -->
        <svg
          class="recorrido-linea linea-vertical"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            class="linea-base"
            d="M 50 0 C 50 80, 50 120, 50 250 S 50 400, 50 500 S 50 650, 50 750 S 50 900, 50 1000"
          />

          <path
            ref="lineaVertical"
            class="linea-animada"
            d="M 50 0 C 50 80, 50 120, 50 250 S 50 400, 50 500 S 50 650, 50 750 S 50 900, 50 1000"
          />
        </svg>

        <div class="pasos">

          <!-- PASO 1 -->
          <article class="paso">
            <span class="paso-numero">01</span>

            <div class="paso-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 5h16v14H4z" />
                <path d="M8 9h8M8 13h5" />
              </svg>
            </div>

            <h3>Conoce nuestros servicios</h3>

            <p>
              Explora las distintas áreas de atención y descubre cómo podemos ayudarte.
            </p>

            <a href="#servicios" class="paso-enlace">
              Explorar servicios <span>↗</span>
            </a>
          </article>

          <!-- PASO 2 -->
          <article class="paso">
            <span class="paso-numero">02</span>

            <div class="paso-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="17" rx="2" />
                <path d="M16 2v4M8 2v4M3 9h18M8 13h3M8 17h5" />
              </svg>
            </div>

            <h3>Consulta nuestra agenda</h3>

            <p>
              Consulta la disponibilidad y conoce las opciones para programar tu atención.
            </p>

            <a href="#disponibilidad" class="paso-enlace">
              Consultar disponibilidad <span>↗</span>
            </a>
          </article>

          <!-- PASO 3 -->
          <article class="paso">
            <span class="paso-numero">03</span>

            <div class="paso-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5Z" />
                <path d="M8 11h.01M12 11h.01M16 11h.01" />
              </svg>
            </div>

            <h3>Cuéntanos qué necesitas</h3>

            <p>
              Compártenos tus dudas o el servicio que estás buscando. Con gusto te orientaremos.
            </p>
          </article>

          <!-- PASO 4 -->
          <article class="paso paso-final">
            <span class="paso-numero">04</span>

            <a
              :href="enlaceWhatsApp"
              target="_blank"
              rel="noopener noreferrer"
              class="paso-icono icono-final enlace-icono-whatsapp"
              aria-label="Contactar por WhatsApp"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5Z" />
                <path d="M9 9c.5 2 2 3.5 4 4l1-1 2 1-1 2c-4 0-7-3-7-7l2-1 1 2-1 1Z" />
              </svg>
            </a>

            <h3>Comencemos</h3>

            <p>
              Será un gusto acompañarte y formar parte de tus proyectos.
            </p>

            <a
              id="contacto-whatsapp"
              :href="enlaceWhatsApp"
              target="_blank"
              rel="noopener noreferrer"
              class="boton-whatsapp"
            >
              <span class="whatsapp-texto">
  (+52) 494 106 2512 · Escríbeme por WhatsApp
</span>
              <span aria-hidden="true">↗</span>
            </a>
          </article>

        </div>
      </div>

      <footer class="contacto-footer">
        <span>¿Quieres conocer más de mi trabajo?</span>

        <a
          :href="contacto.instagram"
          target="_blank"
          rel="noopener noreferrer"
          class="enlace-instagram"
        >
          Visítame en Instagram ↗
        </a>
      </footer>

    </div>
  </section>
</template>

<script setup>
import {
  computed,
  onMounted,
  onUnmounted,
  ref
} from 'vue'

import { gsap } from 'gsap'
import { contacto } from '../data/contacto'

const seccion = ref(null)
const lineaHorizontal = ref(null)
const lineaVertical = ref(null)

const enlaceWhatsApp = computed(() => {
  const numero = '524941062512'

  return `https://wa.me/${numero}?text=${encodeURIComponent(
    'Hola Brenda, me gustaría recibir información sobre tus servicios.'
  )}`
})

let contextoAnimacion = null
let observador = null

onMounted(() => {
  const movimientoReducido = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  contextoAnimacion = gsap.context(() => {

    // ESTADO INICIAL DE LOS ELEMENTOS
    gsap.set('.contacto-encabezado > *', {
      opacity: 0,
      y: 25
    })

    gsap.set('.paso', {
      opacity: 0,
      y: 35
    })

    gsap.set('.contacto-footer', {
      opacity: 0,
      y: 20
    })

    // MOSTRAR CONTENIDO SI EL DISPOSITIVO
    // TIENE ACTIVADO EL MOVIMIENTO REDUCIDO
    if (movimientoReducido) {
      gsap.set(
        '.contacto-encabezado > *, .paso, .contacto-footer',
        {
          opacity: 1,
          y: 0
        }
      )
    }

    // DETECTAR TAMAÑO DE PANTALLA
    const esPC = window.matchMedia(
      '(min-width: 851px)'
    ).matches

    const esTabletOMovil = window.matchMedia(
      '(max-width: 850px)'
    ).matches

    /*
      PC: LÍNEA HORIZONTAL
    */
    if (esPC && lineaHorizontal.value) {
      gsap.set(lineaHorizontal.value, {
        strokeDasharray: '12 13',
        strokeDashoffset: 0
      })

      gsap.to(lineaHorizontal.value, {
        strokeDashoffset: -50,
        duration: 1.8,
        ease: 'none',
        repeat: -1
      })
    }

    /*
      TABLET Y MÓVIL: LÍNEA VERTICAL
      Una sola animación para ambos tamaños.
    */
    if (esTabletOMovil && lineaVertical.value) {
      const linea = lineaVertical.value
      const longitud = linea.getTotalLength()

      gsap.set(linea, {
        strokeDasharray: `${longitud} ${longitud}`,
        strokeDashoffset: longitud
      })

      gsap.to(linea, {
        strokeDashoffset: 0,
        duration: 2.2,
        ease: 'power2.inOut',
        repeat: -1,
        repeatDelay: 0.6,
        yoyo: true
      })
    }

    /*
      APARICIÓN DE LOS ELEMENTOS
    */
    const iniciarAparicion = () => {
      gsap.to('.contacto-encabezado > *', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out'
      })

      gsap.to('.paso', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.25
      })

      gsap.to('.contacto-footer', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: 1
      })
    }

    observador = new IntersectionObserver(
      (entradas) => {
        if (entradas[0].isIntersecting) {
          iniciarAparicion()
          observador.disconnect()
        }
      },
      {
        threshold: 0.05
      }
    )

    if (seccion.value) {
      observador.observe(seccion.value)
    }

  }, seccion.value)
})

onUnmounted(() => {
  observador?.disconnect()
  contextoAnimacion?.revert()
})
</script>

<style scoped>
/* ========================================
   SECCIÓN GENERAL
======================================== */

.proceso-contacto {
  position: relative;
  overflow: hidden;
  padding: 110px 7%;
  background: #FAF7F7;
  color: #252525;
}

.contacto-contenido {
  max-width: 1250px;
  margin: 0 auto;
}

/* ========================================
   ENCABEZADO
======================================== */

.contacto-encabezado {
  max-width: 680px;
  margin: 0 auto 85px;
  text-align: center;
}

.contacto-etiqueta {
  display: inline-block;
  margin-bottom: 20px;
  color: var(--color-principal, #BF0000);
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .76rem;
  font-weight: 700;
  letter-spacing: .19em;
}

.contacto-encabezado h2 {
  margin: 0;
  color: #211719;
  font-family: var(--fuente-marca, 'Cormorant Garamond', serif);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -.035em;
}

.contacto-encabezado h2 span {
  display: block;
  color: var(--color-principal, #BF0000);
}

.contacto-encabezado p {
  max-width: 510px;
  margin: 20px auto 0;
  color: #382b2b;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .88rem;
  font-weight: 400;
  line-height: 1.75;
}

/* ========================================
   RECORRIDO
======================================== */

.recorrido {
  position: relative;
}

.recorrido-linea {
  position: absolute;
  z-index: 0;
  top: 0;
  left: 0;
  width: 100%;
  height: 150px;
  overflow: visible;
  pointer-events: none;
}

.linea-horizontal {
  display: block;
}

.linea-vertical {
  display: none;
}

.linea-base,
.linea-animada {
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.linea-base {
  stroke: #E8DADA;
  stroke-dasharray: 3 8;
}

.linea-animada {
  stroke: #BF0000;
  stroke-dasharray: 3 8;
}

/* ========================================
   PASOS
======================================== */

.pasos {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 25px;
}

.paso {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  padding: 0 12px;
}

.paso-numero {
  margin-bottom: 22px;
  color: var(--color-principal, #BF0000);
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .65rem;
  font-weight: 700;
  letter-spacing: .15em;
}

/* ========================================
   ICONOS
======================================== */

.paso-icono {
  display: grid;
  width: 78px;
  height: 78px;
  margin-bottom: 28px;
  place-items: center;
  border: 1px solid #E8DADA;
  border-radius: 24px;
  background: #FFFFFF;
  box-shadow: 0 8px 25px rgba(90, 0, 0, .06);
  transition:
    transform .35s ease,
    background .35s ease;
}

.paso:not(.paso-final):hover .paso-icono {
  transform: translateY(-8px) rotate(-5deg);
  background: #FFF1F1;
}

.paso-icono svg {
  width: 31px;
  height: 31px;
  stroke: var(--color-principal, #BF0000);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.enlace-icono-whatsapp {
  text-decoration: none;
  cursor: pointer;
}

.paso-final .paso-icono {
  border-color: var(--color-principal, #BF0000);
  background: var(--color-principal, #BF0000);
}

.paso-final .paso-icono svg {
  stroke: #FFFFFF;
}

.enlace-icono-whatsapp:hover {
  background: #990000 !important;
  transform: translateY(-5px);
}

/* ========================================
   TÍTULOS Y DESCRIPCIONES
======================================== */

.paso h3 {
  min-height: 52px;
  margin: 0 0 12px;
  color: #211719;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.4;
}

.paso p {
  min-height: 76px;
  margin: 0 0 18px;
  color: #382b2b;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .82rem;
  font-weight: 400;
  line-height: 1.75;
}

/* ========================================
   ENLACES
======================================== */

.paso-enlace {
  color: var(--color-principal, #BF0000);
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .78rem;
  font-weight: 700;
  text-decoration: none;
  transition: color .25s ease;
}

.paso-enlace span {
  display: inline-block;
  margin-left: 5px;
  transition: transform .25s ease;
}

.paso-enlace:hover {
  color: #990000;
}

.paso-enlace:hover span {
  transform: translate(4px, -2px);
}

/* ========================================
   WHATSAPP
======================================== */

.boton-whatsapp {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  width: 100%;
  max-width: 235px;
  padding: 14px 17px;
  border: 1px solid var(--color-principal, #BF0000);
  border-radius: 10px;
  background: var(--color-principal, #BF0000);
  color: #FFFFFF;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .78rem;
  font-weight: 700;
  text-decoration: none;
  transition:
    background .3s ease,
    color .3s ease,
    transform .3s ease;
}

.boton-whatsapp span {
  color: #FFFFFF;
}

.boton-whatsapp:hover {
  transform: translateY(-3px);
  background: #990000;
  color: #FFFFFF;
}

.boton-whatsapp:hover span {
  color: #FFFFFF;
}

/* ========================================
   PIE DE CONTACTO
======================================== */

.contacto-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 85px;
  padding-top: 28px;
  border-top: 1px solid #E8DADA;
  color: #666666;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .82rem;
  font-weight: 400;
}

.enlace-instagram {
  color: var(--color-principal, #BF0000);
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .82rem;
  font-weight: 700;
  text-decoration: none;
}

.enlace-instagram:hover {
  text-decoration: underline;
}

/* ========================================
   TABLET
   521px - 850px
======================================== */

@media (min-width: 521px) and (max-width: 850px) {
  .linea-horizontal {
    display: none;
  }

  .linea-vertical {
    display: block;
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 65px;
    height: calc(100% - 20px);
    z-index: 2;
    overflow: visible;
    pointer-events: none;
  }

  .linea-vertical path {
    vector-effect: non-scaling-stroke;
  }

  .pasos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 55px 30px;
  }

  .paso {
    padding: 0;
  }
}

/* ========================================
   MÓVIL
   HASTA 520px
======================================== */

@media (max-width: 520px) {
  .proceso-contacto {
    padding: 75px 6%;
  }

  .contacto-encabezado {
    margin-bottom: 55px;
  }

  .contacto-etiqueta {
    font-size: .68rem;
    letter-spacing: .15em;
  }

  .contacto-encabezado h2 {
    font-size: 2.5rem;
  }

  .contacto-encabezado p {
    font-size: .82rem;
  }

  .pasos {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .paso {
    min-height: 250px;
    padding: 0 0 35px 85px;
  }

  .paso:last-child {
    min-height: auto;
    padding-bottom: 0;
  }

  .paso-numero {
    margin-bottom: 12px;
  }

  .paso-icono {
    position: absolute;
    top: 25px;
    left: 0;
    width: 65px;
    height: 65px;
    margin: 0;
    border-radius: 20px;
  }

  .paso h3,
  .paso p {
    min-height: auto;
  }

  .paso p {
    margin-bottom: 15px;
  }

  .paso-enlace {
    font-size: .76rem;
  }

  /* LÍNEA VERTICAL A LA IZQUIERDA */

  .linea-horizontal {
    display: none;
  }

  .linea-vertical {
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    width: 65px;
    height: calc(100% - 20px);
    z-index: 0;
    overflow: visible;
    pointer-events: none;
  }

  .linea-vertical path {
    vector-effect: non-scaling-stroke;
  }

  .contacto-footer {
    flex-direction: column;
    text-align: center;
    margin-top: 55px;
    font-size: .78rem;
  }

  .enlace-instagram {
    font-size: .78rem;
  }
}

/* ========================================
   ACCESIBILIDAD
======================================== */

@media (prefers-reduced-motion: reduce) {
  .paso-icono,
  .paso-enlace span,
  .boton-whatsapp {
    transition: none;
  }
}
.boton-whatsapp .whatsapp-texto {
  color: #FFFFFF;
  font-size: .72rem;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: .015em;
  text-align: center;
}

.boton-whatsapp:hover .whatsapp-texto {
  color: #FFFFFF;
}
/* ========================================
   TABLET VERTICAL 1080 × 1920
======================================== */

@media (min-width: 1001px) and (max-width: 1100px)
  and (orientation: portrait) {

  .proceso-contacto {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
/* ========================================
   PANTALLAS GRANDES
   TABLET GRANDE Y ESCRITORIO
   1001px EN ADELANTE
======================================== */

@media (min-width: 1800px) {

  .proceso-contacto {
    height: auto !important;
    min-height: 0 !important;
    padding: clamp(90px, 6vw, 130px) 5% !important;
  }

  .contacto-contenido {
    width: 100%;
    max-width: 1550px;
    margin: 0 auto;
  }

  .contacto-encabezado {
    margin-bottom: clamp(65px, 5vw, 90px);
  }

  .pasos {
    gap: clamp(25px, 3vw, 55px);
  }

  .paso {
    padding: 0 15px;
  }

  .paso-icono {
    width: clamp(78px, 5vw, 95px);
    height: clamp(78px, 5vw, 95px);
  }

  .paso h3 {
    font-size: clamp(1rem, 1.1vw, 1.2rem);
  }

  .paso p {
    font-size: clamp(.82rem, .9vw, .95rem);
  }

  .contacto-footer {
    margin-top: clamp(65px, 5vw, 90px);
  }

}
/* =========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
========================================= */

@media (min-width: 2400px) and (min-height: 1200px) {

  /* SECCIÓN GENERAL */

  .proceso-contacto {
    padding: 145px 6% 120px;
  }

  .contacto-contenido {
    max-width: 1950px;
  }

  /* ENCABEZADO */

  .contacto-encabezado {
    max-width: 950px;
    margin-bottom: 110px;
  }

  .contacto-etiqueta {
    margin-bottom: 25px;
    font-size: .95rem;
  }

  .contacto-encabezado h2 {
    font-size: 5rem;
  }

  .contacto-encabezado p {
    max-width: 750px;
    margin-top: 28px;
    font-size: 1.1rem;
    line-height: 1.85;
  }

  /* RECORRIDO */

  .recorrido-linea {
    height: 180px;
  }

  .linea-base,
  .linea-animada {
    stroke-width: 2.3;
  }

  /* PASOS */

  .pasos {
    gap: 55px;
  }

  .paso {
    padding: 0 22px;
  }

  .paso-numero {
    margin-bottom: 28px;
    font-size: .85rem;
  }

  /* ICONOS */

  .paso-icono {
    width: 100px;
    height: 100px;
    margin-bottom: 35px;
    border-radius: 28px;
  }

  .paso-icono svg {
    width: 40px;
    height: 40px;
  }

  /* TÍTULOS Y DESCRIPCIONES */

  .paso h3 {
    min-height: 65px;
    margin-bottom: 16px;
    font-size: 1.25rem;
    line-height: 1.4;
  }

  .paso p {
    min-height: 100px;
    margin-bottom: 24px;
    font-size: 1rem;
    line-height: 1.85;
  }

  /* ENLACES */

  .paso-enlace {
    font-size: .95rem;
  }

  /* WHATSAPP */

  .boton-whatsapp {
    max-width: 310px;
    gap: 18px;
    padding: 18px 22px;
    border-radius: 12px;
  }

  .boton-whatsapp .whatsapp-texto {
    font-size: .88rem;
    line-height: 1.6;
  }

  /* PIE DE CONTACTO */

  .contacto-footer {
    gap: 16px;
    margin-top: 110px;
    padding-top: 35px;
    font-size: 1rem;
  }

  .enlace-instagram {
    font-size: 1rem;
  }

}
/* ========================================
   PANTALLA 1440 × 2560
   AJUSTE DE ALTURA DE CONTACTO
======================================== */

@media (min-width: 1200px)
  and (max-width: 1600px)
  and (min-height: 2200px)
  and (orientation: portrait) {

  .proceso-contacto {
    height: fit-content !important;
    min-height: 0 !important;
    align-self: start !important;
    padding-top: 110px !important;
    padding-bottom: 55px !important;
  }

  .contacto-contenido {
    height: auto !important;
    min-height: 0 !important;
  }

}
</style>
