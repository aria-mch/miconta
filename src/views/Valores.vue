
```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const seccionValores = ref(null)

let observador = null
let animacionActiva = false

onMounted(() => {
  const seccion = seccionValores.value

  if (!seccion) return

  const elementos = seccion.querySelectorAll('.revelar')

  const movimientoReducido = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (movimientoReducido) return

  gsap.set(elementos, {
    autoAlpha: 0,
    y: 35
  })

  observador = new IntersectionObserver(
    ([entrada]) => {
      if (entrada.isIntersecting && !animacionActiva) {
        animacionActiva = true

        gsap.to(elementos, {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility'
        })

        observador.disconnect()
      }
    },
    { threshold: 0.08 }
  )

  observador.observe(seccion)
})

onUnmounted(() => {
  if (observador) observador.disconnect()

  gsap.killTweensOf(
    seccionValores.value?.querySelectorAll('.revelar')
  )
})
</script>

<template>
  <section
    id="valores"
    ref="seccionValores"
    class="seccion-valores"
  >
    <div class="contenedor-valores">

      <!-- ENCABEZADO -->
      <header class="encabezado-valores revelar">
        <div class="intro-encabezado">
          <span class="etiqueta-valores">Nuestra esencia / 01</span>

          <h2>
            Lo que nos
            <span>define.</span>
          </h2>
        </div>

        <p>
          Creemos que detrás de cada cifra hay personas, proyectos y objetivos. 
          Por eso, nuestro trabajo se basa en principios que orientan cada servicio y 
          nos permiten construir relaciones profesionales basadas en la 
          confianza, el respeto y el compromiso.
        </p>
      </header>

      <!-- VALORES -->
      <div class="bloque-valores revelar">

        <div class="decoracion-valores" aria-hidden="true">
          <span>01</span>
          <div class="linea-decorativa"></div>
        </div>

        <div class="encabezado-bloque">
          <span class="numero-seccion">01</span>
          <div>
            <span class="sobrelinea">Lo que nos representa</span>
            <h3>Nuestros valores</h3>
          </div>
        </div>

        <div class="lista-valores">

          <article class="valor-item">
            <span class="numero-item">01</span>
            <div>
              <h4>Honestidad</h4>
              <p>
                Actuamos con transparencia e integridad, ofreciendo información clara y 
                orientación profesional de acuerdo con las necesidades de cada contribuyente.
              </p>
            </div>
            <span class="simbolo-item" aria-hidden="true">↗</span>
          </article>

          <article class="valor-item">
            <span class="numero-item">02</span>
            <div>
              <h4>Compromiso</h4>
              <p>
                Nos involucramos en cada servicio con dedicación y disposición, 
                procurando brindar atención oportuna y dar seguimiento a cada gestión.
              </p>
            </div>
            <span class="simbolo-item" aria-hidden="true">↗</span>
          </article>

          <article class="valor-item">
            <span class="numero-item">03</span>
            <div>
              <h4>Responsabilidad</h4>
              <p>
                Desarrollamos nuestro trabajo con dedicación, organización y atención a los detalles, 
                reconociendo la importancia de cada obligación y trámite.
              </p>
            </div>
            <span class="simbolo-item" aria-hidden="true">↗</span>
          </article>

          <article class="valor-item">
            <span class="numero-item">04</span>
            <div>
              <h4>Confianza</h4>
              <p>
                Construimos relaciones profesionales a través de la comunicación clara, 
                la confidencialidad y el trato cercano.
              </p>
            </div>
            <span class="simbolo-item" aria-hidden="true">↗</span>
          </article>

        </div>

        <div class="pie-bloque-valores">
          <span>#MI CONTA BRENDA</span>
          <span>TRANSPARENCIA · COMPROMISO · CONFIANZA</span>
        </div>

      </div>

      <!-- PRINCIPIOS -->
      <div class="bloque-principios revelar">

        <div class="intro-principios">
          <span class="etiqueta-principios">02 / Nuestra forma de trabajar</span>

          <h3>
            Principios que se convierten
            <span>en acciones.</span>
          </h3>

          <p>
            Nuestra esencia se refleja en la manera en que atendemos,
            orientamos y damos seguimiento a cada cliente, procurando que cada servicio
            se desarrolle con claridad, responsabilidad y compromiso.
          </p>
        </div>

        <div class="lista-principios">

          <article class="principio-item">
            <span class="numero-principio">01</span>
            <div class="contenido-principio">
              <h4>Atención personalizada</h4>
              <p>
                Escuchamos y comprendemos las necesidades de cada cliente 
                para brindar orientación y soluciones acordes con su situación particular.
              </p>
            </div>
            <span class="flecha-principio" aria-hidden="true">↗</span>
          </article>

          <article class="principio-item">
            <span class="numero-principio">02</span>
            <div class="contenido-principio">
              <h4>Claridad en cada proceso</h4>
              <p>
                Proporcionamos información y explicamos los procedimientos de manera 
                clara y sencilla, para que cada persona conozca sus opciones, obligaciones 
                y responsabilidades.
              </p>
            </div>
            <span class="flecha-principio" aria-hidden="true">↗</span>
          </article>

          <article class="principio-item">
            <span class="numero-principio">03</span>
            <div class="contenido-principio">
              <h4>Actualización constante</h4>
              <p>
                Mantenemos una preparación y actualización continua en materia contable 
                y fiscal, para brindar orientación con base en las disposiciones vigentes.
              </p>
            </div>
            <span class="flecha-principio" aria-hidden="true">↗</span>
          </article>

          <article class="principio-item">
            <span class="numero-principio">04</span>
            <div class="contenido-principio">
              <h4>Confidencialidad</h4>
              <p>
                Tratamos la información de nuestros clientes con discreción
                y cuidado, respetando la privacidad de cada asunto.
              </p>
            </div>
            <span class="flecha-principio" aria-hidden="true">↗</span>
          </article>

        </div>

      </div>

      <!-- CIERRE -->
      <footer class="cierre-valores revelar">
        <span class="linea-cierre"></span>

        <p>
          Tu tranquilidad también es parte
          <span>de nuestro trabajo.</span>
        </p>

        <span class="marca-cierre"></span>
      </footer>

    </div>
  </section>
</template>

<style scoped>
/* ========================================
   SECCIÓN GENERAL
======================================== */

.seccion-valores {
  position: relative;
  width: 100%;
  padding: 85px 24px;
  overflow: hidden;
  background: #FFFFFF;
}

.contenedor-valores {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
}

/* CENTRAR DESCRIPCIÓN DEL ENCABEZADO */
.encabezado-valores > p {
  text-align: justify;
  margin-left: auto;
  margin-right: auto;
}

/* ========================================
   ENCABEZADO
======================================== */

.encabezado-valores {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: end;
  gap: 55px;
  margin-bottom: 50px;
}

.etiqueta-valores,
.etiqueta-principios {
  display: inline-block;
  margin-bottom: 18px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
}

.encabezado-valores h2 {
  margin: 0;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.encabezado-valores h2 span {
  display: block;
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-weight: 600;
  font-style: italic;
}

.encabezado-valores > p {
  max-width: 430px;
  margin: 0 0 5px;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
}

/* ========================================
   BLOQUE DE VALORES
======================================== */

.bloque-valores {
  position: relative;
  width: 100%;
  height: auto;
  min-height: 0;
  padding: 42px 55px 22px;
  overflow: hidden;
  border-radius: 3px;
  background: #FFFFFF;
  color: var(--color-texto);
  border: 1px solid var(--color-borde);
}

.decoracion-valores {
  position: absolute;
  top: -60px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  pointer-events: none;
}

.decoracion-valores > span {
  color: rgba(191, 0, 0, 0.055);
  font-family: var(--fuente-marca);
  font-size: 230px;
  font-weight: 600;
  line-height: 1;
}

.linea-decorativa {
  width: 100px;
  height: 1px;
  background: rgba(255, 255, 255, 0.25);
  transform: rotate(-45deg);
}

.encabezado-bloque {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 18px;
  margin: -42px -55px 30px;
  padding: 20px 24px;
  background: #CC3535;
}

.numero-seccion {
  color: rgba(255, 255, 255, 0.55);
  font-family: var(--fuente-marca);
  font-size: 42px;
  line-height: 1;
}

.sobrelinea {
  display: block;
  margin-bottom: 5px;
  color: rgba(255, 255, 255, 0.7);
  font-family: var(--fuente-principal);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
}

.encabezado-bloque h3 {
  margin: 0;
  color: #FFFFFF;
  font-family: var(--fuente-marca);
  font-size: 1.8rem;
  font-weight: 600;
}

/* ========================================
   LISTA DE VALORES
======================================== */

.lista-valores {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 65px;
  row-gap: 0;
}

.valor-item {
  position: relative;
  display: grid;
  grid-template-columns: 32px 1fr 20px;
  align-items: start;
  gap: 13px;
  min-width: 0;
  padding: 22px 0;
  border-top: 1px solid var(--color-borde);
  transition: padding 0.3s ease;
}

.valor-item:hover {
  padding-left: 8px;
}

.numero-item {
  padding-top: 4px;
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-size: 16px;
}

.valor-item h4 {
  margin: 0 0 9px;
  color:  var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 1rem;
  font-weight: 700;
}

.valor-item p {
  max-width: 350px;
  margin: 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.82rem;
  line-height: 1.75;
  text-align: justify;
}

.simbolo-item {
  padding-top: 3px;
  color: var(--color-principal);
  font-size: 17px;
  transition: transform 0.3s ease;
}

.valor-item:hover .simbolo-item {
  transform: translate(3px, -3px);
}

.pie-bloque-valores {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 15px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--color-borde);
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.15em;
}

/* ========================================
   BLOQUE DE PRINCIPIOS
======================================== */

.bloque-principios {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  align-items: start;
  gap: 65px;
  margin-top: 45px;
  padding: 0 20px;
}

.intro-principios {
  position: sticky;
  top: 100px;
}

.intro-principios h3 {
  max-width: 350px;
  margin: 0;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: clamp(2.4rem, 3.8vw, 3rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.035em;
}

.intro-principios h3 span {
  display: block;
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-weight: 600;
  font-style: italic;
}

.intro-principios > p {
  max-width: 330px;
  margin: 20px 0 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
  text-align: justify;
}

/* ========================================
   LISTA DE PRINCIPIOS
======================================== */

.lista-principios {
  display: flex;
  flex-direction: column;
}

.principio-item {
  display: grid;
  grid-template-columns: 43px 1fr 20px;
  align-items: start;
  gap: 17px;
  padding: 23px 0;
  border-bottom: 1px solid var(--color-borde);
  transition: padding 0.3s ease;
}

.principio-item:first-child {
  border-top: 1px solid var(--color-borde);
}

.principio-item:hover {
  padding-left: 9px;
}

.numero-principio {
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-size: 25px;
  font-weight: 600;
  line-height: 1;
}

.contenido-principio h4 {
  margin: 0 0 8px;
  color: var(--color-texto);
  font-family: var(--fuente-principal);
  font-size: 1rem;
  font-weight: 700;
}

.contenido-principio p {
  max-width: 440px;
  margin: 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.82rem;
  line-height: 1.75;
  text-align: justify;
}

.flecha-principio {
  color: var(--color-principal);
  font-size: 17px;
  transition: transform 0.3s ease;
}

.principio-item:hover .flecha-principio {
  transform: translate(3px, -3px);
}

/* ========================================
   CIERRE
======================================== */

.cierre-valores {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  margin-top: 60px;
}

.linea-cierre {
  width: 55px;
  height: 1px;
  background: var(--color-secundario);
}

.cierre-valores p {
  margin: 0;
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-size: clamp(1.35rem, 3vw, 1.7rem);
  font-weight: 600;
  font-style: italic;
  text-align: center;
}

.cierre-valores p span {
  color: var(--color-texto);
}

.marca-cierre {
  color: var(--color-principal);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

/* ========================================
   TABLET
======================================== */

@media (max-width: 900px) {
  .encabezado-valores {
    gap: 30px;
  }

  .bloque-valores {
    padding: 38px 35px 20px;
  }

  .lista-valores {
    column-gap: 35px;
  }

  .bloque-principios {
    grid-template-columns: 0.75fr 1.25fr;
    gap: 35px;
    margin-top: 40px;
    padding: 0 5px;
  }

  .intro-principios {
    position: static;
  }
}

/* ========================================
   CELULAR
======================================== */

@media (max-width: 600px) {
  .seccion-valores {
    padding: 60px 17px;
  }

  .encabezado-valores {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-bottom: 35px;
  }

  .encabezado-valores h2 {
    font-size: 2.5rem;
  }

  .encabezado-valores > p {
    font-size: 0.88rem;
    line-height: 1.75;
  }

  .bloque-valores {
    padding: 30px 22px 20px;
  }

  .decoracion-valores {
    top: -20px;
    right: -15px;
  }

  .decoracion-valores > span {
    font-size: 150px;
  }

  .encabezado-bloque {
    gap: 13px;
    margin: -30px -22px 23px;
    padding: 18px 22px;
  }

  .numero-seccion {
    font-size: 34px;
  }

  .encabezado-bloque h3 {
    font-size: 1.55rem;
  }

  .lista-valores {
    grid-template-columns: 1fr;
  }

  .valor-item {
    padding: 20px 0;
  }

  .valor-item h4 {
    font-size: 1rem;
  }

  .valor-item p {
    font-size: 0.82rem;
    line-height: 1.75;
  }

  .pie-bloque-valores {
    flex-direction: column;
    gap: 8px;
    font-size: 0.65rem;
  }

  .bloque-principios {
    grid-template-columns: 1fr;
    gap: 25px;
    margin-top: 40px;
    padding: 0 5px;
  }

  .intro-principios h3 {
    max-width: 320px;
    font-size: 2.3rem;
  }

  .intro-principios > p {
    margin-top: 13px;
    font-size: 0.88rem;
    line-height: 1.75;
  }

  .principio-item {
    grid-template-columns: 35px 1fr 16px;
    gap: 12px;
    padding: 20px 0;
  }

  .numero-principio {
    font-size: 22px;
  }

  .contenido-principio h4 {
    font-size: 0.95rem;
  }

  .contenido-principio p {
    font-size: 0.82rem;
    line-height: 1.75;
  }

  .cierre-valores {
    gap: 12px;
    margin-top: 45px;
  }

  .cierre-valores p {
    font-size: 1.2rem;
  }

  .linea-cierre {
    width: 22px;
    flex-shrink: 0;
  }

  .marca-cierre {
    display: none;
  }
}

/* ========================================
   MOVIMIENTO REDUCIDO
======================================== */

@media (prefers-reduced-motion: reduce) {
  .valor-item,
  .principio-item,
  .simbolo-item,
  .flecha-principio {
    transition: none;
  }
}

/* Valores: brillo suave al pasar el cursor */
.valor-item:hover {
  background-color: #FCEEEE;
}

/* Principios: fondo rosa suave */
.principio-item:hover {
  background-color: #FCEEEE;
}

/* Ajuste de los textos en principios */
.principio-item:hover h4 {
  color: var(--color-principal);
}

/* Flechas */
.valor-item:hover .simbolo-item,
.principio-item:hover .flecha-principio {
  transform: translate(3px, -3px);
}
</style>
```
