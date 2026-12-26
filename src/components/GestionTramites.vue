
<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

let observador = null

onMounted(() => {
  const tarjetas = document.querySelectorAll(
    '.seccion-tramites .tramite-card'
  )

  // Si no existe IntersectionObserver, las tarjetas
  // permanecen visibles.
  if (!('IntersectionObserver' in window)) return

  observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible')
          observador.unobserve(entrada.target)
        }
      })
    },
    {
      threshold: 0.05
    }
  )

  tarjetas.forEach((tarjeta) => {
    observador.observe(tarjeta)
  })
})

onBeforeUnmount(() => {
  if (observador) {
    observador.disconnect()
    observador = null
  }
})
</script>

<template>
  <section id="gestion-tramites" class="seccion-tramites">
    <div class="tramites-contenido">

      <!-- ENCABEZADO -->
      <header class="tramites-encabezado">
        <span class="tramites-etiqueta">
          <i></i>
          SERVICIOS ADMINISTRATIVOS
          <i></i>
        </span>

        <h2>
          SERVICIOS Y GESTIONES
          <span>Gestión de trámites y obligaciones.</span>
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
          <span class="tramite-categoria">GESTIÓN ADMINISTRATIVA SANITARIA</span>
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
          <span class="tramite-categoria">RECUPERACIÓN DE SALDOS</span>
          <h3>Devoluciones de impuestos</h3>
          <p>
            Presentación y seguimiento de solicitudes de devolución
            de saldos a favor, atención de requerimientos
            y aclaraciones ante el SAT.
          </p>
          <span class="tramite-linea"></span>
        </article>

        <!-- 07 REGULARIZACIÓN -->
        <article class="tramite-card tramite-destacado">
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
          <span class="tramite-categoria">ASESORÍA Y ORIENTACIÓN</span>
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
          <span class="tramite-categoria">CAPACITACIÓN PROFESIONAL</span>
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
/* SECCIÓN */
.seccion-tramites {
  position: relative;
  width: 100%;
  padding: 85px 6% 90px;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 45%, #FCEEEE 0%, transparent 55%),
    #FFFFFF;
  box-sizing: border-box;
}

.tramites-contenido {
  max-width: 1200px;
  margin: 0 auto;
}

/* ENCABEZADO */
.tramites-encabezado {
  max-width: 720px;
  margin: 0 auto 55px;
  text-align: center;
}

.tramites-etiqueta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 18px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.tramites-etiqueta i {
  width: 27px;
  height: 1px;
  background: #CC3535;
}

.tramites-encabezado h2 {
  margin: 0;
  color: #252525;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(32px, 4vw, 46px);
  font-weight: 700;
  line-height: 1.25;
}

.tramites-encabezado h2 span {
  display: block;
  color: #BF0000;
}

.tramites-encabezado p {
  max-width: 590px;
  margin: 18px auto 0;
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 15px;
  line-height: 1.8;
}

/* CUADRÍCULA */
.tramites-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}

/* TARJETAS */
.tramite-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 260px;
  padding: 27px 25px 34px;
  overflow: hidden;
  background: rgba(255, 255, 255, .95);
  border: 1px solid #E8DADA;
  border-radius: 17px;
  box-shadow: 0 8px 25px rgba(100, 0, 0, .035);
  box-sizing: border-box;

  /* VISIBLES INCLUSO ANTES DE LA ANIMACIÓN */
  opacity: 1;
  transform: translateY(0);

  transition:
    opacity .65s ease,
    transform .65s cubic-bezier(.2, .8, .2, 1),
    border-color .35s ease,
    box-shadow .35s ease;
}

/* ANIMACIÓN DE ENTRADA */
.tramite-card.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ESTADO INICIAL SOLO SI EL OBSERVADOR ESTÁ ACTIVO */
@media (prefers-reduced-motion: no-preference) {
  .tramite-card:not(.visible) {
    transform: translateY(18px);
  }
}

/* RETARDOS */
.tramite-card:nth-child(3n + 1) {
  transition-delay: 0s;
}

.tramite-card:nth-child(3n + 2) {
  transition-delay: .08s;
}

.tramite-card:nth-child(3n) {
  transition-delay: .16s;
}

/* HOVER */
.tramite-card:hover {
  transform: translateY(-7px);
  border-color: rgba(191, 0, 0, .45);
  box-shadow: 0 16px 35px rgba(100, 0, 0, .09);
}

/* SUPERIOR */
.tramite-superior {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 23px;
}

.tramite-numero {
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
  opacity: .75;
}

/* ICONOS */
.tramite-icono {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  color: #BF0000;
  background: #FCEEEE;
  border-radius: 15px;
  transition:
    background .35s ease,
    color .35s ease,
    transform .35s ease;
}

.tramite-card:hover .tramite-icono {
  color: #FFFFFF;
  background: #BF0000;
  transform: rotate(-5deg);
}

.tramite-icono svg {
  width: 26px;
  height: 26px;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* TEXTOS */
.tramite-categoria {
  display: block;
  margin-bottom: 8px;
  color: #999999;
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.2px;
  line-height: 1.6;
}

.tramite-card h3 {
  margin: 0 0 12px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.4;
}

.tramite-card p {
  max-width: 100%;
  margin: 0;
  color: #686868;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  line-height: 1.8;
  text-align: justify;
  text-justify: inter-word;
}

/* LÍNEA INFERIOR */
.tramite-linea {
  position: absolute;
  right: 25px;
  bottom: 0;
  left: 25px;
  height: 3px;
  background: linear-gradient(90deg, #BF0000, #CC3535, transparent);
  transform: scaleX(.25);
  transform-origin: left;
  transition: transform .4s ease;
}

.tramite-card:hover .tramite-linea {
  transform: scaleX(1);
}

/* DESTACADA */
.tramite-destacado {
  background: linear-gradient(145deg, #FFFFFF, #FCEEEE);
}

/* CIERRE */
.tramites-cierre {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 45px;
}

.tramites-cierre p {
  margin: 0;
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 1.7;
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

/* TABLET */
@media (max-width: 950px) {
  .tramites-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .tramite-card {
    min-height: 245px;
  }
}

/* MÓVIL */
@media (max-width: 600px) {
  .seccion-tramites {
    padding: 65px 20px 60px;
  }

  .tramites-encabezado {
    margin-bottom: 35px;
  }

  .tramites-encabezado h2 {
    font-size: 29px;
  }

  .tramites-encabezado p {
    font-size: 12px;
  }

  .tramites-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .tramite-card {
    min-height: auto;
    padding: 23px 21px 29px;
    border-radius: 14px;
  }

  .tramite-superior {
    margin-bottom: 17px;
  }

  .tramite-icono {
    width: 46px;
    height: 46px;
  }

  .tramite-icono svg {
    width: 23px;
    height: 23px;
  }

  .tramite-card h3 {
    font-size: 19px;
  }

  .tramite-card p {
    font-size: 12px;
  }

  .tramites-cierre {
    gap: 10px;
    margin-top: 30px;
  }

  .tramites-cierre p {
    font-size: 11px;
  }

  .cierre-decoracion {
    width: 15px;
  }
}

/* ACCESIBILIDAD */
@media (prefers-reduced-motion: reduce) {
  .tramite-card,
  .tramite-icono,
  .tramite-linea {
    transition: none;
  }

  .tramite-card {
    opacity: 1;
    transform: none;
  }
}
</style>
