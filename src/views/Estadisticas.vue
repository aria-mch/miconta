<template>
  <section id="estadisticas" ref="seccion" class="seccion-estadisticas">

    <!-- FONDO DECORATIVO -->
    <div class="decoracion decoracion-uno"></div>
    <div class="decoracion decoracion-dos"></div>

    <div class="contenido-estadisticas">

      <!-- ========================================
           ENCABEZADO
      ======================================== -->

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

      <!-- ========================================
           ESTADÍSTICAS
      ======================================== -->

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

            <span class="contador" data-valor="298820">0</span>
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
            <span class="contador" data-valor="131257">0</span>
          </div>

          <p>
            Dinero devuelto a nuestros clientes.
          </p>

          <div class="trazo-secundario"></div>

        </article>

        <!-- CIFRA MÁS ALTA -->
        <article class="indicador-record">

          <div class="record-cabecera">
            <span>CIFRA DESTACADA</span>
            <span class="record-icono">↗</span>
          </div>

          <div class="record-contenido">

            <span class="record-titulo">
              CIFRA MÁS ALTA DEVUELTA
            </span>

            <div class="record-cifra">
              <span>$</span>
              <span class="contador" data-valor="47151">0</span>
            </div>

            <p>
              La devolución más alta obtenida para un cliente.
            </p>

          </div>

          <div class="record-linea"></div>

        </article>

      </div>

      <!-- ========================================
           CLIENTES INTEGRADOS
      ======================================== -->

      <div
        id="clientes"
        ref="seccionClientes"
        class="seccion-clientes"
      >

        <div class="contenido-clientes">

          <!-- ENCABEZADO DE CLIENTES -->
          <header class="encabezado-clientes">

            <span class="etiqueta-clientes">
              EXPERIENCIAS QUE NOS INSPIRAN
            </span>

            <h2>
              La confianza se construye<br />
              <span>con cada experiencia.</span>
            </h2>

            <p>
              Cada resultado representa el compromiso,
              la atención y la confianza de quienes
              nos permiten acompañarlos.
            </p>

          </header>

          <!-- GALERÍA -->
          <div class="galeria-clientes">

            <div class="galeria-ventana">

              <div class="galeria-pista">

                <!-- GRUPO ORIGINAL -->
                <div class="grupo-testimonios">

                  <article
                    v-for="cliente in testimonios"
                    :key="cliente.id"
                    class="tarjeta-cliente"
                  >

                    <div class="cliente-cabecera">
                      <span class="cliente-etiqueta">
                        {{ cliente.etiqueta }}
                      </span>

                      <span class="cliente-comillas">“</span>
                    </div>

                    <span class="cliente-categoria">
                      {{ cliente.servicio }}
                    </span>

                    <div class="cliente-resultado">

                      <span>{{ cliente.nota }}</span>

                      <strong>
                        <span class="signo-resultado">$</span>

                        <span
                          class="contador-resultado"
                          :data-valor="cliente.monto"
                        >0</span>

                        <span class="moneda-resultado">MXN</span>
                      </strong>

                    </div>

                    <p class="cliente-opinion">
                      {{ cliente.opinion }}
                    </p>

                    <div class="cliente-pie">

                      <div class="cliente-avatar">
                        <svg viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="8" r="4"/>
                          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>
                        </svg>
                      </div>

                      <div class="cliente-identidad">
                        <strong>{{ cliente.nombre }}</strong>
                        <span>{{ cliente.tipo }}</span>
                      </div>

                      <span class="cliente-verificado">
                        <svg viewBox="0 0 24 24" fill="none">
                          <path d="m5 12 4 4L19 6"/>
                        </svg>
                      </span>

                    </div>

                  </article>

                </div>

                <!-- GRUPO DUPLICADO PARA EL CARRUSEL -->
                <div
                  class="grupo-testimonios"
                  aria-hidden="true"
                >

                  <article
                    v-for="cliente in testimonios"
                    :key="`repetido-${cliente.id}`"
                    class="tarjeta-cliente"
                  >

                    <div class="cliente-cabecera">
                      <span class="cliente-etiqueta">
                        {{ cliente.etiqueta }}
                      </span>

                      <span class="cliente-comillas">“</span>
                    </div>

                    <span class="cliente-categoria">
                      {{ cliente.servicio }}
                    </span>

                    <div class="cliente-resultado">

                      <span>{{ cliente.nota }}</span>

                      <strong>
                        <span class="signo-resultado">$</span>

                        <span
                          class="contador-resultado"
                          :data-valor="cliente.monto"
                        >0</span>

                        <span class="moneda-resultado">MXN</span>
                      </strong>

                    </div>

                    <p class="cliente-opinion">
                      {{ cliente.opinion }}
                    </p>

                    <div class="cliente-pie">

                      <div class="cliente-avatar">
                        <svg viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="8" r="4"/>
                          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>
                        </svg>
                      </div>

                      <div class="cliente-identidad">
                        <strong>{{ cliente.nombre }}</strong>
                        <span>{{ cliente.tipo }}</span>
                      </div>

                      <span class="cliente-verificado">
                        <svg viewBox="0 0 24 24" fill="none">
                          <path d="m5 12 4 4L19 6"/>
                        </svg>
                      </span>

                    </div>

                  </article>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      <!-- ========================================
           CIERRE GENERAL
      ======================================== -->

      <div class="cierre-estadisticas">

        <span class="cierre-linea"></span>

        <p>
          Detrás de cada número, hay una persona que confía en nuestro trabajo.
        </p>

        <span class="cierre-linea"></span>

      </div>
    </div>
  
  </section>
<Sectores/>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import Sectores from '../components/Sectores.vue'
// ========================================
// REFERENCIAS
// ========================================

const seccion = ref(null)
const seccionClientes = ref(null)

// ========================================
// OBSERVADORES Y ANIMACIONES
// ========================================

let observador = null
let observadorClientes = null
let animacion = null

let animacionesContadores = []
const animacionesClientes = new Map()

// ========================================
// ELEMENTOS DE ESTADÍSTICAS
// ========================================

const elementosAnimados = [
  '.encabezado-estadisticas > *',
  '.indicador-principal',
  '.indicador-secundario',
  '.indicador-record',
  '.cierre-estadisticas'
]

const obtenerElementosAnimados = () => {
  if (!seccion.value) return []

  return elementosAnimados.flatMap((selector) => {
    return Array.from(
      seccion.value.querySelectorAll(selector)
    )
  })
}

// ========================================
// CONTADORES DE ESTADÍSTICAS
// ========================================

const animarContadores = () => {
  const contadores = seccion.value?.querySelectorAll(
    '.composicion-estadisticas .contador'
  )

  if (!contadores) return

  animacionesContadores.forEach((tween) => tween.kill())
  animacionesContadores = []

  contadores.forEach((elemento) => {
    elemento.textContent = '0'

    const valorFinal = Number(elemento.dataset.valor)
    const contador = { valor: 0 }

    const tween = gsap.to(contador, {
      valor: valorFinal,
      duration: 2,
      ease: 'power2.out',

      onUpdate: () => {
        elemento.textContent = Math.round(
          contador.valor
        ).toLocaleString('es-MX')
      }
    })

    animacionesContadores.push(tween)
  })
}

const reiniciarContadores = () => {
  animacionesContadores.forEach((tween) => tween.kill())
  animacionesContadores = []

  const contadores = seccion.value?.querySelectorAll(
    '.composicion-estadisticas .contador'
  )

  contadores?.forEach((elemento) => {
    elemento.textContent = '0'
  })
}

// ========================================
// ANIMACIÓN VISUAL DE ESTADÍSTICAS
// ========================================

const reiniciarAnimacion = () => {
  if (!animacion) return

  gsap.set(obtenerElementosAnimados(), {
    clearProps: 'opacity,transform'
  })

  animacion.restart()
  animarContadores()
}

// ========================================
// EXPERIENCIAS DE CLIENTES
// ========================================

const testimonios = [
  {
    id: 1,
    etiqueta: 'EXPERIENCIA 01',
    servicio: 'DEVOLUCIÓN DE ISR',
    nota: 'RESULTADO COMPARTIDO',
    monto: 47151,
    opinion: 'Contadora, ya revisé y me realizarán el depósito. Muchas gracias por todo su apoyo.',
    nombre: 'Cliente',
    tipo: 'Devolución de ISR · Cliente remoto'
  },
  {
    id: 2,
    etiqueta: 'EXPERIENCIA 02',
    servicio: 'DEVOLUCIÓN DE ISR',
    nota: 'RESULTADO COMPARTIDO',
    monto: 47151,
    opinion: 'Contadora, ya revisé y me realizarán el depósito. Muchas gracias por todo su apoyo.',
    nombre: 'Cliente',
    tipo: 'Devolución de ISR · Cliente remoto'
  },
  {
    id: 3,
    etiqueta: 'EXPERIENCIA 03',
    servicio: 'REGULARIZACIÓN FISCAL',
    nota: 'RESULTADO COMPARTIDO',
    monto: 18650,
    opinion: 'Contadora, ya revisé y me realizarán el depósito. Muchas gracias por todo su apoyo.',
    nombre: 'Cliente',
    tipo: 'Gestión fiscal'
  },
  {
    id: 4,
    etiqueta: 'EXPERIENCIA 04',
    servicio: 'TRÁMITES ANTE EL SAT',
    nota: 'RESULTADO COMPARTIDO',
    monto: 52900,
    opinion: 'Conta muchas gracias!! ya me hicieron la devolución.',
    nombre: '@Maru',
    tipo: 'Acompañamiento contable'
  }
]

// ========================================
// CONTADORES DE CLIENTES
// ========================================

const animarContadoresClientes = () => {
  const contadores = seccionClientes.value?.querySelectorAll(
    '.contador-resultado'
  )

  if (!contadores) return

  contadores.forEach((elemento) => {
    animacionesClientes.get(elemento)?.kill()

    const valorFinal = Number(elemento.dataset.valor)
    const contador = { valor: 0 }

    elemento.textContent = '0'

    const tween = gsap.to(contador, {
      valor: valorFinal,
      duration: 2,
      ease: 'power2.out',

      onUpdate: () => {
        elemento.textContent = Math.round(
          contador.valor
        ).toLocaleString('es-MX')
      },

      onComplete: () => {
        animacionesClientes.delete(elemento)
      }
    })

    animacionesClientes.set(elemento, tween)
  })
}

const reiniciarContadoresClientes = () => {
  const contadores = seccionClientes.value?.querySelectorAll(
    '.contador-resultado'
  )

  if (!contadores) return

  contadores.forEach((elemento) => {
    animacionesClientes.get(elemento)?.kill()
    animacionesClientes.delete(elemento)

    elemento.textContent = '0'
  })
}

// ========================================
// CICLO DE VIDA
// ========================================

onMounted(() => {
  const elemento = seccion.value
  const elementoClientes = seccionClientes.value

  if (!elemento || !elementoClientes) return

  const reducirMovimiento = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  // ACCESIBILIDAD
  if (reducirMovimiento) {

    elemento.querySelectorAll(
      '.composicion-estadisticas .contador'
    ).forEach((contador) => {
      contador.textContent = Number(
        contador.dataset.valor
      ).toLocaleString('es-MX')
    })

    elementoClientes.querySelectorAll(
      '.contador-resultado'
    ).forEach((contador) => {
      contador.textContent = Number(
        contador.dataset.valor
      ).toLocaleString('es-MX')
    })

    return
  }

  // ========================================
  // LÍNEA DE TIEMPO DE ESTADÍSTICAS
  // ========================================

  const encabezado = elemento.querySelectorAll(
    '.encabezado-estadisticas > *'
  )

  const principal = elemento.querySelector(
    '.indicador-principal'
  )

  const secundario = elemento.querySelector(
    '.indicador-secundario'
  )

  const record = elemento.querySelector(
    '.indicador-record'
  )

  const cierre = elemento.querySelector(
    '.cierre-estadisticas'
  )

  animacion = gsap.timeline({
    paused: true,
    defaults: {
      ease: 'power3.out'
    }
  })

  animacion
    .from(encabezado, {
      opacity: 0,
      y: 25,
      duration: 0.7,
      stagger: 0.15
    })

    .from(principal, {
      opacity: 0,
      y: 45,
      duration: 0.9
    }, '-=0.2')

    .from(secundario, {
      opacity: 0,
      x: 35,
      duration: 0.8
    }, '-=0.5')

    .from(record, {
      opacity: 0,
      y: 25,
      duration: 0.7
    }, '-=0.3')

    .from(cierre, {
      opacity: 0,
      duration: 0.7
    }, '-=0.2')

  // ========================================
  // OBSERVADOR DE ESTADÍSTICAS
  // ========================================

  observador = new IntersectionObserver(
    ([entrada]) => {

      if (entrada.isIntersecting) {
        reiniciarAnimacion()
      } else {
        animacion.pause(0)
        reiniciarContadores()

        gsap.set(obtenerElementosAnimados(), {
          clearProps: 'opacity,transform'
        })
      }

    },
    {
      threshold: 0.05
    }
  )

  observador.observe(elemento)

  // ========================================
  // OBSERVADOR DE CLIENTES
  // ========================================

  observadorClientes = new IntersectionObserver(
    ([entrada]) => {

      if (entrada.isIntersecting) {
        animarContadoresClientes()
      } else {
        reiniciarContadoresClientes()
      }

    },
    {
      threshold: 0.2
    }
  )

  observadorClientes.observe(elementoClientes)
})

// ========================================
// LIMPIEZA
// ========================================

onUnmounted(() => {

  if (observador) {
    observador.disconnect()
  }

  if (observadorClientes) {
    observadorClientes.disconnect()
  }

  if (animacion) {
    animacion.kill()
  }

  animacionesContadores.forEach((tween) => {
    tween.kill()
  })

  animacionesContadores = []

  animacionesClientes.forEach((tween) => {
    tween.kill()
  })

  animacionesClientes.clear()
})
</script>

<style scoped>

/* ========================================
   SECCIÓN GENERAL
======================================== */

.seccion-estadisticas {
  position: relative;
  overflow: hidden;
  width: 100%;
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

/* ========================================
   DECORACIÓN
======================================== */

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

/* ========================================
   ENCABEZADO ESTADÍSTICAS
======================================== */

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

/* ========================================
   COMPOSICIÓN
======================================== */

.composicion-estadisticas {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 28px;
  align-items: stretch;
}

/* ========================================
   INDICADOR PRINCIPAL
======================================== */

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
  border: 1px solid rgba(255, 255, 255, 0.45);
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
  color: rgba(255, 255, 255, 0.82);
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
  border: 1px solid rgba(255, 255, 255, 0.17);
  border-radius: 50%;
  transform: rotate(-25deg);
}

.linea-decorativa::before,
.linea-decorativa::after {
  position: absolute;
  content: '';
  border: 1px solid rgba(255, 255, 255, 0.13);
  border-radius: 50%;
}

.linea-decorativa::before {
  inset: 18px;
}

.linea-decorativa::after {
  inset: 38px;
}

/* ========================================
   INDICADOR SECUNDARIO
======================================== */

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

/* ========================================
   CIFRA MÁS ALTA DEVUELTA
======================================== */

.indicador-record {
  position: relative;
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  overflow: hidden;
  margin-top: 8px;
  padding: 30px 40px;
  border: 1px solid #E8DADA;
  border-radius: 5px 45px 5px 5px;
  background: #FAF7F7;
  transition: background 0.3s ease;
}

.indicador-record:hover {
  background: #FCEEEE;
}

.record-cabecera {
  display: flex;
  align-items: center;
  gap: 15px;
  color: #BF0000;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.record-icono {
  font-size: 1.6rem;
}

.record-contenido {
  text-align: right;
}

.record-titulo {
  display: block;
  margin-bottom: 5px;
  color: #666666;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.record-cifra {
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  gap: 4px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(2.5rem, 4vw, 3.8rem);
  font-weight: 700;
  letter-spacing: -0.06em;
  white-space: nowrap;
}

.record-cifra > span:first-child {
  font-size: 0.55em;
}

.record-contenido p {
  margin: 5px 0 0;
  color: #666666;
  font-size: 0.78rem;
}

.record-linea {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(
    90deg,
    #BF0000,
    #CC3535,
    transparent
  );
}

/* ========================================
   CIERRE ESTADÍSTICAS
======================================== */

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

/* ========================================
   CLIENTES INTEGRADOS
======================================== */

.seccion-clientes {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: auto;
  min-height: 0;
  margin: 0;
  padding: 85px 0 35px;
  background: #FFFFFF;
  color: #252525;
}

.contenido-clientes {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
}

/* ENCABEZADO CLIENTES */

.encabezado-clientes {
  max-width: 720px;
  margin: 0 auto 40px;
  padding: 0 25px;
  text-align: center;
}

.etiqueta-clientes {
  display: inline-block;
  margin-bottom: 18px;
  color: #777777;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.15em;
}

.encabezado-clientes h2 {
  margin: 0;
  color: #252525;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(3rem, 5.5vw, 4.5rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.encabezado-clientes h2 span {
  color: #BF0000;
  font-style: italic;
}

.encabezado-clientes p {
  max-width: 530px;
  margin: 18px auto 0;
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.88rem;
  line-height: 1.8;
}

/* ========================================
   GALERÍA
======================================== */

.galeria-clientes {
  position: relative;
  width: 100%;
}

.galeria-ventana {
  width: 100%;
  overflow: hidden;
}

.galeria-pista {
  display: flex;
  width: max-content;
  animation: desplazar-clientes 42s linear infinite;
}

.grupo-testimonios {
  display: flex;
  flex-shrink: 0;
  align-items: stretch;
  gap: 22px;
  padding-right: 22px;
}

/* MOVIMIENTO INFINITO */

@keyframes desplazar-clientes {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

/* PAUSA AL PASAR EL CURSOR */

.galeria-clientes:hover .galeria-pista {
  animation-play-state: paused;
}

/* ========================================
   TARJETAS
======================================== */

.tarjeta-cliente {
  display: flex;
  width: 350px;
  min-height: 295px;
  flex-direction: column;
  justify-content: space-between;
  padding: 30px;
  border: 1px solid #EEEEEE;
  border-top: 3px solid #BF0000;
  border-radius: 6px;
  background: #FFFFFF;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.025);
  transition: border-color 0.3s ease;
}

.tarjeta-cliente:hover {
  border-color: #CCCCCC;
  border-top-color: #BF0000;
}

/* CABECERA */

.cliente-cabecera {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cliente-etiqueta {
  color: #777777;
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.10em;
}

.cliente-comillas {
  color: #DDDDDD;
  font-family: 'Cormorant Garamond', serif;
  font-size: 3.2rem;
  line-height: 0.7;
}

/* CATEGORÍA */

.cliente-categoria {
  display: inline-block;
  align-self: flex-start;
  margin-top: 13px;
  padding: 7px 12px;
  border-radius: 3px;
  background: #BF0000;
  color: #FFFFFF;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.07em;
}

/* RESULTADO ECONÓMICO */

.cliente-resultado {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: 18px 0 13px;
}

.cliente-resultado > span {
  color: #888888;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.10em;
}

.cliente-resultado strong {
  display: flex;
  align-items: baseline;
  flex-wrap: nowrap;
  gap: 4px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 1.8rem;
  font-weight: 700;
  letter-spacing: -0.05em;
  white-space: nowrap;
}

.signo-resultado {
  font-size: 0.8em;
}

.contador-resultado {
  font-variant-numeric: tabular-nums;
}

.moneda-resultado {
  font-size: 0.48em;
  font-weight: 600;
  letter-spacing: 0;
}

/* OPINIÓN */

.cliente-opinion {
  margin: 0 0 25px;
  color: #555555;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.82rem;
  line-height: 1.8;
}

/* IDENTIDAD */

.cliente-pie {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px solid #EEEEEE;
}

.cliente-avatar {
  display: flex;
  width: 39px;
  height: 39px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #F5F5F5;
}

.cliente-avatar svg {
  width: 21px;
  height: 21px;
  stroke: #777777;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.cliente-identidad {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 4px;
}

.cliente-identidad strong {
  color: #333333;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
}

.cliente-identidad span {
  color: #888888;
  font-size: 0.67rem;
}

.cliente-verificado {
  display: flex;
  width: 25px;
  height: 25px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  border-radius: 50%;
  background: #F5F5F5;
}

.cliente-verificado svg {
  width: 14px;
  height: 14px;
  stroke: #777777;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* CIERRE CLIENTES */

.cierre-clientes {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 45px;
  padding: 0 20px;
}

.cierre-clientes p {
  margin: 0;
  color: #777777;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.3rem;
  font-style: italic;
  text-align: center;
}

.cierre-cliente-linea {
  width: 35px;
  height: 1px;
  flex-shrink: 0;
  background: #DDDDDD;
}

/* ========================================
   TABLET
======================================== */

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

  .indicador-record {
    padding: 28px;
  }

  .seccion-clientes {
    padding: 65px 0 30px;
  }

  .encabezado-clientes {
    margin-bottom: 35px;
  }

  .tarjeta-cliente {
    width: 310px;
    min-height: 285px;
    padding: 27px;
  }

  .galeria-pista {
    animation-duration: 36s;
  }

}

/* ========================================
   MÓVIL
======================================== */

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
    gap: 18px;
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

  .indicador-record {
    grid-column: auto;
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;
    padding: 27px 24px;
    border-top-right-radius: 45px;
  }

  .record-contenido {
    width: 100%;
    text-align: left;
  }

  .record-cifra {
    justify-content: flex-start;
    font-size: 3rem;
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

  /* CLIENTES MÓVIL */

  .seccion-clientes {
    padding: 55px 0 25px;
  }

  .encabezado-clientes {
    margin-bottom: 30px;
    padding: 0 7%;
  }

  .encabezado-clientes h2 {
    font-size: 2.8rem;
  }

  .encabezado-clientes p {
    font-size: 0.82rem;
  }

  .tarjeta-cliente {
    width: 285px;
    min-height: 280px;
    padding: 24px;
  }

  .grupo-testimonios {
    gap: 16px;
    padding-right: 16px;
  }

  .galeria-pista {
    animation-duration: 32s;
  }

  .cliente-resultado strong {
    font-size: 1.65rem;
  }

  .cierre-clientes {
    gap: 12px;
    margin-top: 35px;
  }

  .cierre-clientes p {
    font-size: 1.15rem;
  }

  .cierre-cliente-linea {
    width: 20px;
  }

}

/* ========================================
   ACCESIBILIDAD
======================================== */

@media (prefers-reduced-motion: reduce) {

  .indicador-record {
    transition: none;
  }

  .galeria-pista {
    animation: none;
  }

  .tarjeta-cliente {
    transition: none;
  }

}

</style>
