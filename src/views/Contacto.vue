
<template>
  <section id="contacto" ref="seccion" class="proceso-contacto">
    <div class="contacto-contenido">

      <header class="contacto-encabezado">
        <span class="contacto-etiqueta">ESTAMOS PARA AYUDARTE</span>

        <h2>
          Dar el primer paso
          <span>es muy sencillo.</span>
        </h2>

        <p>
          Conoce mis servicios, revisa la disponibilidad
          y pongámonos en contacto.
        </p>
      </header>

      <div class="recorrido">

        <!-- Trayectoria horizontal: escritorio -->
        <svg
          class="recorrido-linea linea-horizontal"
          viewBox="0 0 1000 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            class="linea-base"
            d="M 80 110 C 180 10, 320 10, 420 110 S 660 210, 760 110 S 900 10, 950 110"
          />
          <path
            ref="lineaHorizontal"
            class="linea-animada"
            d="M 80 110 C 180 10, 320 10, 420 110 S 660 210, 760 110 S 900 10, 950 110"
          />
        </svg>

        <!-- Trayectoria vertical: móviles -->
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

            <h3>Conoce mis servicios</h3>

            <p>
              Descubre cómo puedo ayudarte con tus necesidades contables.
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

            <h3>Consulta la disponibilidad</h3>

            <p>
              Revisa los periodos en los que puedo brindarte atención.
            </p>

            <a href="#disponibilidad" class="paso-enlace">
              Ver disponibilidad <span>↗</span>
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

            <h3>¿Tienes alguna duda?</h3>

            <p>
              Estoy aquí para orientarte. Escríbeme y platicamos.
            </p>

            <a href="#contacto-whatsapp" class="paso-enlace">
              Sigamos adelante <span>↓</span>
            </a>
          </article>

          <!-- PASO 4 -->
          <article class="paso paso-final">
            <span class="paso-numero">04</span>

            <div class="paso-icono icono-final">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5Z" />
                <path d="M9 9c.5 2 2 3.5 4 4l1-1 2 1-1 2c-4 0-7-3-7-7l2-1 1 2-1 1Z" />
              </svg>
            </div>

            <h3>¡Hablemos!</h3>

            <p>
              Comunícate directamente conmigo por WhatsApp.
            </p>

            <a
              id="contacto-whatsapp"
              :href="enlaceWhatsApp"
              target="_blank"
              rel="noopener noreferrer"
              class="boton-whatsapp"
            >
              <span>Escríbeme por WhatsApp</span>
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
  const numero = contacto.whatsapp.replace(/\D/g, '')

  return `https://wa.me/${numero}?text=${encodeURIComponent(
    'Hola Brenda, me gustaría recibir información sobre tus servicios.'
  )}`
})

let contextoAnimacion
let observador

onMounted(() => {
  const movimientoReducido = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (movimientoReducido) return

  contextoAnimacion = gsap.context(() => {

    const prepararLinea = (linea) => {
      if (!linea) return

      const longitud = linea.getTotalLength()

      gsap.set(linea, {
        strokeDasharray: longitud,
        strokeDashoffset: longitud
      })
    }

    prepararLinea(lineaHorizontal.value)
    prepararLinea(lineaVertical.value)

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

    const iniciarAnimacion = () => {
      const esMovil = window.matchMedia(
        '(max-width: 850px)'
      ).matches

      const linea = esMovil
        ? lineaVertical.value
        : lineaHorizontal.value

      // Línea que se dibuja y retrae continuamente
      if (linea) {
        const longitud = linea.getTotalLength()

        gsap.fromTo(
          linea,
          {
            strokeDashoffset: longitud
          },
          {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: 'power2.inOut',
            repeat: -1,
            repeatDelay: 0.6,
            yoyo: true
          }
        )
      }

      // Aparición del encabezado
      gsap.to('.contacto-encabezado > *', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out'
      })

      // Aparición de los pasos
      gsap.to('.paso', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.25
      })

      // Aparición del pie de sección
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
          iniciarAnimacion()
          observador.disconnect()
        }
      },
      {
        threshold: 0.15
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

/* ENCABEZADO */

.contacto-encabezado {
  max-width: 680px;
  margin: 0 auto 85px;
  text-align: center;
}

.contacto-etiqueta {
  display: inline-block;
  margin-bottom: 20px;
  color: #BF0000;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 3px;
}

.contacto-encabezado h2 {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.8rem, 5vw, 4.5rem);
  font-weight: 600;
  line-height: 1;
}

.contacto-encabezado h2 span {
  display: block;
  color: #BF0000;
}

.contacto-encabezado p {
  max-width: 510px;
  margin: 25px auto 0;
  color: #666666;
  font-size: 1rem;
  line-height: 1.8;
}

/* RECORRIDO */

.recorrido {
  position: relative;
}

.recorrido-linea {
  position: absolute;
  overflow: visible;
  pointer-events: none;
}

.linea-horizontal {
  top: 25px;
  left: 0;
  width: 100%;
  height: 220px;
}

.linea-vertical {
  display: none;
}

.linea-base,
.linea-animada {
  fill: none;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.linea-base {
  stroke: #E8DADA;
  stroke-dasharray: 5 9;
}

.linea-animada {
  stroke: #BF0000;
}

/* PASOS */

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
  color: #BF0000;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 2px;
}

.paso-icono {
  display: grid;
  width: 78px;
  height: 78px;
  margin-bottom: 28px;
  place-items: center;
  border: 1px solid #E8DADA;
  border-radius: 24px;
  background: #FFFFFF;
  box-shadow: 0 8px 25px rgba(90, 0, 0, 0.06);
  transition:
    transform 0.35s ease,
    background 0.35s ease;
}

.paso:hover .paso-icono {
  transform: translateY(-8px) rotate(-5deg);
  background: #FFF1F1;
}

.paso-icono svg {
  width: 31px;
  height: 31px;
  stroke: #BF0000;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.paso h3 {
  min-height: 52px;
  margin: 0 0 12px;
  font-family: 'Montserrat', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.5;
}

.paso p {
  min-height: 76px;
  margin: 0 0 18px;
  color: #666666;
  font-size: 0.88rem;
  line-height: 1.7;
}

.paso-enlace {
  color: #BF0000;
  font-size: 0.83rem;
  font-weight: 700;
  text-decoration: none;
  transition: color 0.25s ease;
}

.paso-enlace span {
  display: inline-block;
  margin-left: 5px;
  transition: transform 0.25s ease;
}

.paso-enlace:hover {
  color: #990000;
}

.paso-enlace:hover span {
  transform: translate(4px, -2px);
}

/* WHATSAPP */

.paso-final .paso-icono {
  border-color: #BF0000;
  background: #BF0000;
}

.paso-final .paso-icono svg {
  stroke: #FFFFFF;
}

.boton-whatsapp {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  width: 100%;
  max-width: 235px;
  padding: 14px 17px;
  border-radius: 10px;
  background: #BF0000;
  color: #FFFFFF;
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: none;
  transition:
    background 0.3s ease,
    transform 0.3s ease;
}

.boton-whatsapp:hover {
  transform: translateY(-3px);
  background: #990000;
}

/* INSTAGRAM */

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
  font-size: 0.9rem;
}

.enlace-instagram {
  color: #BF0000;
  font-weight: 700;
  text-decoration: none;
}

.enlace-instagram:hover {
  text-decoration: underline;
}

/* TABLET */

@media (max-width: 850px) {
  .pasos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 55px 30px;
  }

  .linea-horizontal {
    display: none;
  }

  .linea-vertical {
    display: block;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  .paso {
    padding: 0;
  }
}

/* MÓVIL */

@media (max-width: 520px) {
  .proceso-contacto {
    padding: 75px 6%;
  }

  .contacto-encabezado {
    margin-bottom: 55px;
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

  .linea-vertical {
    top: 0;
    left: 0;
    width: 65px;
    height: calc(100% - 20px);
  }

  .linea-vertical path {
    vector-effect: non-scaling-stroke;
  }

  .contacto-footer {
    flex-direction: column;
    text-align: center;
    margin-top: 55px;
  }
}

/* ACCESIBILIDAD */

@media (prefers-reduced-motion: reduce) {
  .paso-icono,
  .paso-enlace span,
  .boton-whatsapp {
    transition: none;
  }
}
</style>
