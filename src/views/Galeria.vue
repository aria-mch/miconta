
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const fotografias = [
  {
    id: 1,
    titulo: 'Conferencias profesionales',
    categoria: 'CONFERENCIAS',
    imagen: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 2,
    titulo: 'Encuentros de trabajo',
    categoria: 'REUNIONES',
    imagen: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 3,
    titulo: 'Intercambio de experiencias',
    categoria: 'NETWORKING',
    imagen: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 4,
    titulo: 'Capacitación y aprendizaje',
    categoria: 'CAPACITACIÓN',
    imagen: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 5,
    titulo: 'Colaboración profesional',
    categoria: 'COLABORACIÓN',
    imagen: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 6,
    titulo: 'Participación en eventos',
    categoria: 'EVENTOS',
    imagen: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=85'
  }
]

const indiceActual = ref(0)

let intervalo = null

// AVANCE AUTOMÁTICO

function iniciarAutoplay() {
  detenerAutoplay()

  intervalo = setInterval(() => {
    cambiarFotografia(1)
  }, 5000)
}

function detenerAutoplay() {
  if (intervalo !== null) {
    clearInterval(intervalo)
    intervalo = null
  }
}

// CAMBIAR FOTOGRAFÍA

function cambiarFotografia(direccion) {
  indiceActual.value =
    (indiceActual.value + direccion + fotografias.length) %
    fotografias.length
}

function siguiente() {
  cambiarFotografia(1)
  iniciarAutoplay()
}

function anterior() {
  cambiarFotografia(-1)
  iniciarAutoplay()
}

function seleccionar(indice) {
  indiceActual.value = indice
  iniciarAutoplay()
}

// CICLO DE VIDA

onMounted(() => {
  iniciarAutoplay()
})

onUnmounted(() => {
  detenerAutoplay()
})
</script>

<template>
  <section id="galeria" class="seccion-galeria">

    <div class="galeria-contenedor">

      <!-- ENCABEZADO -->
      <header class="galeria-encabezado">
        <span class="galeria-etiqueta">
          EXPERIENCIAS QUE SUMAN
        </span>

        <h2>
          Presente en espacios
          <span>que generan experiencias.</span>
        </h2>

        <p>
          Una mirada a los encuentros, actividades y espacios
          de aprendizaje y colaboración profesional.
        </p>
      </header>

      <!-- CARRUSEL -->
      <div class="galeria-carrusel">

        <div class="galeria-fotografia">

          <Transition name="cambio-foto" mode="out-in">
            <div
              :key="fotografias[indiceActual].id"
              class="fotografia-principal"
            >
              <img
                :src="fotografias[indiceActual].imagen"
                :alt="fotografias[indiceActual].titulo"
                loading="lazy"
              />

              <div class="fotografia-overlay"></div>

              <div class="fotografia-informacion">
                <span>
                  {{ fotografias[indiceActual].categoria }}
                </span>

                <h3>
                  {{ fotografias[indiceActual].titulo }}
                </h3>
              </div>
            </div>
          </Transition>

          <span class="galeria-decoracion"></span>

        </div>

        <!-- CONTROLES -->
        <div class="galeria-controles">

          <span class="galeria-contador">
            {{ String(indiceActual + 1).padStart(2, '0') }}
            <span>/</span>
            {{ String(fotografias.length).padStart(2, '0') }}
          </span>

          <div class="galeria-indicadores">
            <button
              v-for="(foto, indice) in fotografias"
              :key="foto.id"
              :class="{ activo: indiceActual === indice }"
              @click="seleccionar(indice)"
              :aria-label="`Ver fotografía ${indice + 1}`"
              :aria-current="indiceActual === indice ? 'true' : undefined"
            ></button>
          </div>

          <div class="galeria-flechas">
            <button
              @click="anterior"
              aria-label="Fotografía anterior"
            >
              ←
            </button>

            <button
              @click="siguiente"
              aria-label="Fotografía siguiente"
            >
              →
            </button>
          </div>

        </div>

      </div>

      <!-- MINIATURAS -->
      <div class="galeria-miniaturas">

        <button
          v-for="(foto, indice) in fotografias"
          :key="foto.id"
          class="miniatura"
          :class="{ seleccionada: indiceActual === indice }"
          @click="seleccionar(indice)"
          :aria-label="`Seleccionar ${foto.titulo}`"
        >
          <img
            :src="foto.imagen"
            :alt="foto.titulo"
            loading="lazy"
          />
        </button>

      </div>

      <p class="galeria-nota">
        
      </p>

    </div>
  </section>
</template>

<style scoped>
.seccion-galeria {
  position: relative;
  padding: 90px 5%;
  background: #FFFFFF;
  overflow: hidden;
}

.galeria-contenedor {
  max-width: 1100px;
  margin: 0 auto;
}

/* ENCABEZADO */

.galeria-encabezado {
  max-width: 720px;
  margin: 0 auto 55px;
  text-align: center;
}

.galeria-etiqueta {
  display: inline-block;
  margin-bottom: 17px;
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2.5px;
}

.galeria-encabezado h2 {
  margin: 0;
  color: #252525;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 700;
  line-height: 1.3;
}

.galeria-encabezado h2 span {
  display: block;
  color: #BF0000;
}

.galeria-encabezado p {
  max-width: 560px;
  margin: 18px auto 0;
  color: #777777;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  line-height: 1.9;
}

/* FOTOGRAFÍA PRINCIPAL */

.galeria-carrusel {
  max-width: 900px;
  margin: 0 auto;
}

.galeria-fotografia {
  position: relative;
  padding: 0 15px 15px 0;
}

.fotografia-principal {
  position: relative;
  height: 480px;
  overflow: hidden;
  background: #F5EEEE;
  border-radius: 4px;
}

.fotografia-principal img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fotografia-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(30, 0, 0, .75),
    transparent 65%
  );
}

.fotografia-informacion {
  position: absolute;
  left: 45px;
  right: 30px;
  bottom: 38px;
}

.fotografia-informacion span {
  display: inline-block;
  margin-bottom: 12px;
  color: #FFFFFF;
  font-family: 'Montserrat', sans-serif;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 2px;
}

.fotografia-informacion h3 {
  margin: 0;
  color: #FFFFFF;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(22px, 3vw, 30px);
  font-weight: 700;
}

.galeria-decoracion {
  position: absolute;
  top: 15px;
  right: 0;
  bottom: 0;
  left: 15px;
  z-index: -1;
  border: 2px solid #BF0000;
}

/* TRANSICIÓN */

.cambio-foto-enter-active,
.cambio-foto-leave-active {
  transition: opacity .3s ease;
}

.cambio-foto-enter-from,
.cambio-foto-leave-to {
  opacity: 0;
}

/* CONTROLES */

.galeria-controles {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 870px;
  margin: 28px auto 0;
}

.galeria-contador {
  color: #BF0000;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 2px;
}

.galeria-contador span {
  margin: 0 5px;
  color: #BBBBBB;
}

.galeria-indicadores {
  display: flex;
  align-items: center;
  gap: 9px;
}

.galeria-indicadores button {
  width: 7px;
  height: 7px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #DDCACA;
  cursor: pointer;
  transition: all .3s ease;
}

.galeria-indicadores button.activo {
  width: 25px;
  border-radius: 10px;
  background: #BF0000;
}

.galeria-flechas {
  display: flex;
  gap: 10px;
}

.galeria-flechas button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid #E8DADA;
  border-radius: 50%;
  background: #FFFFFF;
  color: #BF0000;
  font-size: 20px;
  cursor: pointer;
  transition: .3s ease;
}

.galeria-flechas button:hover {
  color: #FFFFFF;
  background: #BF0000;
  border-color: #BF0000;
}

/* MINIATURAS */

.galeria-miniaturas {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  max-width: 870px;
  margin: 28px auto 0;
}

.miniatura {
  position: relative;
  height: 85px;
  padding: 0;
  overflow: hidden;
  border: 2px solid transparent;
  background: #F5EEEE;
  cursor: pointer;
  opacity: .65;
  transition: .3s ease;
}

.miniatura img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.miniatura:hover,
.miniatura.seleccionada {
  border-color: #BF0000;
  opacity: 1;
}

.galeria-nota {
  margin: 22px 0 0;
  color: #999999;
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  text-align: center;
}

/* RESPONSIVE */

@media (max-width: 650px) {
  .seccion-galeria {
    padding: 65px 20px;
  }

  .galeria-encabezado {
    margin-bottom: 35px;
  }

  .galeria-encabezado h2 {
    font-size: 27px;
  }

  .galeria-encabezado p {
    font-size: 12px;
  }

  .galeria-fotografia {
    padding: 0 9px 9px 0;
  }

  .fotografia-principal {
    height: 340px;
  }

  .fotografia-informacion {
    left: 22px;
    right: 15px;
    bottom: 25px;
  }

  .fotografia-informacion h3 {
    font-size: 21px;
  }

  .galeria-controles {
    margin-top: 22px;
  }

  .galeria-indicadores {
    gap: 6px;
  }

  .galeria-flechas button {
    width: 36px;
    height: 36px;
  }

  .galeria-miniaturas {
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 22px;
  }

  .miniatura {
    height: 75px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cambio-foto-enter-active,
  .cambio-foto-leave-active,
  .galeria-indicadores button,
  .galeria-flechas button,
  .miniatura {
    transition: none;
  }
}
</style>
