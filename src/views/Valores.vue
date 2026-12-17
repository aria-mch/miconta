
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

      <!-- BLOQUES PRINCIPALES -->
      <div class="contenido-valores">

        <!-- NUESTROS VALORES -->
        <article class="bloque-valores bloque-rojo">

          <header class="titulo-bloque">
            <span class="numero-bloque">01</span>

            <div>
              <small>Lo que nos representa</small>
              <h3>Nuestros valores</h3>
            </div>

            <span class="icono-bloque">✦</span>
          </header>

          <div class="linea-bloque"></div>

          <div class="lista-elementos">

            <div class="elemento">
              <span class="numero-elemento">01</span>
              <div>
                <h4>Honestidad</h4>
                <p>
                  Actuamos con transparencia e integridad, brindando
                  información clara y soluciones acordes con cada situación.
                </p>
              </div>
            </div>

            <div class="elemento">
              <span class="numero-elemento">02</span>
              <div>
                <h4>Compromiso</h4>
                <p>
                  Nos involucramos en cada asunto con dedicación,
                  procurando responder a las necesidades de nuestros clientes.
                </p>
              </div>
            </div>

            <div class="elemento">
              <span class="numero-elemento">03</span>
              <div>
                <h4>Responsabilidad</h4>
                <p>
                  Asumimos nuestro trabajo con seriedad, cuidado y atención
                  a los detalles, reconociendo la importancia de cada gestión.
                </p>
              </div>
            </div>

            <div class="elemento">
              <span class="numero-elemento">04</span>
              <div>
                <h4>Confianza</h4>
                <p>
                  Fomentamos relaciones profesionales basadas en la
                  comunicación, la discreción y el trato cercano.
                </p>
              </div>
            </div>

          </div>
        </article>

        <!-- NUESTROS PRINCIPIOS -->
        <article class="bloque-valores bloque-claro">

          <header class="titulo-bloque">
            <span class="numero-bloque">02</span>

            <div>
              <small>Cómo llevamos nuestra esencia a la práctica</small>
              <h3>Nuestros principios</h3>
            </div>

            <span class="icono-bloque">✧</span>
          </header>

          <div class="linea-bloque"></div>

          <div class="lista-elementos">

            <div class="elemento">
              <span class="numero-elemento">01</span>
              <div>
                <h4>Atención personalizada</h4>
                <p>
                  Escuchamos y comprendemos las necesidades de cada cliente
                  para ofrecer una atención acorde con su situación.
                </p>
              </div>
            </div>

            <div class="elemento">
              <span class="numero-elemento">02</span>
              <div>
                <h4>Claridad en cada proceso</h4>
                <p>
                  Explicamos la información y los procedimientos de manera
                  sencilla, para que cada persona conozca sus opciones
                  y responsabilidades.
                </p>
              </div>
            </div>

            <div class="elemento">
              <span class="numero-elemento">03</span>
              <div>
                <h4>Actualización constante</h4>
                <p>
                  Procuramos mantenernos al día en materia fiscal y contable
                  para ofrecer orientación conforme a las disposiciones
                  aplicables.
                </p>
              </div>
            </div>

            <div class="elemento">
              <span class="numero-elemento">04</span>
              <div>
                <h4>Confidencialidad</h4>
                <p>
                  Tratamos la información de nuestros clientes con discreción
                  y cuidado, respetando la privacidad de cada asunto.
                </p>
              </div>
            </div>

          </div>
        </article>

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
  width: 100%;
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
  margin: 0;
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
  color: var(--color-texto-secundario);
  font-size: 14px;
  line-height: 1.8;
}

/* ========================================
   CONTENIDO
======================================== */

.contenido-valores {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}

/* ========================================
   BLOQUES PRINCIPALES
======================================== */

.bloque-valores {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 30px;
  border-radius: 20px;
  overflow: hidden;
  transition:
    transform 0.35s ease,
    box-shadow 0.35s ease;
}

.bloque-valores:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 35px rgba(80, 0, 0, 0.10);
}

/* BLOQUE ROJO */

.bloque-rojo {
  background:
    radial-gradient(
      circle at 100% 0%,
      rgba(255, 255, 255, 0.12),
      transparent 42%
    ),
    #BF0000;
  border: 1px solid #BF0000;
  color: #FFFFFF;
}

/* BLOQUE CLARO */

.bloque-claro {
  background:
    radial-gradient(
      circle at 100% 0%,
      rgba(191, 0, 0, 0.045),
      transparent 42%
    ),
    #FFF1F1;
  border: 1px solid #E8CACA;
  color: #252525;
}

/* ========================================
   TÍTULOS DE BLOQUE
======================================== */

.titulo-bloque {
  display: flex;
  align-items: center;
  gap: 15px;
  min-height: 65px;
}

.numero-bloque {
  color: rgba(255, 255, 255, 0.75);
  font-family: var(--fuente-marca);
  font-size: 39px;
  font-weight: 600;
  line-height: 1;
}

.bloque-claro .numero-bloque {
  color: var(--color-principal);
}

.titulo-bloque small {
  display: block;
  margin-bottom: 5px;
  color: rgba(255, 255, 255, 0.75);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1.3px;
  text-transform: uppercase;
}

.bloque-claro .titulo-bloque small {
  color: var(--color-texto-secundario);
}

.titulo-bloque h3 {
  margin: 0;
  color: #FFFFFF;
  font-size: 21px;
  font-weight: 700;
}

.bloque-claro .titulo-bloque h3 {
  color: var(--color-principal);
}

.icono-bloque {
  margin-left: auto;
  color: rgba(255, 255, 255, 0.65);
  font-size: 30px;
}

.bloque-claro .icono-bloque {
  color: rgba(191, 0, 0, 0.45);
}

/* ========================================
   DIVISOR
======================================== */

.linea-bloque {
  width: 100%;
  height: 1px;
  margin: 22px 0 8px;
  background: rgba(255, 255, 255, 0.25);
}

.bloque-claro .linea-bloque {
  background: rgba(191, 0, 0, 0.18);
}

/* ========================================
   ELEMENTOS INTERNOS
======================================== */

.lista-elementos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 22px;
  row-gap: 26px;
  padding-top: 15px;
}

.elemento {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-width: 0;
}

.numero-elemento {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.16);
  color: #FFFFFF;
  font-size: 9px;
  font-weight: 700;
}

.bloque-claro .numero-elemento {
  background: rgba(191, 0, 0, 0.10);
  color: var(--color-principal);
}

.elemento h4 {
  margin: 2px 0 8px;
  color: #FFFFFF;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
}

.bloque-claro .elemento h4 {
  color: var(--color-principal);
}

.elemento p {
  margin: 0;
  color: rgba(255, 255, 255, 0.87);
  font-size: 11px;
  line-height: 1.75;
}

.bloque-claro .elemento p {
  color: var(--color-texto-secundario);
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

@media (min-width: 600px) and (max-width: 950px) {
  .contenido-valores {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .bloque-valores {
    padding: 30px;
  }

  .lista-elementos {
    column-gap: 35px;
    row-gap: 25px;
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
    grid-template-columns: 1fr;
    gap: 17px;
  }

  .bloque-valores {
    padding: 23px 19px;
    border-radius: 17px;
  }

  .titulo-bloque {
    gap: 12px;
  }

  .numero-bloque {
    font-size: 34px;
  }

  .titulo-bloque h3 {
    font-size: 19px;
  }

  .titulo-bloque small {
    font-size: 8px;
    letter-spacing: 1px;
  }

  .icono-bloque {
    font-size: 25px;
  }

  .linea-bloque {
    margin: 17px 0 5px;
  }

  .lista-elementos {
    grid-template-columns: 1fr;
    row-gap: 22px;
    padding-top: 13px;
  }

  .elemento {
    gap: 12px;
  }

  .elemento h4 {
    font-size: 13px;
    margin-bottom: 5px;
  }

  .elemento p {
    font-size: 11px;
    line-height: 1.7;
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
  .bloque-valores {
    padding: 20px 15px;
  }

  .titulo-bloque h3 {
    font-size: 17px;
  }
}

/* ========================================
   ACCESIBILIDAD
======================================== */

@media (prefers-reduced-motion: reduce) {
  .bloque-valores {
    transition: none;
  }
}

</style>
