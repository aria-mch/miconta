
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
   PANTALLAS GRANDES — 1500px EN ADELANTE
======================================== */

@media (min-width: 1800px) {
  .seccion-valores {
    padding: 100px 5%;
  }

  .contenedor-valores {
    max-width: 1800px;
  }

  .encabezado-valores {
    grid-template-columns: 1.1fr 0.9fr;
    gap: 90px;
    margin-bottom: 65px;
  }

  .encabezado-valores h2 {
    font-size: clamp(3.6rem, 4vw, 4.5rem);
  }

  .encabezado-valores > p {
    max-width: 550px;
    font-size: 1rem;
  }

  .bloque-valores {
    padding: 50px 70px 28px;
  }

  .encabezado-bloque {
    margin: -50px -70px 35px;
    padding: 24px 32px;
  }

  .lista-valores {
    column-gap: 85px;
  }

  .valor-item {
    padding: 27px 0;
  }

  .valor-item h4,
  .contenido-principio h4 {
    font-size: 1.1rem;
  }

  .valor-item p,
  .contenido-principio p {
    max-width: 500px;
    font-size: 0.92rem;
    line-height: 1.8;
  }

  .bloque-principios {
    grid-template-columns: 0.85fr 1.15fr;
    gap: 100px;
    margin-top: 65px;
    padding: 0 35px;
  }

  .intro-principios h3 {
    max-width: 460px;
    font-size: 3.5rem;
  }

  .intro-principios > p {
    max-width: 430px;
    font-size: 0.95rem;
  }

  .principio-item {
    grid-template-columns: 50px 1fr 22px;
    gap: 22px;
    padding: 28px 0;
  }

  .cierre-valores {
    margin-top: 85px;
  }
}

/* ========================================
   LAPTOP — 1101px A 1499px
======================================== */

@media (min-width: 1101px) and (max-width: 1499px) {
  .contenedor-valores {
    max-width: 1250px;
  }

  .encabezado-valores {
    gap: 45px;
  }

  .bloque-principios {
    gap: 45px;
  }
}

/* ========================================
   TABLET GRANDE — 901px A 1100px
======================================== */

@media (min-width: 901px) and (max-width: 1100px) {
  .seccion-valores {
    padding: 75px 35px;
  }

  .encabezado-valores {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }

  .encabezado-valores h2 {
    font-size: 3rem;
  }

  .bloque-valores {
    padding: 38px 30px 22px;
  }

  .encabezado-bloque {
    margin: -38px -30px 28px;
  }

  .lista-valores {
    column-gap: 28px;
  }

  .bloque-principios {
    grid-template-columns: 0.85fr 1.15fr;
    gap: 28px;
    padding: 0;
  }

  .intro-principios h3 {
    font-size: 2.5rem;
  }
}

/* ========================================
   TABLET — 601px A 900px
======================================== */

@media (min-width: 601px) and (max-width: 900px) {
  .seccion-valores {
    padding: 70px 30px;
  }

  .contenedor-valores {
    max-width: 760px;
  }

  .encabezado-valores {
    grid-template-columns: 1fr;
    gap: 22px;
    margin-bottom: 38px;
  }

  .encabezado-valores h2 {
    font-size: 3.1rem;
  }

  .encabezado-valores > p {
    max-width: 650px;
    margin: 0;
    font-size: 0.9rem;
  }

  .bloque-valores {
    padding: 35px 30px 22px;
  }

  .encabezado-bloque {
    margin: -35px -30px 25px;
  }

  .lista-valores {
    grid-template-columns: 1fr 1fr;
    column-gap: 30px;
  }

  .valor-item {
    grid-template-columns: 27px 1fr 16px;
    gap: 9px;
  }

  .valor-item p {
    font-size: 0.8rem;
  }

  .pie-bloque-valores {
    flex-wrap: wrap;
  }

  .bloque-principios {
    grid-template-columns: 1fr;
    gap: 30px;
    margin-top: 45px;
    padding: 0 5px;
  }

  .intro-principios {
    position: static;
  }

  .intro-principios h3 {
    max-width: 550px;
    font-size: 2.8rem;
  }

  .intro-principios > p {
    max-width: 650px;
  }

  .principio-item {
    grid-template-columns: 40px 1fr 18px;
  }

  .contenido-principio p {
    max-width: 600px;
  }
}

/* ========================================
   CELULAR — HASTA 600px
======================================== */

@media (max-width: 600px) {
  .seccion-valores {
    padding: 55px 17px;
  }

  .contenedor-valores {
    max-width: 100%;
  }

  .encabezado-valores {
    grid-template-columns: 1fr;
    gap: 18px;
    margin-bottom: 32px;
  }

  .etiqueta-valores,
  .etiqueta-principios {
    font-size: 0.68rem;
    letter-spacing: 0.14em;
  }

  .encabezado-valores h2 {
    font-size: 2.5rem;
  }

  .encabezado-valores > p {
    max-width: 100%;
    font-size: 0.84rem;
    line-height: 1.7;
  }

  .bloque-valores {
    padding: 30px 20px 20px;
  }

  .decoracion-valores {
    top: -20px;
    right: -15px;
  }

  .decoracion-valores > span {
    font-size: 140px;
  }

  .encabezado-bloque {
    gap: 12px;
    margin: -30px -20px 22px;
    padding: 17px 20px;
  }

  .numero-seccion {
    font-size: 32px;
  }

  .sobrelinea {
    font-size: 0.65rem;
  }

  .encabezado-bloque h3 {
    font-size: 1.45rem;
  }

  .lista-valores {
    grid-template-columns: 1fr;
    column-gap: 0;
  }

  .valor-item {
    grid-template-columns: 28px minmax(0, 1fr) 16px;
    gap: 10px;
    padding: 19px 0;
  }

  .valor-item h4 {
    font-size: 0.95rem;
  }

  .valor-item p {
    max-width: 100%;
    font-size: 0.8rem;
    line-height: 1.7;
  }

  .pie-bloque-valores {
    flex-direction: column;
    gap: 9px;
    font-size: 0.59rem;
    line-height: 1.5;
  }

  .bloque-principios {
    grid-template-columns: 1fr;
    gap: 25px;
    margin-top: 38px;
    padding: 0 3px;
  }

  .intro-principios {
    position: static;
  }

  .intro-principios h3 {
    max-width: 100%;
    font-size: 2.25rem;
  }

  .intro-principios > p {
    max-width: 100%;
    margin-top: 13px;
    font-size: 0.84rem;
    line-height: 1.7;
  }

  .principio-item {
    grid-template-columns: 32px minmax(0, 1fr) 16px;
    gap: 10px;
    padding: 19px 0;
  }

  .numero-principio {
    font-size: 21px;
  }

  .contenido-principio h4 {
    font-size: 0.92rem;
  }

  .contenido-principio p {
    max-width: 100%;
    font-size: 0.8rem;
    line-height: 1.7;
  }

  .cierre-valores {
    gap: 10px;
    margin-top: 42px;
  }

  .cierre-valores p {
    font-size: 1.15rem;
    line-height: 1.35;
  }

  .linea-cierre {
    width: 20px;
    flex-shrink: 0;
  }

  .marca-cierre {
    display: none;
  }
}

/* ========================================
   CELULARES PEQUEÑOS — HASTA 380px
======================================== */

@media (max-width: 380px) {
  .seccion-valores {
    padding-right: 13px;
    padding-left: 13px;
  }

  .bloque-valores {
    padding-right: 15px;
    padding-left: 15px;
  }

  .encabezado-bloque {
    margin-right: -15px;
    margin-left: -15px;
    padding-right: 15px;
    padding-left: 15px;
  }

  .valor-item {
    grid-template-columns: 24px minmax(0, 1fr) 14px;
    gap: 7px;
  }

  .principio-item {
    grid-template-columns: 28px minmax(0, 1fr) 14px;
    gap: 8px;
  }

  .intro-principios h3 {
    font-size: 2rem;
  }

  .cierre-valores p {
    font-size: 1.05rem;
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
/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  .seccion-valores {
    padding: 120px 5% 135px;
  }

  .contenedor-valores {
    max-width: 1950px;
  }

  /* ENCABEZADO */

  .encabezado-valores {
    grid-template-columns: 1.1fr 0.9fr;
    gap: 110px;
    margin-bottom: 75px;
  }

  .etiqueta-valores,
  .etiqueta-principios {
    font-size: 1rem;
    margin-bottom: 24px;
  }

  .encabezado-valores h2 {
    font-size: 5rem;
  }

  .encabezado-valores > p {
    max-width: 700px;
    font-size: 1.15rem;
    line-height: 1.85;
  }

  /* BLOQUE DE VALORES */

  .bloque-valores {
    padding: 60px 85px 35px;
  }

  .encabezado-bloque {
    margin: -60px -85px 45px;
    padding: 30px 40px;
  }

  .numero-seccion {
    font-size: 55px;
  }

  .sobrelinea {
    font-size: 0.9rem;
  }

  .encabezado-bloque h3 {
    font-size: 2.3rem;
  }

  .decoracion-valores > span {
    font-size: 290px;
  }

  /* LISTA DE VALORES */

  .lista-valores {
    column-gap: 110px;
  }

  .valor-item {
    grid-template-columns: 42px minmax(0, 1fr) 24px;
    gap: 18px;
    padding: 32px 0;
  }

  .numero-item {
    font-size: 21px;
  }

  .valor-item h4 {
    font-size: 1.3rem;
    margin-bottom: 13px;
  }

  .valor-item p {
    max-width: 620px;
    font-size: 1.05rem;
    line-height: 1.85;
  }

  .simbolo-item {
    font-size: 21px;
  }

  .pie-bloque-valores {
    margin-top: 28px;
    padding-top: 22px;
    font-size: 0.8rem;
  }

  /* BLOQUE DE PRINCIPIOS */

  .bloque-principios {
    grid-template-columns: 0.85fr 1.15fr;
    gap: 125px;
    margin-top: 85px;
    padding: 0 50px;
  }

  .intro-principios {
    top: 120px;
  }

  .intro-principios h3 {
    max-width: 560px;
    font-size: 4.2rem;
  }

  .intro-principios > p {
    max-width: 500px;
    margin-top: 28px;
    font-size: 1.1rem;
    line-height: 1.85;
  }

  /* LISTA DE PRINCIPIOS */

  .principio-item {
    grid-template-columns: 58px minmax(0, 1fr) 24px;
    gap: 25px;
    padding: 35px 0;
  }

  .numero-principio {
    font-size: 31px;
  }

  .contenido-principio h4 {
    font-size: 1.3rem;
    margin-bottom: 12px;
  }

  .contenido-principio p {
    max-width: 650px;
    font-size: 1.05rem;
    line-height: 1.85;
  }

  .flecha-principio {
    font-size: 21px;
  }

  /* CIERRE */

  .cierre-valores {
    gap: 35px;
    margin-top: 105px;
  }

  .linea-cierre {
    width: 75px;
  }

  .cierre-valores p {
    font-size: 2.1rem;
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

  .seccion-valores {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
```
