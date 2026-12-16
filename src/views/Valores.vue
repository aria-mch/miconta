
<template>
  <section id="valores" class="seccion-valores">
    <div class="contenedor-valores">

      <!-- ENCABEZADO -->
      <header class="encabezado-valores">
        <span class="etiqueta-valores">Nuestra esencia</span>

        <h2>
          Más que números,
          <span>confianza.</span>
        </h2>

        <p>
          Creemos que detrás de cada cifra hay personas, proyectos y metas.
          Por eso, nuestra labor se construye sobre valores sólidos y
          principios que guían cada decisión.
        </p>
      </header>

      <!-- VALORES Y PRINCIPIOS -->
      <div class="contenido-valores">

        <!-- VALORES -->
        <div class="grupo-valores">
          <div class="titulo-grupo">
            <span>01</span>
            <div>
              <small>Lo que nos representa</small>
              <h3>Nuestros valores</h3>
            </div>
          </div>

          <div class="rejilla-bloques">
            <article class="tarjeta tarjeta-valor movimiento-1">
              <span class="numero-tarjeta">01</span>
              <h4>Honestidad</h4>
              <p>
                Actuamos con transparencia e integridad, brindando
                información clara y soluciones acordes con cada situación.
              </p>
              <span class="detalle-tarjeta"></span>
            </article>

            <article class="tarjeta tarjeta-valor movimiento-2">
              <span class="numero-tarjeta">02</span>
              <h4>Compromiso</h4>
              <p>
                Nos involucramos en cada asunto con dedicación,
                procurando responder a las necesidades de nuestros clientes.
              </p>
              <span class="detalle-tarjeta"></span>
            </article>

            <article class="tarjeta tarjeta-valor movimiento-3">
              <span class="numero-tarjeta">03</span>
              <h4>Responsabilidad</h4>
              <p>
                Asumimos nuestro trabajo con seriedad, cuidado y atención
                a los detalles, reconociendo la importancia de cada gestión.
              </p>
              <span class="detalle-tarjeta"></span>
            </article>

            <article class="tarjeta tarjeta-valor movimiento-4">
              <span class="numero-tarjeta">04</span>
              <h4>Confianza</h4>
              <p>
                Fomentamos relaciones profesionales basadas en la
                comunicación, la discreción y el trato cercano.
              </p>
              <span class="detalle-tarjeta"></span>
            </article>
          </div>
        </div>

        <!-- PRINCIPIOS -->
        <div class="grupo-principios">
          <div class="titulo-grupo">
            <span>02</span>
            <div>
              <small>Cómo llevamos nuestra esencia a la práctica</small>
              <h3>Nuestros principios</h3>
            </div>
          </div>

          <div class="rejilla-bloques">
            <article class="tarjeta tarjeta-principio movimiento-2">
              <span class="numero-tarjeta">01</span>
              <h4>Atención personalizada</h4>
              <p>
                Escuchamos y comprendemos las necesidades de cada cliente
                para ofrecer una atención acorde con su situación.
              </p>
              <span class="detalle-tarjeta"></span>
            </article>

            <article class="tarjeta tarjeta-principio movimiento-3">
              <span class="numero-tarjeta">02</span>
              <h4>Claridad en cada proceso</h4>
              <p>
                Explicamos la información y los procedimientos de manera
                sencilla, para que cada persona conozca sus opciones
                y responsabilidades.
              </p>
              <span class="detalle-tarjeta"></span>
            </article>

            <article class="tarjeta tarjeta-principio movimiento-4">
              <span class="numero-tarjeta">03</span>
              <h4>Actualización constante</h4>
              <p>
                Procuramos mantenernos al día en materia fiscal y contable
                para ofrecer orientación conforme a las disposiciones
                aplicables.
              </p>
              <span class="detalle-tarjeta"></span>
            </article>

            <article class="tarjeta tarjeta-principio movimiento-1">
              <span class="numero-tarjeta">04</span>
              <h4>Confidencialidad</h4>
              <p>
                Tratamos la información de nuestros clientes con discreción
                y cuidado, respetando la privacidad de cada asunto.
              </p>
              <span class="detalle-tarjeta"></span>
            </article>
          </div>
        </div>

      </div>

      <!-- CIERRE -->
      <div class="frase-valores">
        <span></span>
        <p>Tu tranquilidad también es parte de nuestro trabajo.</p>
        <span></span>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* ========================================
   SECCIÓN GENERAL
======================================== */

.seccion-valores {
  background: #FFFFFF;
}

.contenedor-valores {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
}

/* ========================================
   ENCABEZADO
======================================== */

.encabezado-valores {
  max-width: 720px;
  margin: 0 auto 55px;
  text-align: center;
}

.etiqueta-valores {
  display: inline-block;
  margin-bottom: 14px;
  color: var(--color-principal);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.encabezado-valores h2 {
  font-size: clamp(30px, 4vw, 43px);
  line-height: 1.2;
}

.encabezado-valores h2 span {
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-weight: 600;
}

.encabezado-valores > p {
  max-width: 610px;
  margin: 19px auto 0;
  font-size: 14px;
  line-height: 1.8;
}

/* ========================================
   GRUPOS
======================================== */

.contenido-valores {
  display: flex;
  flex-direction: column;
  gap: 55px;
}

.grupo-valores,
.grupo-principios {
  width: 100%;
}

.titulo-grupo {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 27px;
}

.titulo-grupo > span {
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-size: 38px;
  font-weight: 600;
  line-height: 1;
}

.titulo-grupo small {
  display: block;
  margin-bottom: 5px;
  color: var(--color-texto-secundario);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.titulo-grupo h3 {
  margin: 0;
  font-size: 21px;
}

/* ========================================
   REJILLA DE TARJETAS
======================================== */

.rejilla-bloques {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 17px;
}

/* ========================================
   TARJETAS
======================================== */

.tarjeta {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 235px;
  padding: 23px 19px;
  overflow: hidden;
  border-radius: 15px;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.tarjeta-valor {
  background: #FFF5F5;
  border: 1px solid #F0D5D5;
}

.tarjeta-principio {
  background: #BF0000;
  border: 1px solid #BF0000;
  color: #FFFFFF;
}

.numero-tarjeta {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin-bottom: 22px;
  border-radius: 50%;
  background: rgba(191, 0, 0, 0.10);
  color: var(--color-principal);
  font-size: 10px;
  font-weight: 700;
}

.tarjeta-principio .numero-tarjeta {
  background: rgba(255, 255, 255, 0.17);
  color: #FFFFFF;
}

.tarjeta h4 {
  margin: 0 0 11px;
  color: var(--color-principal);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
}

.tarjeta-principio h4 {
  color: #FFFFFF;
}

.tarjeta p {
  margin: 0;
  color: var(--color-texto-secundario);
  font-size: 11px;
  line-height: 1.75;
}

.tarjeta-principio p {
  color: rgba(255, 255, 255, 0.88);
}

.detalle-tarjeta {
  position: absolute;
  right: -22px;
  bottom: -22px;
  width: 75px;
  height: 75px;
  border: 1px solid rgba(191, 0, 0, 0.15);
  border-radius: 50%;
  transition: transform 0.4s ease;
}

.tarjeta-principio .detalle-tarjeta {
  border-color: rgba(255, 255, 255, 0.2);
}

/* ========================================
   MOVIMIENTO CONSTANTE
======================================== */

.movimiento-1 {
  animation: flotar 5s ease-in-out infinite;
}

.movimiento-2 {
  animation: flotar 5.8s ease-in-out infinite;
  animation-delay: -1.5s;
}

.movimiento-3 {
  animation: flotar 6.2s ease-in-out infinite;
  animation-delay: -2.5s;
}

.movimiento-4 {
  animation: flotar 5.5s ease-in-out infinite;
  animation-delay: -3.5s;
}

@keyframes flotar {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

/* ========================================
   INTERACCIÓN
======================================== */

.tarjeta:hover {
  animation-play-state: paused;
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 15px 30px rgba(80, 0, 0, 0.12);
  z-index: 2;
}

.tarjeta:hover .detalle-tarjeta {
  transform: scale(1.5);
}

/* ========================================
   FRASE FINAL
======================================== */

.frase-valores {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 55px;
}

.frase-valores p {
  margin: 0;
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-size: 23px;
  font-weight: 600;
  font-style: italic;
  text-align: center;
}

.frase-valores span {
  width: 45px;
  height: 1px;
  background: var(--color-secundario);
}

/* ========================================
   TABLET
======================================== */

@media (min-width: 600px) and (max-width: 1100px) {
  .rejilla-bloques {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .tarjeta {
    min-height: 210px;
  }
}

/* ========================================
   CELULAR
======================================== */

@media (max-width: 599px) {
  .encabezado-valores {
    margin-bottom: 38px;
  }

  .encabezado-valores > p {
    font-size: 13px;
  }

  .contenido-valores {
    gap: 38px;
  }

  .titulo-grupo {
    margin-bottom: 20px;
  }

  .titulo-grupo h3 {
    font-size: 19px;
  }

  .rejilla-bloques {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 13px;
  }

  .tarjeta {
    min-height: 225px;
    padding: 18px 14px;
  }

  .numero-tarjeta {
    margin-bottom: 17px;
  }

  .tarjeta h4 {
    font-size: 13px;
  }

  .tarjeta p {
    font-size: 11px;
  }

  .frase-valores {
    gap: 10px;
    margin-top: 38px;
  }

  .frase-valores p {
    font-size: 19px;
  }

  .frase-valores span {
    width: 20px;
    flex-shrink: 0;
  }
}

/* ========================================
   PANTALLAS MUY PEQUEÑAS
======================================== */

@media (max-width: 360px) {
  .rejilla-bloques {
    grid-template-columns: 1fr;
  }

  .tarjeta {
    min-height: 185px;
  }
}

/* ========================================
   ACCESIBILIDAD
======================================== */

@media (prefers-reduced-motion: reduce) {
  .tarjeta {
    animation: none !important;
    transition: none;
  }
}
</style>
