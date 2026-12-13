
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const secciones = [
  { id: 'presentacion', nombre: 'Presentación' },
  { id: 'perfil', nombre: 'Perfil' },
  { id: 'valores', nombre: 'Valores' },
  { id: 'servicios', nombre: 'Servicios' },
  { id: 'estadisticas', nombre: 'Estadísticas' },
  { id: 'cobertura', nombre: 'Cobertura' },
  { id: 'disponibilidad', nombre: 'Disponibilidad' },
  { id: 'contacto', nombre: 'Contacto' },
  { id: 'historia', nombre: 'Historia' },
  { id: 'galeria', nombre: 'Galería' }
]

const seccionActiva = ref('presentacion')

let observador = null

function irASeccion(id) {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

onMounted(() => {
  observador = new IntersectionObserver(
    (entradas) => {
      const visibles = entradas
        .filter((entrada) => entrada.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

      if (visibles.length > 0) {
        seccionActiva.value = visibles[0].target.id
      }
    },
    {
      rootMargin: '-15% 0px -65% 0px',
      threshold: [0, 0.25, 0.5, 0.75]
    }
  )

  secciones.forEach(({ id }) => {
    const elemento = document.getElementById(id)

    if (elemento) {
      observador.observe(elemento)
    }
  })
})

onUnmounted(() => {
  observador?.disconnect()
})
</script>

<template>
  <aside class="indice-lateral" aria-label="Índice del sitio">
    <p class="indice-titulo">ÍNDICE</p>

    <nav class="indice-navegacion" aria-label="Secciones del sitio">
      <ul>
        <li
          v-for="(seccion, index) in secciones"
          :key="seccion.id"
        >
          <a
            :href="`#${seccion.id}`"
            class="indice-enlace"
            :class="{ activo: seccionActiva === seccion.id }"
            :aria-current="
              seccionActiva === seccion.id ? 'location' : undefined
            "
            @click.prevent="irASeccion(seccion.id)"
          >
            <span class="indice-numero">
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <span>{{ seccion.nombre }}</span>
          </a>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<style scoped>
/* Índice lateral de escritorio */

.indice-lateral {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 250px;
  padding: 40px 20px;
  background: var(--color-fondo);
  border-right: 1px solid var(--color-borde);
  overflow-y: auto;
  z-index: 9999;
}

.indice-titulo {
  margin: 0 0 25px;
  color: var(--color-secundario);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
}

.indice-navegacion ul {
  display: flex;
  flex-direction: column;
  gap: 6px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.indice-enlace {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  color: var(--color-texto);
  text-decoration: none;
  border-left: 2px solid transparent;
  transition: color 0.2s ease, background 0.2s ease;
}

.indice-enlace:hover {
  color: var(--color-principal);
  background: var(--color-fondo-suave);
}

.indice-enlace.activo {
  color: var(--color-principal);
  border-left-color: var(--color-principal);
  font-weight: 700;
  background: #f8eaea;
}

.indice-numero {
  color: var(--color-secundario);
  font-size: 12px;
  font-weight: 600;
}

.indice-enlace.activo .indice-numero {
  color: var(--color-principal);
}

.indice-enlace:focus-visible {
  outline: 2px solid var(--color-principal);
  outline-offset: 3px;
}

/* Índice fijo para celular */

@media (max-width: 768px) {
  .indice-lateral {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: auto;
    width: 100%;
    height: auto;
    padding: 12px 16px 10px;
    background: var(--color-fondo);
    border-right: none;
    border-bottom: 1px solid var(--color-borde);
    overflow: visible;
    z-index: 9999;
  }

  .indice-titulo {
    margin: 0 0 10px;
    font-size: 11px;
  }

  .indice-navegacion {
    width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: thin;
    -webkit-overflow-scrolling: touch;
  }

  .indice-navegacion ul {
    flex-direction: row;
    align-items: center;
    gap: 20px;
    width: max-content;
    padding: 0 0 5px;
  }

  .indice-enlace {
    display: inline-flex;
    gap: 6px;
    padding: 5px 0;
    white-space: nowrap;
    border-left: none;
    border-bottom: 2px solid transparent;
    font-size: 13px;
  }

  .indice-enlace.activo {
    border-left: none;
    border-bottom-color: var(--color-principal);
    background: transparent;
  }

  .indice-numero {
    font-size: 10px;
  }
}
</style>
