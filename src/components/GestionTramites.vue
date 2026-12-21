
<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

let observador = null

onMounted(() => {
  const tarjetas = document.querySelectorAll(
    '.seccion-tramites .tramite-card'
  )

  observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible')
        } else {
          entrada.target.classList.remove('visible')
        }
      })
    },
    {
      threshold: 0.2
    }
  )

  tarjetas.forEach((tarjeta) => {
    observador.observe(tarjeta)
  })
})

onBeforeUnmount(() => {
  if (observador) {
    observador.disconnect()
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
          Gestión y trámites
          <span>administrativos.</span>
        </h2>

        <p>
          Apoyo y acompañamiento en la gestión de trámites,
          obligaciones y procesos ante distintas instituciones.
        </p>
      </header>

      <!-- TARJETAS -->
      <div class="tramites-grid">

        <!-- SAT -->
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

          <span class="tramite-categoria">ADMINISTRACIÓN TRIBUTARIA</span>
          <h3>SAT</h3>
          <p>
            Trámites fiscales, actualización de obligaciones,
            RFC, e.firma, CSD y cumplimiento fiscal.
          </p>
          <span class="tramite-linea"></span>
        </article>

        <!-- IMSS E INFONAVIT -->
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

          <span class="tramite-categoria">OBLIGACIONES PATRONALES</span>
          <h3>IMSS e INFONAVIT</h3>
          <p>
            Movimientos afiliatorios y gestión de
            obligaciones patronales.
          </p>
          <span class="tramite-linea"></span>
        </article>

        <!-- SEFIN -->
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

          <span class="tramite-categoria">GESTIÓN ESTATAL</span>
          <h3>SEFIN</h3>
          <p>
            Gestión de obligaciones estatales,
            incluyendo el Impuesto Sobre Nóminas (ISN).
          </p>
          <span class="tramite-linea"></span>
        </article>

        <!-- COFEPRIS -->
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

          <span class="tramite-categoria">REGULACIÓN SANITARIA</span>
          <h3>COFEPRIS</h3>
          <p>
            Avisos, permisos y trámites sanitarios
            y de publicidad.
          </p>
          <span class="tramite-linea"></span>
        </article>

        <!-- SAMA -->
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
            Gestión de trámites y requisitos
            ambientales.
          </p>
          <span class="tramite-linea"></span>
        </article>

        <!-- DEVOLUCIONES -->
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
            Presentación y seguimiento de solicitudes
            de devolución de saldos a favor.
          </p>
          <span class="tramite-linea"></span>
        </article>

        <!-- REGULARIZACIÓN -->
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

          <span class="tramite-categoria">CUMPLIMIENTO FISCAL</span>
          <h3>Regularización fiscal</h3>
          <p>
            Revisión y atención de obligaciones
            pendientes.
          </p>
          <span class="tramite-linea"></span>
        </article>

      </div>

      <!-- CIERRE -->
      <div class="tramites-cierre">
        <span class="cierre-decoracion"></span>
        <p>
          Cada trámite requiere atención particular.
          <strong>Cuenta con orientación durante el proceso.</strong>
        </p>
        <span class="cierre-decoracion"></span>
      </div>

    </div>
  </section>
</template>

<style scoped>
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
}

/* TARJETAS Y APARICIÓN */
.tramite-card {
  position: relative;
  min-height: 250px;
  padding: 27px 25px 30px;
  overflow: hidden;
  background: rgba(255, 255, 255, .9);
  border: 1px solid #E8DADA;
  border-radius: 17px;
  box-shadow: 0 8px 25px rgba(100, 0, 0, .035);
  box-sizing: border-box;

  opacity: 0;
  transform: translateY(35px);

  transition:
    opacity .7s ease,
    transform .7s cubic-bezier(.2, .8, .2, 1),
    border-color .35s ease,
    box-shadow .35s ease;
}

/* TARJETA VISIBLE */
.tramite-card.visible {
  opacity: 1;
  transform: translateY(0);
}

/* RETRASO PROGRESIVO */
.tramite-card:nth-child(1) {
  transition-delay: 0s;
}

.tramite-card:nth-child(2) {
  transition-delay: .08s;
}

.tramite-card:nth-child(3) {
  transition-delay: .16s;
}

.tramite-card:nth-child(4) {
  transition-delay: .08s;
}

.tramite-card:nth-child(5) {
  transition-delay: .16s;
}

.tramite-card:nth-child(6) {
  transition-delay: .24s;
}

.tramite-card:nth-child(7) {
  transition-delay: .32s;
}

/* HOVER */
.tramite-card:hover {
  transform: translateY(-7px);
  border-color: rgba(191, 0, 0, .45);
  box-shadow: 0 16px 35px rgba(100, 0, 0, .09);
}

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

.tramite-icono {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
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

.tramite-categoria {
  display: block;
  margin-bottom: 8px;
  color: #999999;
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.2px;
}

.tramite-card h3 {
  margin: 0 0 12px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 21px;
  font-weight: 800;
  line-height: 1.35;
}

.tramite-card p {
  max-width: 340px;
  margin: 0;
  color: #686868;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  line-height: 1.8;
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

/* TARJETA DESTACADA */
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
    min-height: 235px;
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
    padding: 23px 21px 27px;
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
