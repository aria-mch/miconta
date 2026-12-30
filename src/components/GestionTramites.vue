
<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

const seccion = ref(null)
let observador = null

onMounted(() => {
  if (!seccion.value) return

  const seccionActual = seccion.value

  const tarjetas = seccionActual.querySelectorAll('.tramite-card')

  // Si el navegador no admite IntersectionObserver,
  // las tarjetas se muestran normalmente.
  if (!('IntersectionObserver' in window)) {
    tarjetas.forEach((tarjeta) => tarjeta.classList.add('visible'))
    return
  }

  observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.target !== seccionActual) return

        if (entrada.isIntersecting) {
          // Reinicia las animaciones antes de comenzar.
          tarjetas.forEach((tarjeta) => {
            tarjeta.classList.remove('visible')
          })

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              seccionActual.classList.add('animar')

              tarjetas.forEach((tarjeta) => {
                tarjeta.classList.add('visible')
              })
            })
          })
        } else {
          // Al salir de la sección se prepara nuevamente.
          seccionActual.classList.remove('animar')

          tarjetas.forEach((tarjeta) => {
            tarjeta.classList.remove('visible')
          })
        }
      })
    },
    {
      threshold: 0.12
    }
  )

  observador.observe(seccionActual)
})

onBeforeUnmount(() => {
  if (observador) {
    observador.disconnect()
    observador = null
  }
})
</script>

<template>
  <section
    id="gestion-tramites"
    ref="seccion"
    class="seccion-tramites"
  >
    <div class="tramites-contenido">

      <!-- ENCABEZADO -->
      <header class="tramites-encabezado">

        <span class="tramites-etiqueta">
          <i></i>
          SERVICIOS ADMINISTRATIVOS
          <i></i>
        </span>

        <h2>
          Servicios y gestiones
          <span>de trámites y obligaciones.</span>
        </h2>

        <p>
          Apoyo y acompañamiento en la gestión de trámites,
          obligaciones y procesos ante distintas instituciones.
        </p>

      </header>

      <!-- CUADRÍCULA -->
      <div class="tramites-grid">

        <!-- 01 SAT -->
        <article class="tramite-card">
          <div class="tramite-superior">
            <span class="tramite-numero">01</span>

            <div class="tramite-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 3h14v18H5z"/>
                <path d="M8 7h8M8 11h8M8 15h5"/>
                <path d="M15 18h2"/>
              </svg>
            </div>
          </div>

          <span class="tramite-categoria">TRÁMITES FISCALES</span>

          <h3>SAT</h3>

          <p>
            Trámites fiscales, inscripción y actualización del RFC,
            e.firma, CSD, actualización de obligaciones, declaraciones,
            aclaraciones y cumplimiento fiscal.
          </p>

          <span class="tramite-linea"></span>
        </article>

        <!-- 02 IMSS -->
        <article class="tramite-card">
          <div class="tramite-superior">
            <span class="tramite-numero">02</span>

            <div class="tramite-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="7" r="3"/>
                <path d="M5 20c.5-4 2.8-6 7-6s6.5 2 7 6"/>
                <path d="M19 5v6M16 8h6"/>
              </svg>
            </div>
          </div>

          <span class="tramite-categoria">SEGURIDAD SOCIAL</span>

          <h3>IMSS e INFONAVIT</h3>

          <p>
            Movimientos afiliatorios, altas y bajas, cuotas
            obrero-patronales y cumplimiento de obligaciones
            de seguridad social.
          </p>

          <span class="tramite-linea"></span>
        </article>

        <!-- 03 SEFIN -->
        <article class="tramite-card">
          <div class="tramite-superior">
            <span class="tramite-numero">03</span>

            <div class="tramite-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 21h18M5 21V9l7-5 7 5v12"/>
                <path d="M9 21v-7h6v7M9 10h.01M15 10h.01"/>
              </svg>
            </div>
          </div>

          <span class="tramite-categoria">IMPUESTOS ESTATALES</span>

          <h3>SEFIN</h3>

          <p>
            Gestión y cumplimiento de obligaciones fiscales estatales,
            incluyendo el Impuesto Sobre Nóminas (ISN).
          </p>

          <span class="tramite-linea"></span>
        </article>

        <!-- 04 COFEPRIS -->
        <article class="tramite-card">
          <div class="tramite-superior">
            <span class="tramite-numero">04</span>

            <div class="tramite-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/>
                <path d="m8 12 2.5 2.5L16 9"/>
              </svg>
            </div>
          </div>

          <span class="tramite-categoria">
            GESTIÓN ADMINISTRATIVA SANITARIA
          </span>

          <h3>COFEPRIS</h3>

          <p>
            Orientación sobre requisitos y gestión de avisos,
            permisos y trámites sanitarios y de publicidad.
          </p>

          <span class="tramite-linea"></span>
        </article>

        <!-- 05 SAMA -->
        <article class="tramite-card">
          <div class="tramite-superior">
            <span class="tramite-numero">05</span>

            <div class="tramite-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 21c-5-3-8-7-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4-3 8-8 11Z"/>
                <path d="M12 20v-8M9 14l3 3 3-3"/>
              </svg>
            </div>
          </div>

          <span class="tramite-categoria">GESTIÓN AMBIENTAL</span>

          <h3>SAMA</h3>

          <p>
            Orientación y acompañamiento en trámites, requisitos
            y procedimientos administrativos en materia ambiental.
          </p>

          <span class="tramite-linea"></span>
        </article>

        <!-- 06 DEVOLUCIONES -->
        <article class="tramite-card">
          <div class="tramite-superior">
            <span class="tramite-numero">06</span>

            <div class="tramite-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 7h16v13H4z"/>
                <path d="M7 7V4h10v3"/>
                <path d="M8 13h8M12 10v6"/>
                <path d="M8 17h8"/>
              </svg>
            </div>
          </div>

          <span class="tramite-categoria">
            RECUPERACIÓN DE SALDOS
          </span>

          <h3>Devoluciones de impuestos</h3>

          <p>
            Presentación y seguimiento de solicitudes de devolución
            de saldos a favor, atención de requerimientos
            y aclaraciones ante el SAT.
          </p>

          <span class="tramite-linea"></span>
        </article>

        <!-- 07 REGULARIZACIÓN -->
        <article class="tramite-card ">
          <div class="tramite-superior">
            <span class="tramite-numero">07</span>

            <div class="tramite-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 3h14v18H5z"/>
                <path d="M8 8h8M8 12h5"/>
                <path d="m13 16 2 2 4-4"/>
              </svg>
            </div>
          </div>

          <span class="tramite-categoria">REGULARIZACIÓN FISCAL</span>

          <h3>Cumplimiento de obligaciones</h3>

          <p>
            Revisión y atención de obligaciones fiscales pendientes,
            declaraciones y omisiones.
          </p>

          <span class="tramite-linea"></span>
        </article>

        <!-- 08 ASESORÍA -->
        <article class="tramite-card">
          <div class="tramite-superior">
            <span class="tramite-numero">08</span>

            <div class="tramite-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 3a9 9 0 0 0 0 18h1.5"/>
                <path d="M9 9a3 3 0 1 1 5.5 1.7c-1 1.2-2.5 1.5-2.5 3.3"/>
                <path d="M12 17h.01"/>
                <path d="M17 16l2 2 3-4"/>
              </svg>
            </div>
          </div>

          <span class="tramite-categoria">
            ASESORÍA Y ORIENTACIÓN
          </span>

          <h3>Atención personalizada</h3>

          <p>
            Orientación y asesoría en temas fiscales, administrativos,
            laborales y de seguridad social, de acuerdo con cada necesidad.
          </p>

          <span class="tramite-linea"></span>
        </article>

        <!-- 09 CAPACITACIÓN -->
        <article class="tramite-card">
          <div class="tramite-superior">
            <span class="tramite-numero">09</span>

            <div class="tramite-icono">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="m2 9 10-5 10 5-10 5L2 9Z"/>
                <path d="M6 11v5c3.5 3 8.5 3 12 0v-5"/>
                <path d="M22 9v7"/>
              </svg>
            </div>
          </div>

          <span class="tramite-categoria">
            CAPACITACIÓN PROFESIONAL
          </span>

          <h3>Formación para contadores y profesionales</h3>

          <p>
            Capacitación y actualización en temas fiscales,
            contables y administrativos.
          </p>

          <span class="tramite-linea"></span>
        </article>

      </div>

      <!-- CIERRE -->
      <div class="tramites-cierre">
        <span class="cierre-decoracion"></span>

        <p>
          Cada trámite requiere atención particular.
          <strong>
            Cuenta con orientación y acompañamiento durante todo el proceso.
          </strong>
        </p>

        <span class="cierre-decoracion"></span>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* =========================================
   SECCIÓN GENERAL
========================================= */

.seccion-tramites {
  position: relative;
  width: 100%;
  padding: 95px 6% 100px;
  overflow: hidden;
  background: #FAF7F7;
  box-sizing: border-box;
}

.tramites-contenido {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
}

/* =========================================
   ENCABEZADO
========================================= */

.tramites-encabezado {
  max-width: 740px;
  margin: 0 auto 58px;
  text-align: center;
}

.tramites-etiqueta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 18px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
}
.tramites-etiqueta i {
  width: 28px;
  height: 1px;
  background: #CC3535;
}
.tramites-encabezado h2 {
  margin: 0;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.tramites-encabezado h2 span {
  display: block;
  margin-top: 5px;
  color: var(--color-principal);
  font-size: 0.78em;
  font-style: italic;
}

.tramites-encabezado p {
  max-width: 470px;
  margin: 23px auto 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
}
/* =========================================
   CUADRÍCULA
========================================= */

.tramites-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 23px;
  align-items: stretch;
}

/* =========================================
   TARJETAS
========================================= */

.tramite-card {
  --entrada-x: -65px;

  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 275px;
  padding: 28px 26px 37px;
  overflow: hidden;

  background: rgba(255, 255, 255, .96);
  border: 1px solid #E8DADA;
  border-radius: 17px;

  box-shadow:
    0 7px 24px rgba(100, 0, 0, .035);

  box-sizing: border-box;

  opacity: 0;
  transform: translateX(var(--entrada-x)) translateY(12px);

  transition:
    opacity .75s ease,
    transform .85s cubic-bezier(.16, 1, .3, 1),
    border-color .35s ease,
    box-shadow .35s ease,
    background .35s ease;
}

/* Entradas alternadas */

.tramite-card:nth-child(even) {
  --entrada-x: 65px;
}

/* Aparición */

.tramite-card.visible {
  opacity: 1;
  transform: translateX(0) translateY(0);
}

/* Retardos */

.tramite-card:nth-child(1) {
  transition-delay: .02s;
}

.tramite-card:nth-child(2) {
  transition-delay: .09s;
}

.tramite-card:nth-child(3) {
  transition-delay: .16s;
}

.tramite-card:nth-child(4) {
  transition-delay: .23s;
}

.tramite-card:nth-child(5) {
  transition-delay: .30s;
}

.tramite-card:nth-child(6) {
  transition-delay: .37s;
}

.tramite-card:nth-child(7) {
  transition-delay: .44s;
}

.tramite-card:nth-child(8) {
  transition-delay: .51s;
}

.tramite-card:nth-child(9) {
  transition-delay: .58s;
}

/* Decoración superior */

.tramite-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 3px;
  background: linear-gradient(90deg, #BF0000, #CC3535);
  transition: width .5s ease;
}

.tramite-card:hover::before {
  width: 100%;
}

/* Hover */

.tramite-card:hover {
  border-color: rgba(191, 0, 0, .35);

  box-shadow:
    0 18px 38px rgba(100, 0, 0, .09);

  background: #FFFFFF;
  transform: translateY(-6px);
}

/* =========================================
   PARTE SUPERIOR
========================================= */

.tramite-superior {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.tramite-numero {
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 2px;
  opacity: .78;
}

.tramite-icono {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  width: 54px;
  height: 54px;
  flex-shrink: 0;

  color: #BF0000;
  background: linear-gradient(145deg, #FCEEEE, #F8E5E5);
  border: 1px solid rgba(191, 0, 0, .07);
  border-radius: 16px;

  transition:
    background .4s ease,
    color .4s ease,
    transform .45s cubic-bezier(.2, .8, .2, 1),
    box-shadow .4s ease;
}

.tramite-icono::after {
  content: '';
  position: absolute;
  inset: -5px;
  border: 1px solid rgba(191, 0, 0, .13);
  border-radius: 20px;
  opacity: 0;
  transform: scale(.85);
  transition: .4s ease;
}

.tramite-card:hover .tramite-icono {
  color: #FFFFFF;
  background: #BF0000;
  transform: rotate(-5deg) scale(1.05);
  box-shadow: 0 7px 16px rgba(191, 0, 0, .2);
}

.tramite-card:hover .tramite-icono::after {
  opacity: 1;
  transform: scale(1);
}

.tramite-icono svg {
  width: 27px;
  height: 27px;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform .4s ease;
}

.tramite-card:hover .tramite-icono svg {
  transform: scale(1.08);
}

/* =========================================
   TEXTOS
========================================= */

.tramite-categoria {
  display: block;
  margin-bottom: 9px;
  color: #999999;
  font-family: var(--fuente-principal);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.25px;
  line-height: 1.6;
}

.tramite-card h3 {
  margin: 0 0 13px;
  color: #A90000;
  font-family: var(--fuente-principal);
  font-size: 19px;
  font-weight: 800;
  line-height: 1.4;
  transition: color .3s ease;
}

.tramite-card:hover h3 {
  color: #BF0000;
}

.tramite-card p {
  max-width: 100%;
  margin: 0;
  color: #686868;
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
  text-align: justify;
  text-justify: inter-word;
}

/* =========================================
   LÍNEA INFERIOR
========================================= */

.tramite-linea {
  position: absolute;
  right: 26px;
  bottom: 0;
  left: 26px;
  height: 3px;

  background: linear-gradient(
    90deg,
    #BF0000,
    #CC3535,
    rgba(204, 53, 53, 0)
  );

  transform: scaleX(.22);
  transform-origin: left;

  transition: transform .5s cubic-bezier(.2, .8, .2, 1);
}

.tramite-card:hover .tramite-linea {
  transform: scaleX(1);
}

/* =========================================
   TARJETA DESTACADA
========================================= */

.tramite-destacado {
  background: linear-gradient(
    145deg,
    #FFFFFF 15%,
    #FDF5F5 100%
  );
  border-color: #E6CACA;
}

.tramite-destacado .tramite-numero {
  color: #990000;
}

.tramite-destacado .tramite-icono {
  background: #F8E5E5;
}

/* =========================================
   CIERRE
========================================= */

.tramites-cierre {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 48px;
}

.tramites-cierre p {
  max-width: 750px;
  margin: 0;
  color: #777777;
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  line-height: 1.75;
  text-align: center;
}

.tramites-cierre strong {
  color: #BF0000;
  font-weight: 700;
}

.cierre-decoracion {
  width: 35px;
  height: 1px;
  flex-shrink: 0;
  background: #BF0000;
  opacity: .5;
}


/* =========================================
   RESPONSIVE
========================================= */

/* PANTALLAS GRANDES: 1500 px en adelante */
@media (min-width: 1800px) {
  .seccion-tramites {
    padding: 105px 5% 110px;
  }

  .tramites-contenido {
    max-width: 1580px;
  }

  .tramites-encabezado {
    max-width: 900px;
    margin-bottom: 68px;
  }

  .tramites-encabezado h2 {
    font-size: clamp(3.5rem, 3.5vw, 4.5rem);
  }

  .tramites-encabezado p {
    max-width: 600px;
    font-size: 1rem;
  }

  .tramites-grid {
    gap: 28px;
  }

  .tramite-card {
    min-height: 300px;
    padding: 32px 30px 42px;
  }

  .tramite-superior {
    margin-bottom: 28px;
  }

  .tramite-icono {
    width: 60px;
    height: 60px;
  }

  .tramite-icono svg {
    width: 30px;
    height: 30px;
  }

  .tramite-categoria {
    font-size: 11px;
  }

  .tramite-card h3 {
    font-size: 21px;
  }

  .tramite-card p {
    font-size: 0.95rem;
    line-height: 1.8;
  }

  .tramites-cierre {
    margin-top: 58px;
  }

  .tramites-cierre p {
    font-size: 0.95rem;
  }
}

/* LAPTOP Y ESCRITORIOS MEDIANOS */
@media (min-width: 951px) and (max-width: 1499px) {
  .seccion-tramites {
    padding: 85px 5% 90px;
  }

  .tramites-contenido {
    max-width: 1250px;
  }

  .tramites-grid {
    gap: 20px;
  }

  .tramite-card {
    padding: 25px 22px 35px;
  }

  .tramite-card h3 {
    font-size: 18px;
  }

  .tramite-card p {
    font-size: 0.84rem;
  }
}

/* TABLET */
@media (min-width: 601px) and (max-width: 950px) {
  .seccion-tramites {
    padding: 75px 5% 80px;
  }

  .tramites-contenido {
    max-width: 760px;
  }

  .tramites-encabezado {
    max-width: 650px;
    margin-bottom: 42px;
  }

  .tramites-encabezado h2 {
    font-size: clamp(2.5rem, 5vw, 3.2rem);
  }

  .tramites-encabezado p {
    max-width: 540px;
    font-size: 0.85rem;
  }

  .tramites-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .tramite-card {
    min-height: 265px;
    padding: 23px 20px 34px;
  }

  .tramite-superior {
    margin-bottom: 19px;
  }

  .tramite-icono {
    width: 49px;
    height: 49px;
  }

  .tramite-icono svg {
    width: 25px;
    height: 25px;
  }

  .tramite-categoria {
    font-size: 9px;
    letter-spacing: 1px;
  }

  .tramite-card h3 {
    font-size: 17px;
  }

  .tramite-card p {
    font-size: 0.78rem;
    line-height: 1.7;
  }

  .tramites-cierre {
    margin-top: 38px;
  }
}

/* MÓVIL */
@media (max-width: 600px) {
  .seccion-tramites {
    padding: 65px 6% 70px;
  }

  .tramites-contenido {
    width: 100%;
  }

  .tramites-encabezado {
    margin-bottom: 34px;
  }

  .tramites-etiqueta {
    font-size: 9px;
    letter-spacing: 1.4px;
    gap: 8px;
  }

  .tramites-etiqueta i {
    width: 19px;
  }

  .tramites-encabezado h2 {
    font-size: clamp(2.1rem, 8vw, 2.6rem);
    line-height: 1.08;
  }

  .tramites-encabezado p {
    margin-top: 15px;
    font-size: 0.82rem;
    line-height: 1.7;
  }

  .tramites-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .tramite-card {
    min-height: auto;
    padding: 23px 21px 31px;
    border-radius: 15px;
  }

  .tramite-superior {
    margin-bottom: 18px;
  }

  .tramite-icono {
    width: 47px;
    height: 47px;
    border-radius: 14px;
  }

  .tramite-icono svg {
    width: 24px;
    height: 24px;
  }

  .tramite-categoria {
    font-size: 9px;
    letter-spacing: 1.1px;
  }

  .tramite-card h3 {
    font-size: 18px;
  }

  .tramite-card p {
    font-size: 0.8rem;
    line-height: 1.75;
    text-align: justify;
  }

  .tramites-cierre {
    gap: 10px;
    margin-top: 32px;
  }

  .tramites-cierre p {
    font-size: 0.75rem;
    line-height: 1.7;
  }

  .cierre-decoracion {
    width: 15px;
  }

  .tramite-card:nth-child(even) {
    --entrada-x: 45px;
  }

  .tramite-card:nth-child(odd) {
    --entrada-x: -45px;
  }
}

/* MÓVILES PEQUEÑOS */
@media (max-width: 380px) {
  .seccion-tramites {
    padding-right: 5%;
    padding-left: 5%;
  }

  .tramites-encabezado h2 {
    font-size: 2rem;
  }

  .tramite-card {
    padding: 20px 17px 29px;
  }

  .tramite-card h3 {
    font-size: 17px;
  }

  .tramite-card p {
    font-size: 0.76rem;
  }
}

/* ACCESIBILIDAD */
@media (prefers-reduced-motion: reduce) {
  .tramite-card {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .tramite-icono,
  .tramite-icono svg,
  .tramite-icono::after,
  .tramite-linea {
    transition: none;
  }
}
/* =========================================
   CELULAR HORIZONTAL
========================================= */

@media (orientation: landscape)
  and (min-width: 601px)
  and (max-width: 1100px)
  and (max-height: 650px) {

  .seccion-tramites {
    padding: 30px 4% 40px;
  }

  .tramites-contenido {
    max-width: 950px;
  }

  .tramites-encabezado {
    margin-bottom: 25px;
  }

  .tramites-etiqueta {
    font-size: .65rem;
    margin-bottom: 10px;
  }

  .tramites-encabezado h2 {
    font-size: 2.2rem;
    line-height: 1.08;
  }

  .tramites-encabezado p {
    margin-top: 12px;
    font-size: .76rem;
    line-height: 1.45;
  }

  .tramites-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .tramite-card {
    min-height: 0;
    padding: 17px 18px 27px;
    border-radius: 13px;
  }

  .tramite-superior {
    margin-bottom: 12px;
  }

  .tramite-numero {
    font-size: 10px;
  }

  .tramite-icono {
    width: 40px;
    height: 40px;
    border-radius: 12px;
  }

  .tramite-icono svg {
    width: 21px;
    height: 21px;
  }

  .tramite-categoria {
    font-size: 8px;
    letter-spacing: .8px;
    margin-bottom: 5px;
  }

  .tramite-card h3 {
    font-size: 15px;
    line-height: 1.3;
    margin-bottom: 8px;
  }

  .tramite-card p {
    font-size: .72rem;
    line-height: 1.5;
    text-align: justify;
  }

  .tramite-linea {
    right: 18px;
    left: 18px;
  }

  .tramites-cierre {
    margin-top: 25px;
    gap: 12px;
  }

  .tramites-cierre p {
    font-size: .75rem;
    line-height: 1.5;
  }

  .cierre-decoracion {
    width: 22px;
  }
}
/* =========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
========================================= */

@media (min-width: 2400px) and (min-height: 1200px) {

  .seccion-tramites {
    padding: 125px 5% 125px;
  }

  .tramites-contenido {
    max-width: 1900px;
  }

  /* ENCABEZADO */

  .tramites-encabezado {
    max-width: 1100px;
    margin-bottom: 80px;
  }

  .tramites-etiqueta {
    gap: 16px;
    margin-bottom: 25px;
    font-size: 1rem;
  }

  .tramites-etiqueta i {
    width: 38px;
  }

  .tramites-encabezado h2 {
    font-size: 5rem;
    line-height: 1.08;
  }

  .tramites-encabezado p {
    max-width: 750px;
    margin-top: 30px;
    font-size: 1.2rem;
    line-height: 1.85;
  }

  /* CUADRÍCULA */

  .tramites-grid {
    gap: 32px;
  }

  /* TARJETAS */

  .tramite-card {
    min-height: 355px;
    padding: 38px 36px 48px;
    border-radius: 20px;
  }

  .tramite-superior {
    margin-bottom: 32px;
  }

  .tramite-numero {
    font-size: 16px;
    letter-spacing: 2.5px;
  }

  .tramite-icono {
    width: 68px;
    height: 68px;
    border-radius: 19px;
  }

  .tramite-icono svg {
    width: 35px;
    height: 35px;
  }

  .tramite-categoria {
    margin-bottom: 12px;
    font-size: 12px;
    letter-spacing: 1.5px;
  }

  .tramite-card h3 {
    margin-bottom: 17px;
    font-size: 25px;
    line-height: 1.4;
  }

  .tramite-card p {
    font-size: 1.08rem;
    line-height: 1.85;
  }

  .tramite-linea {
    right: 36px;
    left: 36px;
  }

  /* CIERRE */

  .tramites-cierre {
    gap: 30px;
    margin-top: 70px;
  }

  .tramites-cierre p {
    max-width: 950px;
    font-size: 1.1rem;
    line-height: 1.85;
  }

  .cierre-decoracion {
    width: 55px;
  }
}
</style>
