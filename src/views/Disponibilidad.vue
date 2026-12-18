
<template>
  <section id="disponibilidad" class="seccion-disponibilidad">
    <div class="disponibilidad-contenido">

      <header class="disponibilidad-encabezado">
        <span class="disponibilidad-etiqueta">
          ORGANIZA TU ATENCIÓN
        </span>

        <h2>
          Disponibilidad de <span>agenda</span>
        </h2>

        <p>
          Conoce los periodos en los que puedo recibir nuevas solicitudes
          de servicio y planifica tu atención con anticipación.
        </p>
      </header>

      <div class="disponibilidad-leyenda">
        <span class="leyenda-item">
          <span class="indicador saturada"></span>
          Agenda saturada
        </span>

        <span class="leyenda-item">
          <span class="indicador pendiente"></span>
          Consultar disponibilidad
        </span>
      </div>

      <div class="calendario-contenedor">
        <VCalendar
          ref="calendario"
          v-model:pages="paginas"
          :attributes="atributos"
          :initial-page="paginaInicial"
          :first-day-of-week="2"
          locale="es"
          expanded
          borderless
          trim-weeks
          title-position="center"
          @dayclick="seleccionarDia"
        >
          <template #header-title="{ title }">
            <span class="calendario-titulo">
              {{ title }}
            </span>
          </template>
        </VCalendar>
      </div>

      <div class="estado-mes">
        <span
          class="indicador"
          :class="
            estadoSeleccionado === 'saturada'
              ? 'saturada'
              : 'pendiente'
          "
        ></span>

        <div>
          <strong>{{ nombreMesActual }}</strong>
          <p>{{ etiquetas[estadoSeleccionado] }}</p>
        </div>
      </div>

      <footer class="disponibilidad-nota">
        <span class="nota-icono">i</span>

        <p>
          La disponibilidad puede cambiar durante el año.
          Si deseas solicitar un servicio, contáctame para confirmar
          las fechas y conocer las opciones de atención.
        </p>
      </footer>

    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { disponibilidad } from '../data/disponibilidad'

// Referencia del calendario.
const calendario = ref(null)

// Página inicial del calendario.
const paginaInicial = {
  month: 1,
  year: 2027
}

const paginas = ref([paginaInicial])

// Fecha seleccionada por el visitante.
const fechaSeleccionada = ref(null)

// Textos de los estados.
const etiquetas = {
  saturada: 'Agenda saturada',
  pendiente: 'Consultar disponibilidad'
}

// Convierte una fecha a formato AAAA-MM-DD.
const formatoFecha = (fecha) => {
  const anio = fecha.getFullYear()
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')

  return `${anio}-${mes}-${dia}`
}

// Obtiene la configuración de disponibilidad de un año.
const obtenerDisponibilidadAnual = (anio) => {
  return disponibilidad[anio] || {
    mesesSaturados: [],
    fechasSaturadas: []
  }
}

// Comprueba si una fecha está saturada.
const obtenerEstadoFecha = (fecha) => {
  const datos = obtenerDisponibilidadAnual(
    fecha.getFullYear()
  )

  const fechaTexto = formatoFecha(fecha)
  const mes = fecha.getMonth() + 1

  // Primero se comprueba si el día está saturado.
  if (datos.fechasSaturadas.includes(fechaTexto)) {
    return 'saturada'
  }

  // Después se comprueba si el mes completo está saturado.
  if (datos.mesesSaturados.includes(mes)) {
    return 'saturada'
  }

  return 'pendiente'
}

// Estado general del mes visualizado.
const estadoActual = computed(() => {
  const pagina = paginas.value[0]

  if (!pagina) return 'pendiente'

  return obtenerEstadoFecha(
    new Date(pagina.year, pagina.month - 1, 1)
  )
})

// Estado de la fecha seleccionada.
const estadoSeleccionado = computed(() => {
  if (fechaSeleccionada.value) {
    return obtenerEstadoFecha(fechaSeleccionada.value)
  }

  return estadoActual.value
})

// Nombre del mes o fecha seleccionada.
const nombreMesActual = computed(() => {
  if (fechaSeleccionada.value) {
    return new Intl.DateTimeFormat('es-MX', {
      dateStyle: 'long'
    }).format(fechaSeleccionada.value)
  }

  const pagina = paginas.value[0]

  if (!pagina) return ''

  return new Intl.DateTimeFormat('es-MX', {
    month: 'long',
    year: 'numeric'
  }).format(
    new Date(pagina.year, pagina.month - 1, 1)
  )
})

// Selecciona un día del calendario.
const seleccionarDia = (dia) => {
  const fecha = dia?.date ?? dia

  if (!(fecha instanceof Date) || Number.isNaN(fecha.getTime())) {
    return
  }

  fechaSeleccionada.value = new Date(
    fecha.getFullYear(),
    fecha.getMonth(),
    fecha.getDate()
  )
}

// Genera los atributos visuales del calendario.
const atributos = computed(() => {
  const resultado = []

  // Años que se están visualizando.
  const aniosVisibles = new Set(
    paginas.value.map((pagina) => pagina.year)
  )

  // Colores de los meses.
  for (const anio of aniosVisibles) {
    const datos = obtenerDisponibilidadAnual(anio)

    for (let mes = 1; mes <= 12; mes++) {
      const saturada = datos.mesesSaturados.includes(mes)

      resultado.push({
        key: `mes-${anio}-${mes}`,

        dates: {
          start: new Date(anio, mes - 1, 1),
          end: new Date(anio, mes, 0)
        },

        highlight: {
          color: saturada ? 'red' : 'gray',
          fillMode: 'light'
        },

        content: {
          color: saturada ? 'red' : 'gray'
        }
      })
    }
  }

  // Fechas específicas saturadas.
  for (const [anioTexto, datos] of Object.entries(disponibilidad)) {
    for (const fechaTexto of datos.fechasSaturadas || []) {
      const [anio, mes, dia] = fechaTexto.split('-').map(Number)

      resultado.push({
        key: `fecha-saturada-${fechaTexto}`,

        dates: new Date(anio, mes - 1, dia),

        highlight: {
          color: 'red',
          fillMode: 'solid'
        },

        content: {
          color: 'white'
        }
      })
    }
  }

  // Resaltado de la fecha seleccionada.
  if (fechaSeleccionada.value) {
    resultado.push({
      key: 'fecha-seleccionada',

      dates: fechaSeleccionada.value,

      highlight: {
        color: 'red',
        fillMode: 'outline'
      }
    })
  }

  return resultado
})
</script>

<style scoped>
.seccion-disponibilidad {
  width: 100%;
  padding: 110px 7%;
  background: var(--color-fondo, #FFFFFF);
}

.disponibilidad-contenido {
  max-width: 900px;
  margin: 0 auto;
}

.disponibilidad-encabezado {
  max-width: 720px;
  margin: 0 auto 38px;
  text-align: center;
}

.disponibilidad-etiqueta {
  display: inline-block;
  margin-bottom: 15px;
  color: var(--color-principal, #BF0000);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.disponibilidad-encabezado h2 {
  margin: 0 0 16px;
  color: var(--color-texto, #252525);
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.5rem, 5vw, 3.8rem);
  font-weight: 600;
  line-height: 1.1;
}

.disponibilidad-encabezado h2 span {
  color: var(--color-principal, #BF0000);
}

.disponibilidad-encabezado p {
  margin: 0;
  color: var(--color-texto-secundario, #666666);
  font-size: 1rem;
  line-height: 1.8;
}

.disponibilidad-leyenda {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 25px;
  margin-bottom: 25px;
}

.leyenda-item {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--color-texto-secundario, #666666);
  font-size: 0.84rem;
}

.indicador {
  display: inline-block;
  width: 10px;
  height: 10px;
  flex-shrink: 0;
  border-radius: 50%;
}

.indicador.saturada {
  background: #BF0000;
}

.indicador.pendiente {
  background: #A3A3A3;
}

.calendario-contenedor {
  max-width: 560px;
  margin: 0 auto;
  padding: 25px;
  border: 1px solid var(--color-borde, #E8DADA);
  border-radius: 18px;
  background: #FFFFFF;
  box-shadow: 0 12px 35px rgba(37, 37, 37, 0.06);
}

.calendario-titulo {
  color: var(--color-texto, #252525);
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.8rem;
  font-weight: 700;
  text-transform: capitalize;
}

.calendario-contenedor :deep(.vc-container) {
  width: 100%;
  font-family: 'Montserrat', sans-serif;
  border: none;
}

.calendario-contenedor :deep(.vc-header) {
  padding: 5px 0 22px;
}

.calendario-contenedor :deep(.vc-arrow) {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: #BF0000;
  background: #FAF7F7;
  transition: background 0.2s ease;
}

.calendario-contenedor :deep(.vc-arrow:hover) {
  background: #F2E5E5;
}

.calendario-contenedor :deep(.vc-weekday) {
  color: #777777;
  font-size: 0.72rem;
  font-weight: 700;
}

.calendario-contenedor :deep(.vc-day-content) {
  width: 36px;
  height: 36px;
  font-size: 0.82rem;
  font-weight: 500;
  transition: transform 0.2s ease;
}

.calendario-contenedor :deep(.vc-day-content:hover) {
  transform: scale(1.08);
}

.estado-mes {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 22px auto 0;
  padding: 17px;
  max-width: 560px;
  border-radius: 12px;
  background: #FAF7F7;
}

.estado-mes .indicador {
  width: 12px;
  height: 12px;
}

.estado-mes strong {
  display: block;
  color: var(--color-texto, #252525);
  font-size: 0.9rem;
  text-transform: capitalize;
}

.estado-mes p {
  margin: 4px 0 0;
  color: var(--color-texto-secundario, #666666);
  font-size: 0.8rem;
}

.disponibilidad-nota {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  max-width: 720px;
  margin: 30px auto 0;
  padding: 18px 22px;
  border-radius: 10px;
  background: #FAF7F7;
}

.nota-icono {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  border: 1px solid #BF0000;
  border-radius: 50%;
  color: #BF0000;
  font-family: serif;
  font-size: 0.85rem;
  font-weight: 700;
}

.disponibilidad-nota p {
  margin: 0;
  color: var(--color-texto-secundario, #666666);
  font-size: 0.85rem;
  line-height: 1.7;
}

@media (max-width: 600px) {
  .seccion-disponibilidad {
    padding: 75px 5%;
  }

  .calendario-contenedor {
    padding: 15px 8px;
  }

  .calendario-contenedor :deep(.vc-day-content) {
    width: 32px;
    height: 32px;
  }

  .disponibilidad-leyenda {
    gap: 14px;
  }

  .disponibilidad-nota {
    padding: 15px;
  }
}
</style>
