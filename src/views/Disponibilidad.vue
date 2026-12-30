
<script setup>
import { computed, ref } from 'vue'
import { disponibilidad } from '../data/disponibilidad'

const hoy = new Date()

const paginaInicial = {
  month: hoy.getMonth() + 1,
  year: hoy.getFullYear()
}

const fechaFinal = new Date(
  paginaInicial.year,
  paginaInicial.month + 2,
  0
)

const paginaFinal = {
  month: fechaFinal.getMonth() + 1,
  year: fechaFinal.getFullYear()
}

const paginas = ref([{ ...paginaInicial }])
const fechaSeleccionada = ref(null)

const nombresMeses = [
  'enero', 'febrero', 'marzo', 'abril',
  'mayo', 'junio', 'julio', 'agosto',
  'septiembre', 'octubre', 'noviembre', 'diciembre'
]

const obtenerNombreMes = (mes, anio) =>
  `${nombresMeses[mes - 1]} de ${anio}`

const obtenerDisponibilidadAnual = (anio) => {
  return disponibilidad[anio] || disponibilidad
}

const obtenerFechaTexto = (fecha) => {
  return [
    fecha.getFullYear(),
    String(fecha.getMonth() + 1).padStart(2, '0'),
    String(fecha.getDate()).padStart(2, '0')
  ].join('-')
}

// DOMINGOS NO LABORABLES
const esDomingo = (fecha) => {
  return fecha.getDay() === 0 //||fecha.getDay()==6
}

const mesSaturado = (mes, anio) => {
  const datos = obtenerDisponibilidadAnual(anio)
  return datos?.mesesSaturados?.includes(mes) || false
}

const fechaSaturada = (fecha) => {
  const datos = obtenerDisponibilidadAnual(fecha.getFullYear())
  return datos?.fechasSaturadas?.includes(obtenerFechaTexto(fecha)) || false
}

const fechaDescanso = (fecha) => {
  const datos = obtenerDisponibilidadAnual(fecha.getFullYear())
  return datos?.fechasDescanso?.includes(obtenerFechaTexto(fecha)) || false
}

const diaSaturado = (fecha) => {
  return (
    mesSaturado(fecha.getMonth() + 1, fecha.getFullYear()) ||
    fechaSaturada(fecha)
  )
}

// ATRIBUTOS DEL CALENDARIO
const atributos = computed(() => {
  const resultado = []

  for (let desplazamiento = 0; desplazamiento < 3; desplazamiento++) {
    const fechaMes = new Date(
      paginaInicial.year,
      paginaInicial.month - 1 + desplazamiento,
      1
    )

    const anio = fechaMes.getFullYear()
    const mes = fechaMes.getMonth()
    const ultimoDia = new Date(anio, mes + 1, 0).getDate()

    for (let dia = 1; dia <= ultimoDia; dia++) {
      const fecha = new Date(anio, mes, dia)

      // Los domingos no reciben círculos de color
      if (esDomingo(fecha)) continue

      const descanso = fechaDescanso(fecha)
      const saturada = !descanso && diaSaturado(fecha)

      const colorFondo = descanso
        ? '#222222'
        : saturada
          ? '#BF0000'
          : '#C8C8C8'

      const colorTexto = descanso || saturada
        ? '#FFFFFF'
        : '#000000'

      resultado.push({
        key: `dia-${anio}-${mes + 1}-${dia}`,
        dates: fecha,
        highlight: {
          style: {
            backgroundColor: colorFondo
          },
          contentStyle: {
            color: colorTexto,
            fontWeight: '600'
          }
        }
      })
    }
  }

  return resultado
})

// SELECCIÓN DE FECHAS
const seleccionarDia = (dia) => {
  if (!dia?.date || esDomingo(dia.date)) return

  fechaSeleccionada.value = dia.date
}

const mesVisible = computed(() => {
  const pagina = paginas.value?.[0] || paginaInicial
  return obtenerNombreMes(pagina.month, pagina.year)
})

const estadoSeleccionado = computed(() => {
  if (!fechaSeleccionada.value) return null

  if (fechaDescanso(fechaSeleccionada.value)) {
    return 'Día de descanso'
  }

  return diaSaturado(fechaSeleccionada.value)
    ? 'Agenda saturada'
    : 'Consultar disponibilidad'
})

const textoFechaSeleccionada = computed(() => {
  if (!fechaSeleccionada.value) return ''

  return fechaSeleccionada.value.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
})
</script>

<template>
  <section id="disponibilidad" class="seccion-disponibilidad">
    <div class="disponibilidad-contenido">

      <!-- ENCABEZADO -->
      <header class="disponibilidad-encabezado">
        <div class="disponibilidad-etiqueta">
          <span></span>
          AGENDA Y DISPONIBILIDAD
          <span></span>
        </div>

        <h2>Planea tus servicios con anticipación.</h2>

        <p>
          Organizamos nuestros espacios de atención para 
          ofrecerte un servicio profesional, personalizado 
          y de calidad. Consulta la disponibilidad antes 
          de solicitar tu servicio.
        </p>
      </header>

      <!-- AGENDA -->
      <div class="agenda-panel">

        <div class="agenda-encabezado">

          <div class="agenda-identidad">
            <span class="agenda-marca"></span>
            AGENDA DE ATENCIÓN
          </div>

          <!-- LEYENDA -->
          <div class="agenda-leyenda">

            <div class="leyenda-item">
              <span class="leyenda-punto saturado"></span>
              <span>Agenda saturada</span>
            </div>

            <div class="leyenda-item">
              <span class="leyenda-punto disponible"></span>
              <span>Consultar disponibilidad</span>
            </div>

            <div class="leyenda-item">
              <span class="leyenda-punto descanso"></span>
              <span>Día de descanso</span>
            </div>

          </div>
        </div>

        <!-- CALENDARIO -->
        <div class="calendario">
          <VCalendar
            v-model:pages="paginas"
            :attributes="atributos"
            :initial-page="paginaInicial"
            :min-page="paginaInicial"
            :max-page="paginaFinal"
            :columns="1"
            :rows="1"
            :first-day-of-week="2"
            locale="es"
            expanded
            borderless
            trim-weeks
            title-position="center"
            @dayclick="seleccionarDia"
          />
        </div>

        <!-- PIE DEL CALENDARIO -->
        <div class="agenda-pie">

          <div class="mes-visible">
            <span class="mes-punto"></span>
            {{ mesVisible }}
          </div>

          <span class="instruccion">
            Selecciona una fecha para consultar su estado
          </span>

        </div>

        <!-- FECHA SELECCIONADA -->
        <Transition name="revelar">
          <div v-if="fechaSeleccionada" class="detalle-fecha">

            <div class="detalle-fecha-icono">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
                <path d="m9 15 2 2 4-4" />
              </svg>
            </div>

            <div class="detalle-fecha-texto">
              <span>FECHA SELECCIONADA</span>
              <strong>{{ textoFechaSeleccionada }}</strong>
            </div>

            <div
              class="detalle-estado"
              :class="{
                'detalle-saturado': estadoSeleccionado === 'Agenda saturada',
                'detalle-disponible': estadoSeleccionado === 'Consultar disponibilidad',
                'detalle-descanso': estadoSeleccionado === 'Día de descanso'
              }"
            >
              <span class="detalle-estado-punto"></span>
              {{ estadoSeleccionado }}
            </div>

          </div>
        </Transition>

      </div>

      <!-- NOTA INFERIOR -->
      <footer class="nota-disponibilidad">
        <span class="nota-decoracion"></span>

        <p>
          La disponibilidad puede cambiar. Consulta antes de programar tu atención.
        </p>

        <span class="nota-decoracion"></span>
      </footer>

    </div>
  </section>
</template>

<style scoped>
/* ========================================
   SECCIÓN GENERAL
======================================== */

.seccion-disponibilidad {
  position: relative;
  padding: 85px 5% 100px;
  overflow: hidden;
  background: #ffffff;
}

.disponibilidad-contenido {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

/* ========================================
   ENCABEZADO
======================================== */

.disponibilidad-encabezado {
  max-width: 850px;
  margin: 0 auto 38px;
  text-align: center;
}

.disponibilidad-etiqueta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: var(--color-principal, #BF0000);
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .76rem;
  font-weight: 700;
  letter-spacing: .19em;
}

.disponibilidad-etiqueta span {
  display: block;
  width: 55px;
  height: 1px;
  background: #a67c43;
}

.disponibilidad-encabezado h2 {
  margin: 10px 0 5px;
  color: #211719;
  font-family: var(--fuente-marca, 'Cormorant Garamond', serif);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  line-height: 1.05;
  font-weight: 600;
  letter-spacing: -.035em;
}

.disponibilidad-encabezado p {
  max-width: 650px;
  margin: 8px auto 0;
  color: #382b2b;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .88rem;
  font-style: italic;
  line-height: 1.75;
}

/* ========================================
   PANEL DE AGENDA
======================================== */

.agenda-panel {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 36px 27px;
  background:  #FAF7F7;
  border: 1px solid #DCC2C2;
  border-radius: 12px;
  box-shadow: 0 15px 32px rgba(90, 25, 25, .12);
}

.agenda-encabezado {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 17px;
  padding: 23px 0;
  border-bottom: 1px solid #eee5e1;
}

.agenda-identidad {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #514143;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .67rem;
  font-weight: 700;
  letter-spacing: .15em;
}

.agenda-marca {
  width: 7px;
  height: 7px;
  background: #A67C43;
  border-radius: 50%;
}

.agenda-leyenda {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 17px;
}

.leyenda-item {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #6e6262;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .68rem;
  font-weight: 500;
}

.leyenda-punto {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
}

.leyenda-punto.saturado {
  background: #BF0000;
}

.leyenda-punto.disponible {
  background: #C8C8C8;
}

.leyenda-punto.descanso {
  background: #222222;
}

/* ========================================
   CALENDARIO
======================================== */

.calendario {
  width: 100%;
  max-width: 440px;
  margin: 28px auto 23px;
  padding: 15px;
  background: #FFFFFF;
  border: 1px solid #E8DADA;
  border-radius: 18px;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  overflow: hidden;
}

.calendario :deep(.vc-title) {
  padding: 7px 12px;
  color: #211719;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .95rem;
  font-weight: 700;
  text-transform: capitalize;
  background: transparent;
}

.calendario :deep(.vc-arrow) {
  width: 34px;
  height: 34px;
  color: #716464;
  background: transparent;
  border-radius: 50%;
  transition: color .25s ease, background .25s ease;
}

.calendario :deep(.vc-arrow:hover) {
  color: #BF0000;
  background: #f8eeee;
}

.calendario :deep(.vc-weekday) {
  padding-bottom: 12px;
  color: #8b7d7d;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .04em;
  text-transform: uppercase;
}

.calendario :deep(.vc-day-content) {
  width: 34px;
  height: 34px;
  margin: 2px auto;
  border-radius: 50%;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .75rem;
  font-weight: 600;
}

/* DOMINGOS NO LABORABLES */

.calendario :deep(.vc-day:nth-child(7n + 1) .vc-day-content) {
  cursor: default;
}

/* ========================================
   PIE DEL CALENDARIO
======================================== */

.agenda-pie {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid #eee5e1;
}

.mes-visible {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #514143;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .76rem;
  font-weight: 600;
  text-transform: capitalize;
}

.mes-punto {
  width: 6px;
  height: 6px;
  background: #BF0000;
  border-radius: 50%;
}

.instruccion {
  color: #8b7d7d;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .68rem;
  font-weight: 400;
}

/* ========================================
   FECHA SELECCIONADA
======================================== */

.detalle-fecha {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 21px;
  padding: 17px;
  background: #ffffff;
  border-left: 2px solid var(--color-principal, #BF0000);
 
}

.detalle-fecha-icono {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  color: #BF0000;
  background: #fffdfb;
  border: 1px solid #e8deda;
  border-radius: 50%;
}

.detalle-fecha-icono svg {
  width: 18px;
  height: 18px;
}

.detalle-fecha-texto {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 5px;
}

.detalle-fecha-texto span {
  color: #8b7d7d;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .62rem;
  font-weight: 700;
  letter-spacing: .12em;
}

.detalle-fecha-texto strong {
  color: #211719;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .82rem;
  font-weight: 600;
  text-transform: capitalize;
}

.detalle-estado {
  display: flex;
  align-items: center;
  gap: 7px;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .69rem;
  font-weight: 600;
  white-space: nowrap;
}

.detalle-estado-punto {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.detalle-saturado {
  color: #BF0000;
}

.detalle-saturado .detalle-estado-punto {
  background: #BF0000;
}

.detalle-disponible {
  color: #8A8585;
}

.detalle-disponible .detalle-estado-punto {
  background: #C8C8C8;
}

.detalle-descanso {
  color: #222222;
}

.detalle-descanso .detalle-estado-punto {
  background: #222222;
}

/* ========================================
   NOTA INFERIOR
======================================== */

.nota-disponibilidad {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 27px;
}

.nota-disponibilidad p {
  margin: 0;
  color: #776b6b;
  font-family: var(--fuente-principal, 'Montserrat', sans-serif);
  font-size: .72rem;
  line-height: 1.7;
  text-align: center;
}

.nota-decoracion {
  width: 28px;
  height: 1px;
  flex-shrink: 0;
  background: #c9ad8c;
}

/* ========================================
   TRANSICIÓN
======================================== */

.revelar-enter-active,
.revelar-leave-active {
  transition: opacity .25s ease, transform .25s ease;
}

.revelar-enter-from,
.revelar-leave-to {
  opacity: 0;
  transform: translateY(7px);
}

/* ========================================
   TABLET
======================================== */

@media (max-width: 950px) {
  .seccion-disponibilidad {
    padding: 75px 25px 85px;
  }

  .agenda-panel {
    max-width: 680px;
  }
}

/* ========================================
   MÓVIL
======================================== */

@media (max-width: 650px) {
  .seccion-disponibilidad {
    padding: 65px 20px 75px;
  }

  .disponibilidad-encabezado {
    margin-bottom: 30px;
  }

  .disponibilidad-etiqueta {
    gap: 10px;
    font-size: .65rem;
    letter-spacing: .15em;
  }

  .disponibilidad-etiqueta span {
    width: 30px;
  }

  .disponibilidad-encabezado h2 {
    font-size: 2.5rem;
  }

  .disponibilidad-encabezado p {
    font-size: .82rem;
  }

  .agenda-panel {
    padding: 0 16px 21px;
  }

  .agenda-encabezado {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .agenda-leyenda {
    gap: 15px;
  }

  .calendario {
    margin-top: 22px;
  }

  .calendario :deep(.vc-day-content) {
    width: 32px;
    height: 32px;
  }

  .agenda-pie {
    align-items: flex-start;
    flex-direction: column;
  }

  .detalle-fecha {
    flex-wrap: wrap;
  }

  .detalle-estado {
    width: 100%;
    padding-left: 52px;
  }

  .nota-disponibilidad {
    gap: 8px;
  }

  .nota-disponibilidad p {
    font-size: .65rem;
  }

  .nota-decoracion {
    width: 14px;
  }
}

@media (max-width: 380px) {
  .agenda-panel {
    padding-right: 9px;
    padding-left: 9px;
  }

  .calendario :deep(.vc-day-content) {
    width: 29px;
    height: 29px;
    font-size: .7rem;
  }
}
/* ========================================
   TABLET VERTICAL 1080 × 1920
   CORREGIR ALTURA DE DISPONIBILIDAD
======================================== */

@media (min-width: 1800px) and (max-width: 1800px)
  and (orientation: portrait) {

  .seccion-disponibilidad {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
/* ========================================
   ESCRITORIO 1920 × 1080
   CORREGIR ALTURA DE DISPONIBILIDAD
======================================== */

@media (min-width: 1900px) and (max-width: 1950px)
  and (orientation: landscape) {

  .seccion-disponibilidad {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
