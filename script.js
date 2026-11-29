document.addEventListener("DOMContentLoaded", () => {
  // 1. Pantalla de bienvenida -> Mostrar contenido principal
  const pantallaBienvenida = document.getElementById("pantalla-bienvenida");
  const btnEntrar = document.getElementById("btn-entrar");
  const contenidoPrincipal = document.getElementById("contenido-principal");

  if (btnEntrar && contenidoPrincipal) {
    btnEntrar.addEventListener("click", () => {
      contenidoPrincipal.hidden = false;
      contenidoPrincipal.classList.add("principal--visible");

      if (pantallaBienvenida) {
        pantallaBienvenida.classList.add("bienvenida--oculta");
        pantallaBienvenida.hidden = true;
      }

      // Desplaza suavemente hacia el inicio del contenido
      contenidoPrincipal.scrollIntoView({ behavior: "smooth" });
    });
  }

  // 2. Reproductor de canciones ("Canciones que me recuerdan a ti")
  const audioPlayer = document.getElementById("audio-player");
  const cancionActualEl = document.getElementById("cancion-actual");
  const cancionMotivoEl = document.getElementById("cancion-motivo");
  const btnPlayPause = document.getElementById("btn-play-pause");
  const btnSiguiente = document.getElementById("btn-siguiente");
  const botonesCanciones = Array.from(document.querySelectorAll(".playlist__btn"));

  let indiceActual = 0;

  function cargarCancion(indice, reproducirAuto = false) {
    if (!botonesCanciones.length || !audioPlayer) return;

    const total = botonesCanciones.length;
    indiceActual = ((indice % total) + total) % total;

    const botonElegido = botonesCanciones[indiceActual];
    const src = botonElegido.dataset.src || "";
    const titulo = botonElegido.dataset.titulo || "Canción sin título";
    const motivo = botonElegido.dataset.motivo || "";

    audioPlayer.src = src;
    if (cancionActualEl) cancionActualEl.textContent = titulo;
    if (cancionMotivoEl) cancionMotivoEl.textContent = motivo;

    // Resaltar canción activa en la lista
    botonesCanciones.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === indiceActual);
    });

    if (reproducirAuto && src) {
      audioPlayer.play().catch(() => {
        // Si el navegador bloquea o falta el archivo mp3, no rompe el script
        if (btnPlayPause) btnPlayPause.textContent = "Reproducir";
      });
    }
  }

  // Inicializar información de la primera canción sin reproducir aún
  if (botonesCanciones.length > 0) {
    cargarCancion(0, false);
  }

  // Clic en cualquier canción de la playlist
  botonesCanciones.forEach((boton, indice) => {
    boton.addEventListener("click", () => {
      cargarCancion(indice, true);
    });
  });

  // Botón Reproducir / Pausar
  if (btnPlayPause && audioPlayer) {
    btnPlayPause.addEventListener("click", () => {
      if (!audioPlayer.src) {
        cargarCancion(indiceActual, false);
      }

      if (audioPlayer.paused) {
        audioPlayer.play().catch(() => {
          btnPlayPause.textContent = "Reproducir";
        });
      } else {
        audioPlayer.pause();
      }
    });

    audioPlayer.addEventListener("play", () => {
      btnPlayPause.textContent = "Pausar";
    });

    audioPlayer.addEventListener("pause", () => {
      btnPlayPause.textContent = "Reproducir";
    });

    // Pasar automáticamente a la siguiente al terminar una canción
    audioPlayer.addEventListener("ended", () => {
      cargarCancion(indiceActual + 1, true);
    });
  }

  // Botón Siguiente canción
  if (btnSiguiente) {
    btnSiguiente.addEventListener("click", () => {
      cargarCancion(indiceActual + 1, true);
    });
  }

  // 3. Cajas sorpresa ("Pequeños Detalles")
  const cajasSorpresa = Array.from(document.querySelectorAll(".caja-sorpresa"));
  const textoSorpresaEl = document.getElementById("texto-sorpresa");
  const visorSorpresaEl = document.getElementById("visor-sorpresa");

  cajasSorpresa.forEach((caja) => {
    caja.addEventListener("click", () => {
      const mensaje = caja.dataset.mensaje || "¡Feliz cumpleaños!";

      cajasSorpresa.forEach((otra) => otra.classList.remove("is-selected"));
      caja.classList.add("is-selected");

      if (textoSorpresaEl) {
        textoSorpresaEl.textContent = mensaje;
      }

      if (visorSorpresaEl) {
        visorSorpresaEl.classList.remove("visor-sorpresa--animada");
        // Reinicia la animación CSS si ya estaba aplicada
        void visorSorpresaEl.offsetWidth;
        visorSorpresaEl.classList.add("visor-sorpresa--animada");
      }
    });
  });
});