
<template>
  <section id="estadisticas" ref="seccion" class="seccion-estadisticas">
    <div class="decoracion decoracion-uno"></div>
    <div class="decoracion decoracion-dos"></div>

    <div class="contenido-estadisticas">
      <header class="encabezado-estadisticas">
        <span class="etiqueta-estadisticas">RESULTADOS QUE CUENTAN</span>
        <h2>Nuestro trabajo,<br /><span>en números.</span></h2>
        <p>
          Cada cifra representa el compromiso y la atención
          que ponemos en acompañar a nuestros clientes.
        </p>
      </header>

      <!-- ESTADÍSTICAS -->
      <div class="composicion-estadisticas">
        <article class="indicador-principal">
          <div class="indicador-superior">
            <span class="indicador-etiqueta">DEVOLUCIONES DE ISR</span>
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

        <article class="indicador-secundario">
          <div class="indicador-secundario-cabecera">
            <span>DEVOLUCIONES DE ISR</span>
            <span>2024</span>
          </div>

          <div class="indicador-secundario-cifra">
            <span>$</span>
            <span class="contador" data-valor="131257">0</span>
          </div>

          <p>Dinero devuelto a nuestros clientes.</p>
          <div class="trazo-secundario"></div>
        </article>

        <article class="indicador-record">
          <div class="record-cabecera">
            <span>CIFRA DESTACADA</span>
            <span class="record-icono">↗</span>
          </div>

          <div class="record-contenido">
            <span class="record-titulo">CIFRA MÁS ALTA DEVUELTA</span>
            <div class="record-cifra">
              <span>$</span>
              <span class="contador" data-valor="47151">0</span>
            </div>
            <p>La devolución más alta obtenida para un cliente.</p>
          </div>
          <div class="record-linea"></div>
        </article>
      </div>

      <!-- EXPERIENCIAS DE CLIENTES -->
      <div
        id="clientes"
        ref="seccionClientes"
        class="seccion-clientes"
      >
        <div class="contenido-clientes">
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
                    <!-- CABECERA DE PUBLICACIÓN -->
                    <div class="publicacion-cabecera">
                      <div class="publicacion-perfil">
                        <div class="publicacion-avatar">
                          <img :src="logoSitio" alt="Mi Conta Brenda" />
                        </div>

                        <div class="publicacion-identidad">
                          <strong>#MicontaBrenda</strong>
                          <span>C.P. BRENDA GARCÍA</span>
                        </div>
                      </div>

                      <span class="publicacion-menu">···</span>
                    </div>

                    <!-- IMAGEN / RESULTADO -->
                    <div class="publicacion-imagen">
                      <div class="imagen-fondo">
                        <span class="imagen-etiqueta">
                          {{ cliente.etiqueta }}
                        </span>

                        <div class="imagen-centro">
                          <span class="imagen-superior">
                            {{ cliente.nota }}
                          </span>

                          <div class="imagen-monto">
                            <span>$</span>
                            <strong
                              class="contador-resultado"
                              :data-valor="cliente.monto"
                            >0</strong>
                          </div>

                          <span class="imagen-moneda">MXN</span>
                          <span class="imagen-linea"></span>
                          <span class="imagen-servicio">
                            {{ cliente.servicio }}
                          </span>
                        </div>

                        
                      </div>
                    </div>

                    <!-- ACCIONES SOCIALES -->
                    <div class="publicacion-acciones">
                      <div class="acciones-izquierda">
                        <!-- Me gusta -->
                        <svg
                          class="icono-corazon"
                          viewBox="0 0 24 24"
                          aria-label="Me gusta"
                        >
                          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                        </svg>

                        <!-- Comentarios -->
                        <svg
                          class="icono-comentario"
                          viewBox="0 0 24 24"
                          aria-label="Comentarios"
                        >
                          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z" />
                        </svg>

                        <!-- Compartir -->
                        <svg
                          class="icono-compartir"
                          viewBox="0 0 24 24"
                          aria-label="Compartir"
                        >
                          <path d="m22 2-7 20-4-9-9-4Z" />
                          <path d="M22 2 11 13" />
                        </svg>
                      </div>

                      <!-- Guardar -->
                      <svg
                        class="icono-guardar"
                        viewBox="0 0 24 24"
                        aria-label="Guardar"
                      >
                        <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4Z" />
                      </svg>
                    </div>

                    <!-- TEXTO DE PUBLICACIÓN -->
                    <div class="publicacion-me-gusta">
                      <strong>mi_conta_brenda</strong>
                      y otros
                    </div>

                    <div class="publicacion-contenido">
                      <p class="publicacion-opinion">
                        <strong>{{ cliente.nombre }}</strong>
                        {{ cliente.opinion }}
                      </p>
                      <span class="publicacion-fecha">
                        EXPERIENCIA COMPARTIDA
                      </span>
                    </div>
                  </article>
                </div>

                <!-- GRUPO DUPLICADO PARA EL CARRUSEL INFINITO -->
                <div
                  class="grupo-testimonios"
                  aria-hidden="true"
                >
                  <article
                    v-for="cliente in testimonios"
                    :key="`repetido-${cliente.id}`"
                    class="tarjeta-cliente"
                  >
                    <div class="publicacion-cabecera">
                      <div class="publicacion-perfil">
                        <div class="publicacion-avatar">
                          <img :src="logoSitio" alt="Mi Conta Brenda" />
                        </div>

                        <div class="publicacion-identidad">
                          <strong>micontabrenda</strong>
                          <span></span>
                        </div>
                      </div>

                      <span class="publicacion-menu">···</span>
                    </div>

                    <div class="publicacion-imagen">
                      <div class="imagen-fondo">
                        <span class="imagen-etiqueta">
                          {{ cliente.etiqueta }}
                        </span>

                        <div class="imagen-centro">
                          <span class="imagen-superior">
                            {{ cliente.nota }}
                          </span>

                          <div class="imagen-monto">
                            <span>$</span>
                            <strong
                              class="contador-resultado"
                              :data-valor="cliente.monto"
                            >0</strong>
                          </div>

                          <span class="imagen-moneda">MXN</span>
                          <span class="imagen-linea"></span>
                          <span class="imagen-servicio">
                            {{ cliente.servicio }}
                          </span>
                        </div>

                        <span class="imagen-firma">
                          
                        </span>
                      </div>
                    </div>

                    <div class="publicacion-acciones">
                      <div class="acciones-izquierda">
                        <svg
                          class="icono-corazon"
                          viewBox="0 0 24 24"
                          aria-label="Me gusta"
                        >
                          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                        </svg>

                        <svg
                          class="icono-comentario"
                          viewBox="0 0 24 24"
                          aria-label="Comentarios"
                        >
                          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z" />
                        </svg>

                        <svg
                          class="icono-compartir"
                          viewBox="0 0 24 24"
                          aria-label="Compartir"
                        >
                          <path d="m22 2-7 20-4-9-9-4Z" />
                          <path d="M22 2 11 13" />
                        </svg>
                      </div>

                      <svg
                        class="icono-guardar"
                        viewBox="0 0 24 24"
                        aria-label="Guardar"
                      >
                        <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4Z" />
                      </svg>
                    </div>

                    <div class="publicacion-me-gusta">
                      <strong>Mi Conta Brenda</strong>
                      y otros
                    </div>

                    <div class="publicacion-contenido">
                      <p class="publicacion-opinion">
                        <strong>{{ cliente.nombre }}</strong>
                        {{ cliente.opinion }}
                      </p>
                      <span class="publicacion-fecha">
                        EXPERIENCIA COMPARTIDA
                      </span>
                    </div>
                  </article>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CIERRE -->
      <div class="cierre-estadisticas">
        <span class="cierre-linea"></span>
        <p>
          Detrás de cada número, hay una persona que confía en nuestro trabajo.
        </p>
        <span class="cierre-linea"></span>
      </div>
    </div>
  </section>

  <Sectores />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import Sectores from '../components/Sectores.vue'
import logoSitio from '../assets/images/logo-sitio.png'

const seccion = ref(null)
const seccionClientes = ref(null)

let observador = null
let observadorClientes = null
let animacion = null

let animacionesContadores = []
const animacionesClientes = new Map()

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
    return Array.from(seccion.value.querySelectorAll(selector))
  })
}

// CONTADORES DE ESTADÍSTICAS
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

const reiniciarAnimacion = () => {
  if (!animacion) return

  gsap.set(obtenerElementosAnimados(), {
    clearProps: 'opacity,transform'
  })

  animacion.restart()
  animarContadores()
}

// TESTIMONIOS
const testimonios = [
  {
    id: 1,
    etiqueta: 'DESTACADOS 01',
    servicio: 'DEVOLUCIÓN DE ISR',
    nota: 'DINERO DEVUELTO',
    monto: 47151,
    opinion: 'Contadora, ya cheque y me lo depositaron 😊. Muchas gracias por todo su apoyo.',
    nombre: 'Cliente',
    tipo: 'Devolución de ISR · Cliente remoto'
  },
  {
    id: 2,
    etiqueta: 'DESTACADOS 02',
    servicio: 'DEVOLUCIÓN DE ISR',
    nota: 'DINERO DEVUELTO',
    monto: 32228,
    opinion: 'Hola Bren, buen día. Solo quería avisarte que ya me depositaron lo del SAT. Muchas gracias por todo',
    nombre: 'Cliente',
    tipo: 'Devolución de ISR · Cliente remoto'
  },
  {
    id:3,
    etiqueta: 'DESTACADOS 03',
    servicio: 'DEVOLUCIÓN DE ISR',
    nota: 'DINERO DEVUELTO',
    monto: 36829,
    opinion: 'Hola Brenda!, Ooye para avisarte que ya me llego el pago del SAT 🙂 muchas graciaaas.',
    nombre: 'Cliente',
    tipo: 'Acompañamiento contable'
  },
  {
    id: 4,
    etiqueta: 'DESTACADOS 04',
    servicio: 'DEVOLUCIÓN DE ISR',
    nota: 'DINERO DEVUELTO',
    monto: 18118,
    opinion: 'Acabo de entrar y ya está el deposito 💸. Muchas gracias 😊 por tu apoyo, atención y seguimiento.',
    nombre: 'Cliente',
    tipo: 'Gestión fiscal · Cliente remoto'
  },
  {
    id: 5,
    etiqueta: 'DESTACADOS 05',
    servicio: 'DEVOLUCIÓN DE ISR',
    nota: 'DINERO DEVUELTO',
    monto: 12431,
    opinion: 'Conta buen día 🌞. Nos despertamos con la excelente noticia de la notificación del depósito por parte de hacienda 👏. Muchas gracias por su apoyo en este proceso. Saludos',
    nombre: 'Cliente',
    tipo: 'Devolución de ISR · Cliente presencial'
  },
  {
    id: 6,
    etiqueta: 'DESTACADOS 06',
    servicio: 'DEVOLUCIÓN DE ISR',
    nota: 'DINERO DEVUELTO',
    monto: 10827,
    opinion: 'Hola Lic. Brenda. Buenas tardes contadora! Solo para agradecerle su excelente servicio, ya me deposito el SAT muy amable 🙂🙏',
    nombre: 'Cliente',
    tipo: 'Devolución de ISR · Cliente presencial'
  }
]

// CONTADORES DE CLIENTES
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

// CICLO DE VIDA
onMounted(() => {
  const elemento = seccion.value
  const elementoClientes = seccionClientes.value

  if (!elemento || !elementoClientes) return

  const reducirMovimiento = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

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

  const encabezado = elemento.querySelectorAll(
    '.encabezado-estadisticas > *'
  )

  const principal = elemento.querySelector('.indicador-principal')
  const secundario = elemento.querySelector('.indicador-secundario')
  const record = elemento.querySelector('.indicador-record')
  const cierre = elemento.querySelector('.cierre-estadisticas')

  animacion = gsap.timeline({
    paused: true,
    defaults: { ease: 'power3.out' }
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
    { threshold: 0.05 }
  )

  observador.observe(elemento)

  observadorClientes = new IntersectionObserver(
    ([entrada]) => {
      if (entrada.isIntersecting) {
        animarContadoresClientes()
      } else {
        reiniciarContadoresClientes()
      }
    },
    { threshold: 0.2 }
  )

  observadorClientes.observe(elementoClientes)
})

// LIMPIEZA
onUnmounted(() => {
  if (observador) observador.disconnect()
  if (observadorClientes) observadorClientes.disconnect()
  if (animacion) animacion.kill()

  animacionesContadores.forEach((tween) => tween.kill())
  animacionesContadores = []

  animacionesClientes.forEach((tween) => tween.kill())
  animacionesClientes.clear()
})
</script>

<style scoped>
/* SECCIÓN GENERAL */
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
  background: transparent;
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
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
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

/* COMPOSICIÓN DE ESTADÍSTICAS */
.composicion-estadisticas {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 28px;
  align-items: stretch;
}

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

/* CIFRA DESTACADA */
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
  background: linear-gradient(90deg, #BF0000, #CC3535, transparent);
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

/* EXPERIENCIAS */
.seccion-clientes {
  position: relative;
  overflow: hidden;
  width: 100%;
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
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: clamp(2.7rem, 4.2vw, 3.4rem);
  font-weight: 600;
  line-height: 1.08;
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

/* CARRUSEL */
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

@keyframes desplazar-clientes {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.galeria-clientes:hover .galeria-pista {
  animation-play-state: paused;
}

/* TARJETAS */
.tarjeta-cliente {
  display: flex;
  width: 350px;
  flex-shrink: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #E8E8E8;
  border-radius: 13px;
  background: #FFFFFF;
  box-shadow: 0 3px 16px rgba(0, 0, 0, 0.055);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.tarjeta-cliente:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.10);
}

/* CABECERA DE PUBLICACIÓN */
.publicacion-cabecera {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 15px;
}

.publicacion-perfil {
  display: flex;
  align-items: center;
  gap: 10px;
}
.publicacion-avatar {
  display: flex;
  width: 39px;
  height: 39px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 2px solid #BF0000;
  border-radius: 50%;
  background: #FFFFFF;
}

.publicacion-avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 3px;
}
.publicacion-identidad {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.publicacion-identidad strong {
  color: #262626;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.73rem;
  font-weight: 700;
}

.publicacion-identidad span {
  color: #888888;
  font-size: 0.62rem;
}

.publicacion-menu {
  color: #333333;
  font-size: 1.7rem;
  font-weight: 700;
  line-height: 1;
}

/* IMAGEN PRINCIPAL DE LA PUBLICACIÓN */
.publicacion-imagen {
  width: 100%;
  padding: 0 12px;
}

.imagen-fondo {
  position: relative;
  display: flex;
  min-height: 235px;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;
  padding: 19px 15px;
  background:
    radial-gradient(
      circle at 85% 15%,
      rgba(191, 0, 0, 0.035),
      transparent 35%
    ),
    linear-gradient(
      145deg,
      #FFFFFF 0%,
      #FDFBFB 65%,
      #FAF7F7 100%
    );
}

.imagen-fondo::before,
.imagen-fondo::after {
  position: absolute;
  width: 190px;
  height: 190px;
  content: '';
  border: 1px solid rgba(191, 0, 0, 0.12);
  border-radius: 50%;
  pointer-events: none;
}

.imagen-fondo::before {
  top: -110px;
  right: -75px;
}

.imagen-fondo::after {
  bottom: -130px;
  left: -90px;
  width: 230px;
  height: 230px;
}

.imagen-etiqueta {
  z-index: 1;
  align-self: flex-start;
  color: #A71919;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.59rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.imagen-centro {
  z-index: 1;
  display: flex;
  width: 100%;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  padding: 12px 0;
}

.imagen-superior {
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.57rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-align: center;
}

.imagen-monto {
  display: flex;
  align-items: baseline;
  gap: 3px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
}

.imagen-monto > span {
  font-size: 1.4rem;
  font-weight: 500;
}

.imagen-monto strong {
  font-size: clamp(2rem, 4vw, 2.55rem);
  font-weight: 700;
  letter-spacing: -0.07em;
  font-variant-numeric: tabular-nums;
}

.imagen-moneda {
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.65rem;
  letter-spacing: 0.2em;
}

.imagen-linea {
  width: 48px;
  height: 2px;
  margin: 5px 0;
  background: #BF0000;
}

.imagen-servicio {
  color: #555555;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.63rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-align: center;
}

.imagen-firma {
  z-index: 1;
  align-self: flex-end;
  color: #8B7777;
  font-family: 'Cormorant Garamond', serif;
  font-size: 0.9rem;
  font-style: italic;
}

/* ACCIONES SOCIALES */
.publicacion-acciones {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px 7px;
}

.acciones-izquierda {
  display: flex;
  align-items: center;
  gap: 17px;
}

.publicacion-acciones svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: #262626;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.25s ease;
}

.publicacion-acciones .icono-corazon {
  fill: #BF0000;
  stroke: #BF0000;
}

.publicacion-acciones .icono-corazon:hover {
  transform: scale(1.16);
}

.publicacion-acciones .icono-comentario:hover,
.publicacion-acciones .icono-compartir:hover,
.publicacion-acciones .icono-guardar:hover {
  transform: translateY(-3px);
}

.publicacion-acciones .icono-guardar {
  width: 23px;
  height: 23px;
}

/* TEXTO DE LA PUBLICACIÓN */
.publicacion-me-gusta {
  padding: 3px 16px 8px;
  color: #262626;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.66rem;
}

.publicacion-me-gusta strong {
  font-weight: 700;
}

.publicacion-contenido {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 2px 16px 17px;
}

.publicacion-opinion {
  margin: 0;
  color: #444444;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.72rem;
  line-height: 1.7;
}

.publicacion-opinion strong {
  margin-right: 4px;
  color: #262626;
  font-weight: 700;
}

.publicacion-detalle {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 2px;
}

.publicacion-categoria {
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.publicacion-tipo {
  color: #888888;
  font-size: 0.62rem;
}

.publicacion-comentarios {
  color: #999999;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.62rem;
}

.publicacion-fecha {
  margin-top: 2px;
  color: #AAAAAA;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.53rem;
  letter-spacing: 0.12em;
}

/* =========================================
   PANTALLAS AMPLIAS
   ========================================= */

@media (min-width: 1800px) {

  .seccion-estadisticas {
    padding: 125px 7% 100px;
  }

  .contenido-estadisticas {
    max-width: 1800px;
  }

  .encabezado-estadisticas {
    max-width: 750px;
    margin-bottom: 65px;
  }

  .encabezado-estadisticas h2 {
    font-size: 4rem;
  }

  .encabezado-estadisticas p {
    max-width: 530px;
    font-size: 1rem;
  }

  .composicion-estadisticas {
    grid-template-columns: 1.35fr 0.85fr;
    gap: 30px;
  }

  .indicador-principal,
  .indicador-secundario {
    min-height: 340px;
  }

  .indicador-principal {
    padding: 42px 48px;
  }

  .indicador-secundario {
    padding: 38px;
  }

  .indicador-cifra {
    font-size: clamp(4.5rem, 5vw, 5.6rem);
  }

  .indicador-secundario-cifra {
    font-size: 4rem;
  }

  .indicador-record {
    min-height: 125px;
    padding: 32px 45px;
  }

  .record-cifra {
    font-size: 4rem;
  }

  .seccion-clientes {
    padding: 100px 0 45px;
  }

  .contenido-clientes {
    max-width: 1500px;
  }

  .encabezado-clientes {
    margin-bottom: 50px;
  }

  .tarjeta-cliente {
    width: 370px;
  }

  .grupo-testimonios {
    gap: 26px;
    padding-right: 26px;
  }
}


/* =========================================
   LAPTOP
   ========================================= */

@media (min-width: 1101px) and (max-width: 1499px) {

  .seccion-estadisticas {
    padding: 75px 5% 70px;
  }

  .contenido-estadisticas {
    width: 100%;
    max-width: 1250px;
  }

  .encabezado-estadisticas {
    max-width: 650px;
    margin-bottom: 40px;
  }

  .etiqueta-estadisticas {
    margin-bottom: 14px;
    font-size: 0.7rem;
  }

  .encabezado-estadisticas h2 {
    font-size: clamp(2.5rem, 3.8vw, 3.2rem);
  }

  .encabezado-estadisticas p {
    max-width: 450px;
    margin-top: 17px;
    font-size: 0.84rem;
    line-height: 1.7;
  }

  .composicion-estadisticas {
    grid-template-columns: 1.3fr 0.9fr;
    gap: 18px;
  }

  .indicador-principal,
  .indicador-secundario {
    min-height: 250px;
  }

  .indicador-principal {
    padding: 27px 28px;
    border-top-right-radius: 65px;
  }

  .indicador-secundario {
    padding: 25px 24px;
    border-top-left-radius: 65px;
  }

  .indicador-cifra {
    margin: 18px 0;
    font-size: clamp(3rem, 4.2vw, 4.1rem);
  }

  .indicador-secundario-cifra {
    font-size: clamp(2.5rem, 3.2vw, 3.2rem);
  }

  .indicador-pie {
    font-size: 0.75rem;
  }

  .indicador-secundario-cabecera {
    font-size: 0.65rem;
  }

  .indicador-secundario p {
    font-size: 0.76rem;
  }

  .indicador-record {
    min-height: 115px;
    gap: 22px;
    margin-top: 2px;
    padding: 22px 28px;
  }

  .record-cabecera {
    font-size: 0.68rem;
  }

  .record-titulo {
    font-size: 0.65rem;
  }

  .record-cifra {
    font-size: clamp(2.7rem, 3.4vw, 3.3rem);
  }

  .record-contenido p {
    font-size: 0.7rem;
  }

  .cierre-estadisticas {
    margin-top: 42px;
  }

  .cierre-estadisticas p {
    font-size: 1.2rem;
  }

  .seccion-clientes {
    padding: 70px 0 30px;
  }

  .contenido-clientes {
    max-width: 1250px;
  }

  .encabezado-clientes {
    margin-bottom: 35px;
  }

  .encabezado-clientes h2 {
    font-size: clamp(2.5rem, 3.5vw, 3.1rem);
  }

  .tarjeta-cliente {
    width: 330px;
  }

  .grupo-testimonios {
    gap: 20px;
    padding-right: 20px;
  }

  .galeria-pista {
    animation-duration: 38s;
  }
}


/* =========================================
   TABLET
   ========================================= */

@media (min-width: 701px) and (max-width: 1100px) {

  .seccion-estadisticas {
    padding: 85px 6% 70px;
  }

  .contenido-estadisticas {
    width: 100%;
    max-width: 950px;
  }

  .encabezado-estadisticas {
    max-width: 620px;
    margin-bottom: 42px;
  }

  .etiqueta-estadisticas {
    font-size: 0.7rem;
  }

  .encabezado-estadisticas h2 {
    font-size: clamp(2.7rem, 5vw, 3.3rem);
  }

  .encabezado-estadisticas p {
    max-width: 470px;
    font-size: 0.86rem;
    line-height: 1.75;
  }

  .composicion-estadisticas {
    grid-template-columns: 1fr 0.85fr;
    gap: 16px;
  }

  .indicador-principal,
  .indicador-secundario {
    min-height: 260px;
  }

  .indicador-principal {
    padding: 26px 24px;
    border-top-right-radius: 60px;
  }

  .indicador-secundario {
    padding: 24px 20px;
    border-top-left-radius: 60px;
  }

  .indicador-etiqueta {
    font-size: 0.65rem;
  }

  .indicador-periodo {
    padding: 6px 10px;
    font-size: 0.7rem;
  }

  .indicador-cifra {
    font-size: clamp(2.8rem, 5.2vw, 3.8rem);
  }

  .indicador-pie {
    font-size: 0.72rem;
  }

  .indicador-secundario-cabecera {
    font-size: 0.62rem;
  }

  .indicador-secundario-cifra {
    font-size: clamp(2.3rem, 4vw, 2.9rem);
  }

  .indicador-secundario p {
    font-size: 0.74rem;
  }

  .indicador-record {
    min-height: 110px;
    padding: 22px 25px;
  }

  .record-cabecera {
    font-size: 0.65rem;
  }

  .record-titulo {
    font-size: 0.63rem;
  }

  .record-cifra {
    font-size: clamp(2.5rem, 4vw, 3.2rem);
  }

  .record-contenido p {
    font-size: 0.68rem;
  }

  .cierre-estadisticas {
    gap: 15px;
    margin-top: 40px;
  }

  .cierre-estadisticas p {
    font-size: 1.2rem;
  }

  .seccion-clientes {
    padding: 65px 0 30px;
  }

  .contenido-clientes {
    max-width: 950px;
  }

  .encabezado-clientes {
    margin-bottom: 35px;
    padding: 0 20px;
  }

  .encabezado-clientes h2 {
    font-size: clamp(2.5rem, 4.5vw, 3.1rem);
  }

  .encabezado-clientes p {
    font-size: 0.84rem;
  }

  .tarjeta-cliente {
    width: 310px;
  }

  .grupo-testimonios {
    gap: 18px;
    padding-right: 18px;
  }

  .galeria-pista {
    animation-duration: 36s;
  }
}


/* =========================================
   TABLET PEQUEÑA Y MÓVIL
   ========================================= */

@media (max-width: 700px) {

  .seccion-estadisticas {
    padding: 75px 6% 55px;
  }

  .contenido-estadisticas {
    width: 100%;
  }

  .encabezado-estadisticas {
    margin-bottom: 38px;
  }

  .etiqueta-estadisticas {
    margin-bottom: 14px;
    font-size: 0.66rem;
  }

  .encabezado-estadisticas h2 {
    font-size: clamp(2.4rem, 8vw, 2.8rem);
  }

  .encabezado-estadisticas p {
    margin-top: 17px;
    font-size: 0.82rem;
    line-height: 1.7;
  }

  .composicion-estadisticas {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .indicador-principal {
    min-height: 250px;
    padding: 26px 23px;
    border-top-right-radius: 60px;
  }

  .indicador-cifra {
    margin: 20px 0;
    font-size: clamp(2.8rem, 11vw, 3.8rem);
  }

  .indicador-etiqueta {
    font-size: 0.64rem;
  }

  .indicador-pie {
    font-size: 0.72rem;
  }

  .indicador-secundario {
    min-height: 220px;
    padding: 25px 23px;
    border-top-left-radius: 60px;
  }

  .indicador-secundario-cabecera {
    font-size: 0.64rem;
  }

  .indicador-secundario-cifra {
    font-size: clamp(2.6rem, 10vw, 3.2rem);
  }

  .indicador-secundario p {
    font-size: 0.76rem;
  }

  .indicador-record {
    grid-column: auto;
    min-height: 135px;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 17px;
    margin-top: 0;
    padding: 24px 22px;
    border-top-right-radius: 40px;
  }

  .record-cabecera {
    font-size: 0.65rem;
  }

  .record-contenido {
    width: 100%;
    text-align: left;
  }

  .record-titulo {
    font-size: 0.62rem;
  }

  .record-cifra {
    justify-content: flex-start;
    font-size: clamp(2.6rem, 10vw, 3.1rem);
  }

  .record-contenido p {
    font-size: 0.7rem;
  }

  .cierre-estadisticas {
    gap: 10px;
    margin-top: 35px;
  }

  .cierre-estadisticas p {
    font-size: 1.1rem;
  }

  .cierre-linea {
    width: 20px;
    flex-shrink: 0;
  }

  /* EXPERIENCIAS */

  .seccion-clientes {
    padding: 55px 0 25px;
  }

  .contenido-clientes {
    max-width: 100%;
  }

  .encabezado-clientes {
    margin-bottom: 30px;
    padding: 0 6%;
  }

  .etiqueta-clientes {
    margin-bottom: 14px;
    font-size: 0.65rem;
  }

  .encabezado-clientes h2 {
    font-size: clamp(2.2rem, 7.5vw, 2.6rem);
  }

  .encabezado-clientes p {
    margin-top: 15px;
    font-size: 0.8rem;
    line-height: 1.7;
  }

  .tarjeta-cliente {
    width: 285px;
  }

  .grupo-testimonios {
    gap: 16px;
    padding-right: 16px;
  }

  .galeria-pista {
    animation-duration: 32s;
  }

  .imagen-fondo {
    min-height: 220px;
  }

  .imagen-monto strong {
    font-size: 2.15rem;
  }
}


/* =========================================
   MÓVIL PEQUEÑO
   ========================================= */

@media (max-width: 380px) {

  .seccion-estadisticas {
    padding: 65px 5% 45px;
  }

  .encabezado-estadisticas h2 {
    font-size: 2.25rem;
  }

  .indicador-principal {
    padding: 23px 19px;
  }

  .indicador-cifra {
    font-size: 2.65rem;
  }

  .indicador-secundario {
    padding: 22px 19px;
  }

  .indicador-secundario-cifra {
    font-size: 2.5rem;
  }

  .indicador-record {
    padding: 22px 19px;
  }

  .record-cifra {
    font-size: 2.5rem;
  }

  .cierre-estadisticas p {
    font-size: 1rem;
  }

  .encabezado-clientes h2 {
    font-size: 2.1rem;
  }

  .tarjeta-cliente {
    width: 270px;
  }

  .publicacion-acciones {
    padding-right: 13px;
    padding-left: 13px;
  }

  .acciones-izquierda {
    gap: 13px;
  }
}


/* =========================================
   UNIFICACIÓN TIPOGRÁFICA
   ========================================= */

.encabezado-estadisticas p,
.encabezado-clientes p {
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
}

.indicador-pie,
.indicador-secundario p,
.record-contenido p {
  font-family: var(--fuente-principal);
  line-height: 1.7;
}

.imagen-etiqueta,
.imagen-superior,
.imagen-servicio,
.publicacion-identidad,
.publicacion-opinion,
.publicacion-fecha {
  font-family: var(--fuente-principal);
}


/* =========================================
   ACCESIBILIDAD
   ========================================= */

@media (prefers-reduced-motion: reduce) {

  .indicador-record,
  .tarjeta-cliente,
  .publicacion-acciones svg {
    transition: none;
  }

  .galeria-pista {
    animation: none;
  }
}
/* =========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
========================================= */

@media (min-width: 2400px) and (min-height: 1200px) {

  /* SECCIÓN GENERAL */

  .seccion-estadisticas {
    padding: 145px 6% 115px;
  }

  .contenido-estadisticas {
    max-width: 2050px;
  }

  .decoracion-uno {
    width: 680px;
    height: 680px;
    top: -300px;
    right: -230px;
  }

  .decoracion-dos {
    width: 470px;
    height: 470px;
    bottom: -270px;
    left: -170px;
  }

  /* ENCABEZADO */

  .encabezado-estadisticas {
    max-width: 900px;
    margin-bottom: 85px;
  }

  .etiqueta-estadisticas {
    margin-bottom: 24px;
    font-size: 1rem;
  }

  .encabezado-estadisticas h2 {
    font-size: 5rem;
  }

  .encabezado-estadisticas p {
    max-width: 680px;
    margin-top: 30px;
    font-size: 1.15rem;
    line-height: 1.85;
  }

  /* COMPOSICIÓN DE ESTADÍSTICAS */

  .composicion-estadisticas {
    grid-template-columns: 1.35fr 0.85fr;
    gap: 38px;
  }

  .indicador-principal,
  .indicador-secundario {
    min-height: 410px;
  }

  .indicador-principal {
    padding: 52px 60px;
    border-top-right-radius: 105px;
  }

  .indicador-secundario {
    padding: 48px;
    border-top-left-radius: 105px;
  }

  .indicador-etiqueta {
    font-size: 0.9rem;
  }

  .indicador-periodo {
    padding: 9px 17px;
    font-size: 0.95rem;
  }

  .indicador-cifra {
    margin: 30px 0;
    font-size: 6.3rem;
  }

  .indicador-pie {
    font-size: 1rem;
  }

  .simbolo-grafico {
    font-size: 2.5rem;
  }

  .linea-decorativa {
    width: 330px;
    height: 240px;
    right: -55px;
    bottom: -120px;
  }

  .indicador-secundario-cabecera {
    font-size: 0.9rem;
  }

  .indicador-secundario-cifra {
    font-size: 4.8rem;
  }

  .indicador-secundario p {
    max-width: 340px;
    font-size: 1rem;
    line-height: 1.8;
  }

  .trazo-secundario {
    height: 5px;
    margin-top: 15px;
  }

  /* CIFRA DESTACADA */

  .indicador-record {
    min-height: 155px;
    gap: 35px;
    margin-top: 12px;
    padding: 38px 55px;
  }

  .record-cabecera {
    font-size: 0.9rem;
  }

  .record-icono {
    font-size: 2rem;
  }

  .record-titulo {
    margin-bottom: 8px;
    font-size: 0.9rem;
  }

  .record-cifra {
    font-size: 4.8rem;
  }

  .record-contenido p {
    margin-top: 8px;
    font-size: 0.95rem;
  }

  /* CIERRE */

  .cierre-estadisticas {
    gap: 32px;
    margin-top: 75px;
  }

  .cierre-estadisticas p {
    font-size: 1.8rem;
  }

  .cierre-linea {
    width: 75px;
  }

  /* EXPERIENCIAS DE CLIENTES */

  .seccion-clientes {
    padding: 125px 0 55px;
  }

  .contenido-clientes {
    max-width: 1900px;
  }

  .encabezado-clientes {
    max-width: 950px;
    margin-bottom: 65px;
    padding: 0 30px;
  }

  .etiqueta-clientes {
    margin-bottom: 24px;
    font-size: 0.95rem;
  }

  .encabezado-clientes h2 {
    font-size: 4.7rem;
  }

  .encabezado-clientes p {
    max-width: 700px;
    margin-top: 28px;
    font-size: 1.1rem;
    line-height: 1.85;
  }

  /* CARRUSEL */

  .galeria-pista {
    animation-duration: 48s;
  }

  .grupo-testimonios {
    gap: 32px;
    padding-right: 32px;
  }

  /* TARJETAS */

  .tarjeta-cliente {
    width: 430px;
    border-radius: 17px;
  }

  .publicacion-cabecera {
    padding: 19px 20px;
  }

  .publicacion-perfil {
    gap: 13px;
  }

  .publicacion-avatar {
    width: 48px;
    height: 48px;
  }

  .publicacion-identidad strong {
    font-size: 0.9rem;
  }

  .publicacion-identidad span {
    font-size: 0.75rem;
  }

  .publicacion-menu {
    font-size: 2rem;
  }

  .publicacion-imagen {
    padding: 0 15px;
  }

  .imagen-fondo {
    min-height: 290px;
    padding: 25px 20px;
  }

  .imagen-etiqueta {
    font-size: 0.75rem;
  }

  .imagen-centro {
    gap: 10px;
    padding: 18px 0;
  }

  .imagen-superior {
    font-size: 0.72rem;
  }

  .imagen-monto > span {
    font-size: 1.8rem;
  }

  .imagen-monto strong {
    font-size: 3.1rem;
  }

  .imagen-moneda {
    font-size: 0.8rem;
  }

  .imagen-linea {
    width: 65px;
    height: 3px;
    margin: 8px 0;
  }

  .imagen-servicio {
    font-size: 0.8rem;
  }

  .publicacion-acciones {
    padding: 18px 21px 9px;
  }

  .acciones-izquierda {
    gap: 21px;
  }

  .publicacion-acciones svg {
    width: 29px;
    height: 29px;
  }

  .publicacion-acciones .icono-guardar {
    width: 28px;
    height: 28px;
  }

  .publicacion-me-gusta {
    padding: 5px 21px 10px;
    font-size: 0.8rem;
  }

  .publicacion-contenido {
    gap: 12px;
    padding: 3px 21px 22px;
  }

  .publicacion-opinion {
    font-size: 0.88rem;
    line-height: 1.8;
  }

  .publicacion-fecha {
    font-size: 0.65rem;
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

  .seccion-estadisticas {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
