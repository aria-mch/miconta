<script setup>
import Encabezado from './components/Encabezado.vue'
import PiePagina from './components/PiePagina.vue'

import Presentacion from './views/Presentacion.vue'
import Perfil from './views/Perfil.vue'
import Valores from './views/Valores.vue'
import Servicios from './views/Servicios.vue'
import Estadisticas from './views/Estadisticas.vue'
import Cobertura from './views/Cobertura.vue'
import Disponibilidad from './views/Disponibilidad.vue'
import Contacto from './views/Contacto.vue'
import Historia from './views/Historia.vue'
import Galeria from './views/Galeria.vue'
</script>

<template>
  <div class="sitio-web">

    <Encabezado />

    <main>
      <Presentacion />
      <Perfil />
      <Valores />
      <Servicios />
      <Estadisticas />
      <Cobertura />
      <Disponibilidad />
      <Contacto />
      <Historia />
      <Galeria />
      
    </main>

    <PiePagina />

  </div>
</template>