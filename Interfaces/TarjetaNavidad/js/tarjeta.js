(() => {
    "use strict";

    document.documentElement.classList.add("js");

    const enlaceCorreo = document.querySelector("[data-correo]");

    if (enlaceCorreo && /^https?:$/.test(window.location.protocol)) {
        const asunto = encodeURIComponent("Feliz Navidad · IES Enrique Tierno Galván");
        const cuerpo = encodeURIComponent(
            "¡Feliz Navidad de parte del IES Enrique Tierno Galván! " +
            "Abre nuestra felicitación:\n\n" +
            window.location.href
        );
        enlaceCorreo.href = `mailto:?subject=${asunto}&body=${cuerpo}`;
    }


    const boton = document.querySelector("[data-musica]");
    const audio = document.querySelector("[data-audio]");

    if (!boton || !audio) return;

    audio.volume = 0.5;

    const actualizarBoton = (activa) => {
        boton.setAttribute("aria-pressed", String(activa));
        boton.setAttribute(
            "aria-label",
            activa ? "Desactivar la música" : "Activar la música"
        );
    };

    boton.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
                actualizarBoton(true);
            } catch (error) {
                actualizarBoton(false);
            }
        } else {
            audio.pause();
            actualizarBoton(false);
        }
    });

    audio.addEventListener("play", () => actualizarBoton(true));
    audio.addEventListener("pause", () => actualizarBoton(false));
})();
