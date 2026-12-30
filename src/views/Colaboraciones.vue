```vue
<script setup>
const numeroWhatsApp = '524941126177'

const mensaje = encodeURIComponent(
  'Hola, Brenda. Me interesa proponerte una colaboración.'
)

const enlaceWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`

const tiposColaboracion = [
  {
    titulo: 'Alianzas comerciales',
    descripcion:
      'Conectemos negocios y profesionales para crear nuevas oportunidades.'
  },
  {
    titulo: 'Intercambio de servicios',
    descripcion:
      'Compartamos servicios y conocimientos que aporten valor a ambas partes.'
  },
  {
    titulo: 'Proyectos conjuntos',
    descripcion:
      'Desarrollemos ideas y actividades mediante el trabajo en equipo.'
  }
]
</script>

<template>
  <section id="colaboraciones" class="seccion-colaboraciones">
    <div class="colaboraciones-contenedor">

      <!-- ENCABEZADO -->
      <header class="colaboraciones-encabezado">
        <span class="colaboraciones-etiqueta">
          COLABORACIONES
        </span>

        <h2>
          Crezcamos trabajando
          <span>en conjunto.</span>
        </h2>

        <!--
        <p>
          Estoy abierta a conocer nuevas propuestas, conectar con otros
          negocios y crear oportunidades de colaboración.
        </p>
        -->
      </header>

      <!-- TIPOS DE COLABORACIÓN -->
      <div class="colaboraciones-lista">
        <article
          v-for="(colaboracion, index) in tiposColaboracion"
          :key="index"
          class="colaboracion-item"
        >
          <span class="colaboracion-numero">
            0{{ index + 1 }}
          </span>

          <h3>{{ colaboracion.titulo }}</h3>

          <p>{{ colaboracion.descripcion }}</p>
        </article>
      </div>

      <!-- INVITACIÓN -->
      <div class="colaboraciones-contacto">
        <div class="contacto-texto">
          <h3>¿Tienes una propuesta?</h3>

          <p>
            Escríbeme y conversemos sobre cómo podemos colaborar.
          </p>
        </div>

        <a
          :href="enlaceWhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          class="colaboraciones-boton"
          aria-label="Proponer una colaboración por WhatsApp"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            class="whatsapp-icono"
          >
            <path
              fill="currentColor"
              d="M20.52 3.48A11.85 11.85 0 0 0 12.08 0C5.47 0 .09 5.37.08 11.98c0 2.11.55 4.17 1.6 5.98L0 24l6.2-1.63a11.94 11.94 0 0 0 5.87 1.49h.01c6.6 0 11.98-5.37 11.99-11.98a11.9 11.9 0 0 0-3.55-8.4ZM12.08 21.83h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.68.97.98-3.59-.23-.37a9.9 9.9 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.9-9.9a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7c-.01 5.46-4.45 9.9-9.94 9.9Zm5.43-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.81.38-.28.3-1.06 1.03-1.06 2.5s1.09 2.9 1.24 3.1c.15.2 2.14 3.27 5.19 4.59.73.32 1.3.51 1.74.65.73.23 1.39.2 1.91.12.58-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z"
            />
          </svg>

          <span>Proponer una colaboración</span>
        </a>
      </div>

    </div>
  </section>
</template>

<style scoped>

/* =================================
   SECCIÓN
================================= */

.seccion-colaboraciones {
  width: 100%;
  padding: 75px 4% 60px;
  background: #ffffff;
  overflow: hidden;
}

.colaboraciones-contenedor {
  width: 100%;
  max-width: 1800px;
  margin: 0 auto;
}

/* =================================
   ENCABEZADO
================================= */

.colaboraciones-encabezado {
  width: 100%;
  max-width: 720px;
  margin: 0 auto 40px;
  text-align: center;
}

.colaboraciones-etiqueta {
  display: inline-block;
  margin-bottom: 18px;
  color: var(--color-principal);
  font-family: var(--fuente-principal);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.19em;
}

.colaboraciones-encabezado h2 {
  margin: 0;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: clamp(2.8rem, 4.5vw, 3.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.colaboraciones-encabezado h2 span {
  display: block;
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-weight: 600;
}

.colaboraciones-encabezado p {
  max-width: 470px;
  margin: 23px auto 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.88rem;
  font-weight: 400;
  line-height: 1.75;
}

/* =================================
   TARJETAS
================================= */

.colaboraciones-lista {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 45px;
}

.colaboracion-item {
  padding: 28px;
  background: #FFFFFF;
  border: 1px solid #E8DADA;
  transition:
    border-color 0.3s ease,
    transform 0.3s ease;
}

.colaboracion-item:hover {
  border-color: var(--color-principal);
  transform: translateY(-3px);
}

.colaboracion-numero {
  display: block;
  margin-bottom: 20px;
  color: var(--color-principal);
  font-family: var(--fuente-marca);
  font-size: 2rem;
  font-weight: 600;
  line-height: 1;
}

.colaboracion-item h3 {
  margin: 0 0 12px;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: 1.55rem;
  font-weight: 600;
  line-height: 1.15;
}

.colaboracion-item p {
  margin: 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.84rem;
  font-weight: 400;
  line-height: 1.7;
}

/* =================================
   INVITACIÓN
================================= */

.colaboraciones-contacto {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  padding: 35px;
  background: #FFFFFF;
  border: 1px solid #E8DADA;
}

.contacto-texto {
  max-width: 600px;
}

.contacto-texto h3 {
  margin: 0 0 8px;
  color: var(--color-texto);
  font-family: var(--fuente-marca);
  font-size: 1.9rem;
  font-weight: 600;
  line-height: 1.15;
}

.contacto-texto p {
  margin: 0;
  color: var(--color-texto-secundario);
  font-family: var(--fuente-principal);
  font-size: 0.85rem;
  font-weight: 400;
  line-height: 1.6;
}

/* =================================
   BOTÓN WHATSAPP
================================= */

.colaboraciones-boton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-shrink: 0;
  min-height: 50px;
  padding: 0 22px;

  color: #FFFFFF !important;
  background: var(--color-principal);
  border: 1px solid var(--color-principal);

  text-decoration: none;
  font-family: var(--fuente-principal);
  font-size: 0.78rem;
  font-weight: 700;

  transition:
    background 0.3s ease,
    box-shadow 0.3s ease;
}

.colaboraciones-boton:hover,
.colaboraciones-boton:focus-visible {
  color: #FFFFFF !important;
  background: #990000;
  border-color: #990000;
  box-shadow: 0 5px 15px rgba(191, 0, 0, 0.18);
}

.colaboraciones-boton span {
  color: #FFFFFF !important;
  font-family: var(--fuente-principal);
}

.whatsapp-icono {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: #FFFFFF !important;
}

/* =================================
   TABLET
================================= */

@media (max-width: 768px) {

  .colaboraciones-lista {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .colaboracion-item {
    padding: 25px;
  }

  .colaboraciones-contacto {
    align-items: flex-start;
    flex-direction: column;
    padding: 30px;
  }

  .colaboraciones-boton {
    width: 100%;
  }

}

/* =================================
   MÓVIL
================================= */

@media (max-width: 480px) {

  .seccion-colaboraciones {
    padding: 65px 16px 50px;
  }

  .colaboraciones-encabezado {
    margin-bottom: 30px;
  }

  .colaboraciones-encabezado h2 {
    font-size: 2.5rem;
  }

  .colaboraciones-encabezado p {
    font-size: 0.88rem;
    line-height: 1.75;
    text-align: justify;
  }

  .colaboraciones-lista {
    gap: 14px;
    margin-bottom: 35px;
  }

  .colaboracion-item {
    padding: 23px;
  }

  .colaboracion-numero {
    margin-bottom: 15px;
  }

  .colaboracion-item h3 {
    font-size: 1.5rem;
  }

  .colaboracion-item p {
    font-size: 0.84rem;
    line-height: 1.7;
    text-align: justify;
  }

  .colaboraciones-contacto {
    padding: 25px 22px;
  }

  .contacto-texto h3 {
    font-size: 1.7rem;
  }

  .contacto-texto p {
    font-size: 0.85rem;
    text-align: justify;
  }

  .colaboraciones-boton {
    min-height: 50px;
    padding: 0 12px;
    font-size: 0.76rem;
  }

}

/* =================================
   ACCESIBILIDAD
================================= */

@media (prefers-reduced-motion: reduce) {

  .colaboracion-item,
  .colaboraciones-boton {
    transition: none;
  }

}
/* ========================================
   TABLET VERTICAL 1080 × 1920
======================================== */

@media (min-width: 1800px) and (max-width: 1800px)
  and (orientation: portrait) {

  .seccion-colaboraciones {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
/* ========================================
   PANTALLAS GRANDES
   TABLET GRANDE Y ESCRITORIO
   1001px EN ADELANTE
======================================== */

@media (min-width: 1800px) {

  /* ========================================
     SECCIÓN Y CONTENEDOR
  ======================================== */

  .seccion-colaboraciones {
    width: 100%;
    padding: clamp(90px, 6vw, 135px) 5%;
  }

  .colaboraciones-contenedor {
    width: 100%;
    max-width: 1650px;
    margin: 0 auto;
  }

  /* ========================================
     ENCABEZADO
  ======================================== */

  .colaboraciones-encabezado {
    width: 100%;
    max-width: 1800px;
    margin: 0 auto clamp(55px, 4.5vw, 85px);
  }

  .colaboraciones-etiqueta {
    font-size: clamp(.76rem, .85vw, .9rem);
    margin-bottom: 22px;
  }

  .colaboraciones-encabezado h2 {
    font-size: clamp(3.3rem, 4.2vw, 4.7rem);
    line-height: 1.1;
  }

  .colaboraciones-encabezado p {
    max-width: 750px;
    font-size: clamp(.95rem, 1vw, 1.08rem);
    line-height: 1.8;
  }

  /* ========================================
     TARJETAS
  ======================================== */

  .colaboraciones-lista {
    width: 100%;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(25px, 2.5vw, 45px);
    margin-bottom: clamp(55px, 5vw, 85px);
  }

  .colaboracion-item {
    min-width: 0;
    padding: clamp(32px, 3vw, 50px);
  }

  .colaboracion-numero {
    margin-bottom: clamp(22px, 2vw, 32px);
    font-size: clamp(2.1rem, 2.5vw, 2.8rem);
  }

  .colaboracion-item h3 {
    font-size: clamp(1.6rem, 1.8vw, 2rem);
    line-height: 1.25;
    margin-bottom: 17px;
  }

  .colaboracion-item p {
    font-size: clamp(.9rem, .95vw, 1.05rem);
    line-height: 1.8;
  }

  /* ========================================
     INVITACIÓN
  ======================================== */

  .colaboraciones-contacto {
    width: 100%;
    gap: clamp(35px, 4vw, 65px);
    padding: clamp(38px, 4vw, 65px);
  }

  .contacto-texto {
    width: 100%;
    max-width: 850px;
  }

  .contacto-texto h3 {
    font-size: clamp(2rem, 2.3vw, 2.7rem);
    margin-bottom: 12px;
  }

  .contacto-texto p {
    font-size: clamp(.9rem, .95vw, 1.05rem);
    line-height: 1.8;
  }

  /* ========================================
     BOTÓN WHATSAPP
  ======================================== */

  .colaboraciones-boton {
    min-height: clamp(54px, 4vw, 65px);
    padding: 0 clamp(25px, 2.5vw, 40px);
    gap: 13px;
    font-size: clamp(.8rem, .9vw, .95rem);
  }

  .whatsapp-icono {
    width: clamp(21px, 1.5vw, 25px);
    height: clamp(21px, 1.5vw, 25px);
  }

}

/* ========================================
   ESCRITORIO AMPLIO
   1600px EN ADELANTE
======================================== */

@media (min-width: 1600px) {

  .colaboraciones-contenedor {
    max-width: 1750px;
  }

  .colaboraciones-encabezado {
    max-width: 1200px;
    margin-bottom: 90px;
  }

  .colaboraciones-lista {
    gap: 45px;
    margin-bottom: 85px;
  }

  .colaboracion-item {
    padding: 50px;
  }

  .colaboracion-item h3 {
    font-size: 2rem;
  }

  .colaboracion-item p {
    font-size: 1.05rem;
    line-height: 1.85;
  }

  .colaboraciones-contacto {
    padding: 60px 65px;
  }

}
/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  /* SECCIÓN Y CONTENEDOR */

  .seccion-colaboraciones {
    padding: 125px 6% 110px;
  }

  .colaboraciones-contenedor {
    max-width: 2050px;
  }

  /* ENCABEZADO */

  .colaboraciones-encabezado {
    max-width: 1250px;
    margin-bottom: 85px;
  }

  .colaboraciones-etiqueta {
    margin-bottom: 25px;
    font-size: .95rem;
  }

  .colaboraciones-encabezado h2 {
    font-size: 5rem;
    line-height: 1.1;
  }

  .colaboraciones-encabezado h2 span {
    margin-top: 8px;
  }

  /* TARJETAS */

  .colaboraciones-lista {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 45px;
    margin-bottom: 85px;
  }

  .colaboracion-item {
    min-height: 290px;
    padding: 48px 42px;
  }

  .colaboracion-numero {
    margin-bottom: 32px;
    font-size: 3rem;
  }

  .colaboracion-item h3 {
    margin-bottom: 20px;
    font-size: 2.2rem;
    line-height: 1.3;
  }

  .colaboracion-item p {
    font-size: 1.1rem;
    line-height: 1.85;
  }

  /* INVITACIÓN */

  .colaboraciones-contacto {
    gap: 65px;
    padding: 65px 75px;
  }

  .contacto-texto {
    max-width: 1000px;
  }

  .contacto-texto h3 {
    margin-bottom: 15px;
    font-size: 2.8rem;
  }

  .contacto-texto p {
    font-size: 1.1rem;
    line-height: 1.85;
  }

  /* BOTÓN WHATSAPP */

  .colaboraciones-boton {
    min-height: 68px;
    padding: 0 38px;
    gap: 16px;
    font-size: 1rem;
  }

  .whatsapp-icono {
    width: 27px;
    height: 27px;
  }

}
/* ========================================
   PANTALLA 1440 × 2560
   ELIMINAR ESPACIO INFERIOR
======================================== */

@media (min-width: 1200px)
  and (max-width: 1600px)
  and (min-height: 2200px)
  and (orientation: portrait) {

  .seccion-colaboraciones {
    height: auto !important;
    min-height: 0 !important;
    padding-bottom: 55px !important;
  }

}
</style>
```