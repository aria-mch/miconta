
<template>
  <section id="estadisticas" ref="seccion" class="seccion-estadisticas">

    <!-- FONDO DECORATIVO -->
    <div class="decoracion decoracion-uno"></div>
    <div class="decoracion decoracion-dos"></div>

    <div class="contenido-estadisticas">

      <!-- ENCABEZADO -->
      <header class="encabezado-estadisticas">
        <span class="etiqueta-estadisticas">
          RESULTADOS QUE CUENTAN
        </span>

        <h2>
          Nuestro trabajo,<br />
          <span>en números.</span>
        </h2>

        <p>
          Cada cifra representa el compromiso y la atención
          que ponemos en acompañar a nuestros clientes.
        </p>
      </header>

      <!-- INDICADORES PRINCIPALES -->
      <div class="composicion-estadisticas">

        <!-- ISR 2025 -->
        <article class="indicador-principal">
          <div class="indicador-superior">
            <span class="indicador-etiqueta">
              DEVOLUCIONES DE ISR
            </span>
            <span class="indicador-periodo">2025</span>
          </div>

          <div class="indicador-cifra">
            <span class="signo-peso">$</span>
            <span
              class="contador"
              data-valor="298820"
            >0</span>
          </div>

          <div class="indicador-pie">
            <span>Dinero devuelto a nuestros clientes</span>
            <span class="simbolo-grafico">↗</span>
          </div>

          <div class="linea-decorativa"></div>
        </article>

        <!-- ISR 2024 -->
        <article class="indicador-secundario">
          <div class="indicador-secundario-cabecera">
            <span>DEVOLUCIONES DE ISR</span>
            <span>2024</span>
          </div>

          <div class="indicador-secundario-cifra">
            <span>$</span>
            <span
              class="contador"
              data-valor="131257"
            >0</span>
          </div>

          <p>
            Dinero devuelto a nuestros clientes.
          </p>

          <div class="trazo-secundario"></div>
        </article>

        <!-- INDICADORES COMPLEMENTARIOS -->
        <div class="indicadores-complementarios">

          <article class="indicador-complementario">
            <span class="numero-indicador">03</span>
            <div>
              <h3>Atención mensual</h3>
              <p>Personas atendidas en promedio al mes.</p>
              <span class="dato-pendiente">Dato por confirmar</span>
            </div>
            <span class="flecha-indicador">↗</span>
          </article>

          <article class="indicador-complementario">
            <span class="numero-indicador">04</span>
            <div>
              <h3>Gestiones realizadas</h3>
              <p>Trámites y procesos atendidos.</p>
              <span class="dato-pendiente">Dato por confirmar</span>
            </div>
            <span class="flecha-indicador">↗</span>
          </article>

          <article class="indicador-complementario">
            <span class="numero-indicador">05</span>
            <div>
              <h3>Clientes acompañados</h3>
              <p>Personas y negocios que han confiado en nosotros.</p>
              <span class="dato-pendiente">Dato por confirmar</span>
            </div>
            <span class="flecha-indicador">↗</span>
          </article>

        </div>
      </div>

      <div class="cierre-estadisticas">
        <span class="cierre-linea"></span>
        <p>Detrás de cada número, hay una persona que confía en nuestro trabajo.</p>
        <span class="cierre-linea"></span>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const seccion = ref(null)

let observador = null
let animacion = null

const animarContadores = () => {
  const contadores = seccion.value?.querySelectorAll('.contador')

  if (!contadores) return

  contadores.forEach((elemento) => {
    const valorFinal = Number(elemento.dataset.valor)

    const contador = { valor: 0 }

    gsap.to(contador, {
      valor: valorFinal,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        elemento.textContent = Math.round(contador.valor).toLocaleString('es-MX')
      }
    })
  })
}

onMounted(() => {
  const elemento = seccion.value
  if (!elemento) return

  const reducirMovimiento = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducirMovimiento) {
    elemento.querySelectorAll('.contador').forEach((contador) => {
      contador.textContent = Number(contador.dataset.valor).toLocaleString('es-MX')
    })
    return
  }

  animacion = gsap.timeline({
    paused: true,
    defaults: {
      ease: 'power3.out'
    }
  })

  animacion
    .from('.encabezado-estadisticas > *', {
      opacity: 0,
      y: 25,
      duration: 0.7,
      stagger: 0.15
    })
    .from('.indicador-principal', {
      opacity: 0,
      y: 45,
      duration: 0.9
    }, '-=0.2')
    .from('.indicador-secundario', {
      opacity: 0,
      x: 35,
      duration: 0.8
    }, '-=0.5')
    .from('.indicador-complementario', {
      opacity: 0,
      y: 25,
      duration: 0.6,
      stagger: 0.15
    }, '-=0.3')
    .from('.cierre-estadisticas', {
      opacity: 0,
      duration: 0.7
    }, '-=0.2')

  observador = new IntersectionObserver(
    ([entrada]) => {
      if (entrada.isIntersecting) {
        animacion.restart()
        animarContadores()
      } else {
        animacion.pause(0)

        elemento.querySelectorAll('.contador').forEach((contador) => {
          contador.textContent = '0'
        })
      }
    },
    { threshold: 0.2 }
  )

  observador.observe(elemento)
})

onUnmounted(() => {
  if (observador) observador.disconnect()
  if (animacion) animacion.kill()
  gsap.killTweensOf('*')
})
</script>

<style scoped>
.seccion-estadisticas {
  position: relative;
  overflow: hidden;
  padding: 115px 7%;
  background: #FFFFFF;
  color: #252525;
  isolation: isolate;
}

.contenido-estadisticas {
  position: relative;
  z-index: 2;
  max-width: 1250px;
  margin: 0 auto;
}

/* DECORACIÓN */

.decoracion {
  position: absolute;
  z-index: -1;
  pointer-events: none;
  border-radius: 50%;
}

.decoracion-uno {
  width: 520px;
  height: 520px;
  top: -240px;
  right: -180px;
  border: 1px solid rgba(191, 0, 0, 0.08);
}

.decoracion-dos {
  width: 360px;
  height: 360px;
  bottom: -210px;
  left: -130px;
  background: radial-gradient(
    circle,
    rgba(191, 0, 0, 0.055),
    transparent 70%
  );
}

/* ENCABEZADO */

.encabezado-estadisticas {
  max-width: 650px;
  margin-bottom: 65px;
}

.etiqueta-estadisticas {
  display: inline-block;
  margin-bottom: 18px;
  color: #BF0000;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
}

.encabezado-estadisticas h2 {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(3.3rem, 6vw, 5.4rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.045em;
}

.encabezado-estadisticas h2 span {
  color: #BF0000;
  font-style: italic;
}

.encabezado-estadisticas p {
  max-width: 470px;
  margin-top: 23px;
  color: #666666;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.96rem;
  line-height: 1.9;
}

/* COMPOSICIÓN */

.composicion-estadisticas {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 28px;
  align-items: stretch;
}

/* INDICADOR PRINCIPAL */

.indicador-principal {
  position: relative;
  display: flex;
  min-height: 310px;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  padding: 38px 42px;
  border-radius: 5px 85px 5px 5px;
  background: #BF0000;
  color: #FFFFFF;
}

.indicador-superior,
.indicador-pie {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.indicador-etiqueta {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
}

.indicador-periodo {
  padding: 7px 13px;
  border: 1px solid rgba(255,255,255,0.45);
  border-radius: 30px;
  font-size: 0.78rem;
}

.indicador-cifra {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin: 25px 0;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(2.8rem, 5.5vw, 5.2rem);
  font-weight: 700;
  letter-spacing: -0.065em;
  white-space: nowrap;
}

.signo-peso {
  font-size: 0.55em;
  font-weight: 500;
}

.indicador-pie {
  color: rgba(255,255,255,0.82);
  font-size: 0.82rem;
}

.simbolo-grafico {
  font-size: 2rem;
}

.linea-decorativa {
  position: absolute;
  right: -40px;
  bottom: -95px;
  width: 260px;
  height: 190px;
  border: 1px solid rgba(255,255,255,0.17);
  border-radius: 50%;
  transform: rotate(-25deg);
}

.linea-decorativa::before,
.linea-decorativa::after {
  position: absolute;
  content: '';
  border: 1px solid rgba(255,255,255,0.13);
  border-radius: 50%;
}

.linea-decorativa::before {
  inset: 18px;
}

.linea-decorativa::after {
  inset: 38px;
}

/* INDICADOR SECUNDARIO */

.indicador-secundario {
  position: relative;
  display: flex;
  min-height: 310px;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  padding: 35px;
  border: 1px solid #E8DADA;
  border-radius: 85px 5px 5px 5px;
  background: #FAF7F7;
}

.indicador-secundario-cabecera {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  color: #BF0000;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.indicador-secundario-cifra {
  display: flex;
  align-items: baseline;
  gap: 4px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(2.3rem, 4vw, 3.8rem);
  font-weight: 700;
  letter-spacing: -0.065em;
  white-space: nowrap;
}

.indicador-secundario-cifra > span:first-child {
  font-size: 0.55em;
}

.indicador-secundario p {
  max-width: 240px;
  color: #666666;
  font-size: 0.83rem;
  line-height: 1.7;
}

.trazo-secundario {
  width: 100%;
  height: 4px;
  margin-top: 10px;
  border-radius: 10px;
  background: linear-gradient(
    90deg,
    #BF0000 0%,
    #CC3535 55%,
    transparent 100%
  );
}

/* TRES INDICADORES COMPLEMENTARIOS */

.indicadores-complementarios {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0;
  margin-top: 25px;
  border-top: 1px solid #E8DADA;
  border-bottom: 1px solid #E8DADA;
}

.indicador-complementario {
  position: relative;
  display: flex;
  min-height: 175px;
  align-items: flex-start;
  gap: 18px;
  padding: 30px 22px;
  transition: background 0.3s ease;
}

.indicador-complementario + .indicador-complementario {
  border-left: 1px solid #E8DADA;
}

.indicador-complementario:hover {
  background: #FAF7F7;
}

.numero-indicador {
  color: #BF0000;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.6rem;
  font-weight: 600;
}

.indicador-complementario h3 {
  margin: 3px 0 9px;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
}

.indicador-complementario p {
  margin: 0 0 12px;
  color: #666666;
  font-size: 0.78rem;
  line-height: 1.7;
}

.dato-pendiente {
  color: #BF0000;
  font-size: 0.69rem;
  font-weight: 600;
}

.flecha-indicador {
  margin-left: auto;
  color: #BF0000;
  font-size: 1.3rem;
  transition: transform 0.3s ease;
}

.indicador-complementario:hover .flecha-indicador {
  transform: translate(4px, -4px);
}

/* CIERRE */

.cierre-estadisticas {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 55px;
}

.cierre-estadisticas p {
  margin: 0;
  color: #666666;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.35rem;
  font-style: italic;
  text-align: center;
}

.cierre-linea {
  width: 45px;
  height: 1px;
  background: #BF0000;
}

/* TABLET */

@media (max-width: 850px) {
  .seccion-estadisticas {
    padding: 90px 6%;
  }

  .composicion-estadisticas {
    grid-template-columns: 1fr 0.85fr;
    gap: 18px;
  }

  .indicador-principal {
    padding: 30px;
  }

  .indicador-secundario {
    padding: 28px;
  }

  .indicadores-complementarios {
    grid-template-columns: 1fr;
  }

  .indicador-complementario {
    min-height: auto;
    padding: 23px 12px;
  }

  .indicador-complementario + .indicador-complementario {
    border-top: 1px solid #E8DADA;
    border-left: none;
  }
}

/* MÓVIL */

@media (max-width: 600px) {
  .seccion-estadisticas {
    padding: 75px 6%;
  }

  .encabezado-estadisticas {
    margin-bottom: 42px;
  }

  .encabezado-estadisticas h2 {
    font-size: 3.5rem;
  }

  .composicion-estadisticas {
    grid-template-columns: 1fr;
  }

  .indicador-principal {
    min-height: 260px;
    padding: 28px 24px;
    border-top-right-radius: 65px;
  }

  .indicador-cifra {
    font-size: clamp(2.8rem, 12vw, 4rem);
  }

  .indicador-secundario {
    min-height: 230px;
    padding: 28px 24px;
    border-top-left-radius: 65px;
  }

  .indicador-secundario-cifra {
    font-size: 3.3rem;
  }

  .indicadores-complementarios {
    margin-top: 12px;
  }

  .indicador-complementario {
    padding: 23px 5px;
  }

  .cierre-estadisticas {
    gap: 12px;
    margin-top: 38px;
  }

  .cierre-estadisticas p {
    font-size: 1.15rem;
  }

  .cierre-linea {
    width: 20px;
    flex-shrink: 0;
  }
}
</style>
