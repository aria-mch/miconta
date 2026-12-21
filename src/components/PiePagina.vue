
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

      <!-- REDES SOCIALES -->
      <div class="pie-redes">

        <a
          href="https://www.facebook.com/"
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

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          class="red-social"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.3 9h3.4v11H3.3Zm5.5 0h3.3v1.5h.1A3.6 3.6 0 0 1 15.5 8.7c3.5 0 4.2 2.2 4.2 5V20h-3.4v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H8.8Z"/>
          </svg>
        </a>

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
/* PIE DE PÁGINA */

.pie-pagina {
  display: block;
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  overflow: hidden;

  background: #BF0000;
  color: #fff;
  font-family: 'Montserrat', sans-serif;
}

/* CONTENIDO */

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

/* LOGOTIPO */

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

/* REDES SOCIALES */

.pie-redes {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  margin: 0;
  gap: 16px;
}

.red-social {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 39px;
  height: 39px;
  box-sizing: border-box;

  border: 1px solid rgba(255,255,255,.55);
  border-radius: 50%;

  color: #fff;
  text-decoration: none;

  transition:
    background .3s ease,
    color .3s ease,
    transform .3s ease;
}

.red-social svg {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.red-social:nth-child(2) svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
}

.red-social:hover {
  background: #fff;
  color: #BF0000;
  transform: translateY(-3px);
}

/* DERECHOS RESERVADOS */

.pie-copyright {
  width: 100%;
  margin: 0;
  padding: 12px 0 0;
  box-sizing: border-box;

  border-top: 1px solid rgba(255,255,255,.22);

  text-align: center;
  font-size: 11px;
  line-height: 1.6;
  color: rgba(255,255,255,.82);
}

/* MÓVILES */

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

/* PANTALLAS MUY PEQUEÑAS */

@media (max-width: 360px) {
  .pie-logo {
    width: 140px;
    height: 140px;
  }

  .pie-copyright {
    font-size: 9px;
  }
}
</style>
