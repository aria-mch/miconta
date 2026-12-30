```vue
<template>
  <footer class="pie-pagina">
    <div class="pie-contenido">

      <!-- LOGOTIPO -->
      <div class="pie-logo-contenedor">
        <img
          src="/logo-sitio2.png"
          alt="Mi Conta Brenda"
          class="pie-logo"
        />
      </div>

      <!-- CONTACTO Y REDES SOCIALES -->
      <div class="pie-contacto">

        <!-- WHATSAPP -->
        <a
          href="https://wa.me/524941062512"
          target="_blank"
          rel="noopener noreferrer"
          class="pie-telefono"
          aria-label="Contactar por WhatsApp al 494 106 2512"
        >
          <span class="telefono-icono">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.8Z"/>
              <path d="M8.5 8.2c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.5.4-1.2.6-2 .4-1.1-.3-2.5-.9-3.8-2.1-1.2-1.1-2-2.5-2.3-3.6-.3-.9.1-1.7.4-2.1Z"/>
            </svg>
          </span>

          <span class="telefono-informacion">
            <span class="telefono-etiqueta">
              CONTÁCTANOS POR WHATSAPP
            </span>

            <span class="telefono-numero">
              (+52) 494 106 2512
            </span>
          </span>

          <span class="telefono-flecha">↗</span>
        </a>

        <!-- REDES SOCIALES -->
        <div class="pie-redes">

          <a
            href="https://www.facebook.com/people/Mi-Conta-Brenda/61578254067614"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            class="red-social"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z"/>
            </svg>
          </a>

          <a
            href="https://www.instagram.com/mi_conta_brenda/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            class="red-social"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.8" r="1"/>
            </svg>
          </a>

        </div>

      </div>

      <!-- DERECHOS RESERVADOS -->
      <div class="pie-copyright">
        © {{ new Date().getFullYear() }} Mi Conta Brenda.
        Todos los derechos reservados.
      </div>

    </div>
  </footer>
</template>

<style scoped>
/* ========================================
   PIE DE PÁGINA
======================================== */

.pie-pagina {
  display: block;
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  overflow: hidden;

  background: #BF0000;
  color: #FFFFFF;
  font-family: 'Montserrat', sans-serif;
}

/* ========================================
   CONTENIDO
======================================== */

.pie-contenido {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;
  max-width: none;
  margin: 0;
  padding: 18px 20px 12px;
  box-sizing: border-box;

  text-align: center;
  gap: 10px;
}

/* ========================================
   LOGOTIPO
======================================== */

.pie-logo-contenedor {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.pie-logo {
  display: block;

  width: 190px;
  height: 190px;
  max-width: 65vw;

  margin: 0;
  padding: 0;

  object-fit: contain;
  object-position: center;
  flex-shrink: 0;
}

/* ========================================
   CONTACTO Y REDES
======================================== */

.pie-contacto {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 13px;

  width: 100%;
}

/* TELÉFONO */

.pie-telefono {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 13px;

  padding: 11px 19px;

  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 50px;

  background: rgba(255, 255, 255, 0.10);
  color: #FFFFFF;
  text-decoration: none;

  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    transform 0.3s ease;
}

.pie-telefono:hover {
  background: rgba(255, 255, 255, 0.19);
  border-color: #FFFFFF;
  transform: translateY(-2px);
}

/* ICONO WHATSAPP */

.telefono-icono {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 34px;
  height: 34px;
  flex-shrink: 0;

  border-radius: 50%;
  background: #FFFFFF;
  color: #BF0000;
}

.telefono-icono svg {
  width: 19px;
  height: 19px;

  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* INFORMACIÓN DEL TELÉFONO */

.telefono-informacion {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
}

.telefono-etiqueta {
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  color: rgba(255, 255, 255, 0.75);
}

.telefono-numero {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.035em;
  color: #FFFFFF;
}

.telefono-flecha {
  margin-left: 5px;
  font-size: 1.15rem;
  color: #FFFFFF;
}

/* ========================================
   REDES SOCIALES
======================================== */

.pie-redes {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  margin: 0;
  gap: 13px;
}

.red-social {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 36px;
  height: 36px;
  box-sizing: border-box;

  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 50%;

  color: #FFFFFF;
  text-decoration: none;

  transition:
    background 0.3s ease,
    color 0.3s ease,
    transform 0.3s ease;
}

.red-social svg {
  width: 17px;
  height: 17px;
  fill: currentColor;
}

.red-social:nth-child(2) svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
}

.red-social:hover {
  background: #FFFFFF;
  color: #BF0000;
  transform: translateY(-3px);
}

/* ========================================
   DERECHOS RESERVADOS
======================================== */

.pie-copyright {
  width: 100%;
  margin: 0;
  padding: 12px 0 0;
  box-sizing: border-box;

  border-top: 1px solid rgba(255, 255, 255, 0.22);

  text-align: center;
  font-size: 11px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.82);
}

/* ========================================
   MÓVILES
======================================== */

@media (max-width: 600px) {
  .pie-contenido {
    padding: 15px 12px 10px;
    gap: 10px;
  }

  .pie-logo {
    width: 155px;
    height: 155px;
    max-width: 65vw;
  }

  .pie-contacto {
    gap: 12px;
  }

  .pie-telefono {
    gap: 10px;
    padding: 9px 14px;
  }

  .telefono-numero {
    font-size: 0.78rem;
  }

  .telefono-etiqueta {
    font-size: 0.5rem;
  }

  .telefono-icono {
    width: 31px;
    height: 31px;
  }

  .pie-redes {
    gap: 13px;
  }

  .red-social {
    width: 36px;
    height: 36px;
  }

  .pie-copyright {
    padding-top: 10px;
    font-size: 10px;
    line-height: 1.6;
  }
}

/* ========================================
   PANTALLAS MUY PEQUEÑAS
======================================== */

@media (max-width: 360px) {
  .pie-logo {
    width: 140px;
    height: 140px;
  }

  .pie-telefono {
    gap: 8px;
    padding: 8px 11px;
  }

  .telefono-numero {
    font-size: 0.72rem;
  }

  .telefono-etiqueta {
    font-size: 0.46rem;
  }

  .telefono-icono {
    width: 29px;
    height: 29px;
  }

  .telefono-flecha {
    font-size: 1rem;
  }

  .pie-redes {
    gap: 10px;
  }

  .pie-copyright {
    font-size: 9px;
  }
}
/* ========================================
   CENTRADO EN PC CON MENÚ LATERAL
======================================== */

@media (min-width: 769px) {
  .pie-logo-contenedor,
  .pie-contacto {
    transform: translateX(156px);
  }

  .pie-copyright {
    padding-left: 312px;
  }
}
/* ========================================
   CENTRADO EN TABLETS
======================================== */

@media (min-width: 701px) and (max-width: 1100px) {

  .pie-logo-contenedor,
  .pie-contacto {
    transform: none;
  }

  .pie-copyright {
    padding-left: 0;
  }

}

/* ========================================
   MONITOR ULTRA GRANDE
   2560 × 1440
======================================== */

@media (min-width: 2400px) and (min-height: 1200px) {

  /* PIE DE PÁGINA */

  .pie-contenido {
    padding: 30px 30px 20px;
    gap: 20px;
  }

  /* LOGOTIPO */

  .pie-logo {
    width: 250px;
    height: 250px;
  }

  /* CONTACTO */

  .pie-contacto {
    gap: 20px;
  }

  .pie-telefono {
    gap: 18px;
    padding: 16px 28px;
  }

  .telefono-icono {
    width: 46px;
    height: 46px;
  }

  .telefono-icono svg {
    width: 25px;
    height: 25px;
  }

  .telefono-informacion {
    gap: 5px;
  }

  .telefono-etiqueta {
    font-size: .75rem;
  }

  .telefono-numero {
    font-size: 1.15rem;
  }

  .telefono-flecha {
    font-size: 1.5rem;
  }

  /* REDES SOCIALES */

  .pie-redes {
    gap: 18px;
  }

  .red-social {
    width: 48px;
    height: 48px;
  }

  .red-social svg {
    width: 23px;
    height: 23px;
  }

  /* DERECHOS RESERVADOS */

  .pie-copyright {
    padding-top: 18px;
    font-size: .85rem;
    line-height: 1.7;
  }

}
</style>
```