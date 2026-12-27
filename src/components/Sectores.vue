
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const seccion = ref(null)
const visible = ref(false)
let observador = null

const sectores = [
  {
    numero: '01',
    nombre: 'Sector agropecuario',
    descripcion:
      'Agricultura, ganadería, insumos agropecuarios y organizaciones del sector.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 76H83M25 76V48L50 34L75 48V76" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M38 76V57H62V76M50 34V20" stroke="currentColor" stroke-width="3"/>
      <path d="M50 20C36 20 32 12 32 12C44 9 51 14 50 20ZM50 20C52 9 64 8 64 8C68 19 59 24 50 20Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M12 84H88" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    numero: '02',
    nombre: 'Comercio y establecimientos comerciales',
    descripcion:
      'Abarrotes, papelerías, ropa, joyerías, materiales para construcción y desechables.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 42L26 20H74L82 42V79H18V42Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M14 42C14 53 29 53 29 42C29 53 43 53 43 42C43 53 57 53 57 42C57 53 71 53 71 42C71 53 86 53 86 42" stroke="currentColor" stroke-width="3"/>
      <path d="M35 79V58H51V79M60 57H72V68H60V57Z" stroke="currentColor" stroke-width="3"/>
    </svg>`
  },
  {
    numero: '03',
    nombre: 'Alimentos y bebidas',
    descripcion:
      'Panaderías, carnicerías, cafeterías, jugos, chorizo, chicharrones, granos y productos secos.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 52H82C82 69 68 81 50 81C32 81 18 69 18 52Z" stroke="currentColor" stroke-width="3"/>
      <path d="M13 48H87M34 38C28 30 38 26 34 18M50 38C44 30 54 26 50 18M66 38C60 30 70 26 66 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M39 81V87H61V81" stroke="currentColor" stroke-width="3"/>
    </svg>`
  },
  {
    numero: '04',
    nombre: 'Servicios profesionales de salud',
    descripcion:
      'Neumología, medicina interna, cardiología, oftalmología, cirugía cardiotorácica y pediatría.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="35" stroke="currentColor" stroke-width="3"/>
      <path d="M50 30V70M30 50H70" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="43" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 5"/>
    </svg>`
  },
  {
    numero: '05',
    nombre: 'Servicios profesionales, técnicos y especializados',
    descripcion:
      'Arquitectura, pintura, mantenimiento eléctrico, mecánica automotriz, reparación de radiadores, fotografía y publicidad.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="13" stroke="currentColor" stroke-width="3"/>
      <path d="M50 13V23M50 77V87M13 50H23M77 50H87M24 24L31 31M69 69L76 76M76 24L69 31M31 69L24 76" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="29" stroke="currentColor" stroke-width="3"/>
      <circle cx="50" cy="50" r="4" fill="currentColor"/>
    </svg>`
  },
  {
    numero: '06',
    nombre: 'Educación y capacitación',
    descripcion:
      'Elaboración de guías de estudio y preparación para ENARM y otros exámenes.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 27C30 21 41 23 50 30V78C41 71 30 69 18 75V27Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M82 27C70 21 59 23 50 30V78C59 71 70 69 82 75V27Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M27 39H40M27 49H40M60 39H73M60 49H73" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    numero: '07',
    nombre: 'Servicios financieros y de intermediación',
    descripcion:
      'Intermediación y servicios relacionados con comisiones bancarias.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 37L50 17L87 37H13Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path d="M20 78H80M14 86H86M27 42V76M43 42V76M57 42V76M73 42V76" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 26V31" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    numero: '08',
    nombre: 'Personas físicas con ingresos por salarios',
    descripcion:
      'Maestros y trabajadores bajo el régimen de sueldos y salarios.',
    icono: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="32" r="15" stroke="currentColor" stroke-width="3"/>
      <path d="M20 81C20 63 33 52 50 52C67 52 80 63 80 81" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M15 85H85" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  }
]

onMounted(() => {
  observador = new IntersectionObserver(
    ([entrada]) => {
      if (entrada.isIntersecting) {
        visible.value = true
      } else {
        visible.value = false
      }
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -35px 0px'
    }
  )

  if (seccion.value) {
    observador.observe(seccion.value)
  }
})

onBeforeUnmount(() => {
  observador?.disconnect()
})
</script>

<template>
  <section
    id="sectores"
    ref="seccion"
    class="seccion-sectores"
    :class="{ 'seccion-visible': visible }"
  >
    <div class="decoracion decoracion-uno"></div>
    <div class="decoracion decoracion-dos"></div>

    <div class="contenido-sectores">

      <header class="encabezado-sectores">
        <span class="sobretitulo">
          CONOCEMOS TU ACTIVIDAD
        </span>

        <h2>
          Sectores y actividades
          <span>que atendemos</span>
        </h2>

        <p>
          Brindamos atención contable y administrativa a distintas
          actividades económicas, comprendiendo las particularidades
          y necesidades de cada una.
        </p>

        <div class="linea-encabezado"></div>
      </header>

      <div class="rejilla-sectores">
        <article
          v-for="(sector, indice) in sectores"
          :key="sector.numero"
          class="tarjeta-sector"
          :class="indice % 2 === 0 ? 'entrada-izquierda' : 'entrada-derecha'"
          :style="{ '--indice': indice }"
        >
          <div class="visual-sector">
            <div class="aro aro-externo"></div>
            <div class="aro aro-intermedio"></div>

            <div class="circulo-sector">
              <span class="numero-sector">
                {{ sector.numero }}
              </span>

              <div
                class="icono-sector"
                v-html="sector.icono"
              ></div>

              <span class="punto-circulo"></span>
            </div>
          </div>

          <div class="informacion-sector">
            <span class="numero-etiqueta">
              ACTIVIDAD {{ sector.numero }}
            </span>

            <h3>{{ sector.nombre }}</h3>

            <p>{{ sector.descripcion }}</p>

            <div class="linea-sector"></div>
          </div>
        </article>
      </div>

      <div class="cierre-sectores">
        <span class="punto-cierre"></span>

        <p>
          Cada actividad tiene necesidades particulares.
          <strong>Estamos para acompañarte.</strong>
        </p>

        <span class="punto-cierre"></span>
      </div>

    </div>
  </section>
</template>

<style scoped>
.seccion-sectores {
  position: relative;
  width: 100%;
  padding: 105px 6% 90px;
  overflow: hidden;
  background: linear-gradient(
    135deg,
    #ffffff 0%,
    #faf7f7 55%,
    #ffffff 100%
  );
  isolation: isolate;
}

.decoracion {
  position: absolute;
  z-index: -1;
  pointer-events: none;
  border-radius: 50%;
}

.decoracion-uno {
  width: 430px;
  height: 430px;
  top: -220px;
  right: -150px;
  border: 1px solid rgba(191, 0, 0, 0.07);
  box-shadow:
    0 0 0 35px rgba(191, 0, 0, 0.018),
    0 0 0 75px rgba(191, 0, 0, 0.012);
}

.decoracion-dos {
  width: 350px;
  height: 350px;
  bottom: -210px;
  left: -160px;
  background: rgba(191, 0, 0, 0.025);
}

.contenido-sectores {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
}

/* ENCABEZADO */

.encabezado-sectores {
  max-width: 780px;
  margin: 0 auto 65px;
  text-align: center;
  opacity: 0;
  transform: translateY(45px);
  transition:
    opacity 0.8s ease,
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}

.seccion-visible .encabezado-sectores {
  opacity: 1;
  transform: translateY(0);
}

.sobretitulo {
  display: inline-block;
  margin-bottom: 15px;
  color: #bf0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 3px;
}

.encabezado-sectores h2 {
  margin: 0;
  color: #292323;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.6rem, 5vw, 4rem);
  font-weight: 600;
  line-height: 1.05;
}

.encabezado-sectores h2 span {
  display: block;
  color: #bf0000;
  font-style: italic;
}

.encabezado-sectores p {
  max-width: 650px;
  margin: 20px auto 0;
  color: #625b5b;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.94rem;
  line-height: 1.9;
}

.linea-encabezado {
  width: 55px;
  height: 2px;
  margin: 27px auto 0;
  background: #bf0000;
}

/* REJILLA: SIEMPRE DOS COLUMNAS */

.rejilla-sectores {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  align-items: stretch;
  column-gap: 65px;
  row-gap: 60px;
  width: 100%;
  max-width: 950px;
  margin: 0 auto;
}

/* MOVIMIENTO DE LLEGADA */

.tarjeta-sector {
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  opacity: 0;
  visibility: hidden;

  transition:
    opacity 0.7s ease,
    transform 1.05s cubic-bezier(0.16, 1, 0.3, 1),
    visibility 0s linear 1.05s;

  transition-delay:
    calc(var(--indice) * 110ms),
    calc(var(--indice) * 110ms),
    0s;

  will-change: transform, opacity;
}

/* Las tarjetas pares llegan desde la izquierda */

.entrada-izquierda {
  transform: translate3d(-130px, 35px, 0) scale(0.88);
}

/* Las tarjetas impares llegan desde la derecha */

.entrada-derecha {
  transform: translate3d(130px, 35px, 0) scale(0.88);
}

/* Posición final */

.seccion-visible .tarjeta-sector {
  opacity: 1;
  visibility: visible;
  transform: translate3d(0, 0, 0) scale(1);
  transition:
    opacity 0.7s ease,
    transform 1.05s cubic-bezier(0.16, 1, 0.3, 1),
    visibility 0s;
}

/* CÍRCULOS */

.visual-sector {
  position: relative;
  width: 178px;
  height: 178px;
  display: grid;
  place-items: center;
  margin-bottom: 24px;
  flex-shrink: 0;
}

.aro {
  position: absolute;
  border-radius: 50%;
  transition:
    transform 0.65s ease,
    border-color 0.5s ease;
}

.aro-externo {
  inset: 0;
  border: 1px solid rgba(191, 0, 0, 0.18);
}

.aro-intermedio {
  inset: 9px;
  border: 1px dashed rgba(191, 0, 0, 0.24);
}

.circulo-sector {
  position: relative;
  width: 142px;
  height: 142px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #bf0000;
  background: radial-gradient(
    circle at 35% 25%,
    #ffffff 0%,
    #ffffff 45%,
    #fceeee 100%
  );
  border: 1px solid rgba(191, 0, 0, 0.18);
  box-shadow:
    0 12px 30px rgba(80, 20, 20, 0.07),
    inset 0 0 20px rgba(191, 0, 0, 0.035);
  transition:
    transform 0.5s ease,
    box-shadow 0.5s ease;
}

.numero-sector {
  position: absolute;
  top: 19px;
  left: 23px;
  color: #bf0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1px;
}

.icono-sector {
  width: 65px;
  height: 65px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #bf0000;
  transition: transform 0.4s ease;
}

.icono-sector :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
}

.punto-circulo {
  position: absolute;
  right: 25px;
  bottom: 25px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #bf0000;
  box-shadow: 0 0 0 5px rgba(191, 0, 0, 0.09);
}

/* INFORMACIÓN Y ALTURAS UNIFORMES */

.informacion-sector {
  flex: 1;
  width: 100%;
  max-width: 390px;
  display: grid;
  grid-template-rows: 24px 88px 1fr 20px;
  align-items: start;
}

.numero-etiqueta {
  align-self: center;
  margin: 0;
  color: #bf0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 1px;
}

.informacion-sector h3 {
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0 8px;
  color: #302828;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.08;
  text-wrap: balance;
}

.informacion-sector p {
  width: 100%;
  align-self: start;
  margin: 0;
  color: #655d5d;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.82rem;
  line-height: 1.8;
  text-align: center;
  overflow-wrap: break-word;
}

.linea-sector {
  width: 35px;
  height: 2px;
  align-self: end;
  margin: 0 auto;
  background: rgba(191, 0, 0, 0.45);
  transition:
    width 0.4s ease,
    background 0.4s ease;
}

/* HOVER */

.tarjeta-sector:hover .aro-externo {
  transform: scale(1.06);
  border-color: rgba(191, 0, 0, 0.4);
}

.tarjeta-sector:hover .aro-intermedio {
  transform: rotate(18deg);
  border-color: rgba(191, 0, 0, 0.45);
}

.tarjeta-sector:hover .circulo-sector {
  transform: translateY(-5px);
  box-shadow: 0 18px 35px rgba(80, 20, 20, 0.12);
}

.tarjeta-sector:hover .icono-sector {
  transform: scale(1.1);
}

.tarjeta-sector:hover .linea-sector {
  width: 65px;
  background: #bf0000;
}

/* CIERRE */

.cierre-sectores {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin: 75px auto 0;
  padding-top: 25px;
  border-top: 1px solid rgba(191, 0, 0, 0.12);
  text-align: center;
}

.cierre-sectores p {
  margin: 0;
  color: #6a6060;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.78rem;
  line-height: 1.8;
}

.cierre-sectores strong {
  color: #bf0000;
}

.punto-cierre {
  width: 6px;
  height: 6px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #bf0000;
}

/* TABLET */

@media (max-width: 900px) {
  .seccion-sectores {
    padding: 85px 5% 75px;
  }

  .rejilla-sectores {
    column-gap: 35px;
    row-gap: 55px;
    max-width: 760px;
  }

  .visual-sector {
    width: 160px;
    height: 160px;
  }

  .circulo-sector {
    width: 130px;
    height: 130px;
  }

  .informacion-sector {
    grid-template-rows: 24px 90px 1fr 20px;
  }

  .informacion-sector h3 {
    font-size: 1.6rem;
  }

  .entrada-izquierda {
    transform: translate3d(-85px, 30px, 0) scale(0.9);
  }

  .entrada-derecha {
    transform: translate3d(85px, 30px, 0) scale(0.9);
  }
}

/* CELULAR */

@media (max-width: 600px) {
  .seccion-sectores {
    padding: 70px 17px 65px;
  }

  .encabezado-sectores {
    margin-bottom: 43px;
  }

  .sobretitulo {
    font-size: 0.64rem;
    letter-spacing: 2px;
  }

  .encabezado-sectores h2 {
    font-size: clamp(2.35rem, 9vw, 3.2rem);
  }

  .encabezado-sectores p {
    margin-top: 15px;
    font-size: 0.82rem;
    line-height: 1.8;
  }

  .rejilla-sectores {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 15px;
    row-gap: 42px;
    max-width: 100%;
  }

  .visual-sector {
    width: 125px;
    height: 125px;
    margin-bottom: 17px;
  }

  .aro-intermedio {
    inset: 6px;
  }

  .circulo-sector {
    width: 103px;
    height: 103px;
  }

  .numero-sector {
    top: 13px;
    left: 17px;
    font-size: 0.57rem;
  }

  .icono-sector {
    width: 49px;
    height: 49px;
  }

  .punto-circulo {
    right: 17px;
    bottom: 17px;
    width: 6px;
    height: 6px;
  }

  .informacion-sector {
    max-width: 100%;
    grid-template-rows: 22px 88px 1fr 20px;
    padding: 0 2px;
  }

  .numero-etiqueta {
    font-size: 0.53rem;
    letter-spacing: 0.5px;
  }

  .informacion-sector h3 {
    font-size: 1.3rem;
    line-height: 1.05;
    padding: 0 2px;
  }

  .informacion-sector p {
    font-size: 0.7rem;
    line-height: 1.7;
  }

  .entrada-izquierda {
    transform: translate3d(-55px, 25px, 0) scale(0.9);
  }

  .entrada-derecha {
    transform: translate3d(55px, 25px, 0) scale(0.9);
  }

  .cierre-sectores {
    gap: 9px;
    margin-top: 48px;
    padding-top: 20px;
  }

  .cierre-sectores p {
    font-size: 0.69rem;
    line-height: 1.7;
  }
}

/* CELULARES PEQUEÑOS */

@media (max-width: 380px) {
  .seccion-sectores {
    padding-right: 12px;
    padding-left: 12px;
  }

  .rejilla-sectores {
    column-gap: 10px;
    row-gap: 35px;
  }

  .visual-sector {
    width: 112px;
    height: 112px;
  }

  .circulo-sector {
    width: 92px;
    height: 92px;
  }

  .icono-sector {
    width: 43px;
    height: 43px;
  }

  .informacion-sector {
    grid-template-rows: 22px 92px 1fr 20px;
  }

  .informacion-sector h3 {
    font-size: 1.18rem;
  }

  .informacion-sector p {
    font-size: 0.66rem;
    line-height: 1.65;
  }

  .numero-etiqueta {
    font-size: 0.49rem;
  }

  .entrada-izquierda {
    transform: translate3d(-40px, 20px, 0) scale(0.92);
  }

  .entrada-derecha {
    transform: translate3d(40px, 20px, 0) scale(0.92);
  }
}

/* ACCESIBILIDAD */

@media (prefers-reduced-motion: reduce) {
  .tarjeta-sector,
  .encabezado-sectores,
  .aro,
  .circulo-sector,
  .icono-sector,
  .linea-sector {
    transition: none !important;
    transform: none !important;
    opacity: 1 !important;
    visibility: visible !important;
  }
}
</style>
