/*
 * tarjeta.js · Script opcional de la felicitación navideña
 * tarjeta.js · 圣诞贺卡的（可选）脚本
 *
 * 中文：负责两件事——(1) 在页面通过 http/https 发布时，把当前 URL 加进“发送邮件”链接；
 *       (2) 控制背景音乐的播放/暂停按钮，并同步无障碍状态（aria）。
 * Español: Hace dos cosas: (1) si la página se sirve por http/https, añade la URL actual
 *          al enlace "Enviar por correo"; (2) controla el botón de música y su estado ARIA.
 */
(() => {
    // 中文：严格模式，避免意外的全局变量。
    // Español: Modo estricto para evitar variables globales accidentales.
    "use strict";

    // 中文：给 <html> 添加 "js" 类，CSS 可据此只在有 JS 时显示音乐按钮。
    // Español: Añade la clase "js" a <html> para que el CSS muestre el botón de música solo con JS.
    document.documentElement.classList.add("js");

    // 中文：找到“发送邮件”链接。
    // Español: Localiza el enlace "Enviar por correo".
    const enlaceCorreo = document.querySelector("[data-correo]");

    // 中文：仅当页面通过 http(s) 访问（即已发布）时才修改邮件链接。
    // Español: Solo modifica el enlace de correo si la página se sirve por http(s) (publicada).
    if (enlaceCorreo && /^https?:$/.test(window.location.protocol)) {
        // 邮件主题（已编码）。
        // Asunto del correo (codificado).
        const asunto = encodeURIComponent("Feliz Navidad · IES Enrique Tierno Galván");
        // 邮件正文（已编码），包含当前页面地址。
        // Cuerpo del correo (codificado), incluyendo la URL actual.
        const cuerpo = encodeURIComponent(
            "¡Feliz Navidad de parte del IES Enrique Tierno Galván! " +
            "Abre nuestra felicitación:\n\n" +
            window.location.href
        );
        // 重新构造 mailto 链接。
        // Reconstruye el enlace mailto.
        enlaceCorreo.href = `mailto:?subject=${asunto}&body=${cuerpo}`;
    }


    // 中文：找到音乐按钮和 audio 元素。
    // Español: Localiza el botón de música y el elemento de audio.
    const boton = document.querySelector("[data-musica]");
    const audio = document.querySelector("[data-audio]");

    // 中文：如果缺少按钮或音频元素，则结束脚本。
    // Español: Si falta el botón o el audio, termina el script.
    if (!boton || !audio) return;

    // 中文：初始音量设为 0.5。
    // Español: Volumen inicial a 0.5.
    audio.volume = 0.5;

    // 中文：更新按钮的可访问状态（aria-pressed 与 aria-label）。
    // Español: Actualiza el estado accesible del botón (aria-pressed y aria-label).
    const actualizarBoton = (activa) => {
        boton.setAttribute("aria-pressed", String(activa));
        boton.setAttribute(
            "aria-label",
            activa ? "Desactivar la música" : "Activar la música"
        );
    };

    // 中文：点击按钮时在播放/暂停之间切换。
    // Español: Al hacer clic, alterna entre reproducir y pausar.
    boton.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                // 中文：尝试播放（浏览器要求用户手势触发）。
                // Español: Intenta reproducir (el navegador exige un gesto del usuario).
                await audio.play();
                actualizarBoton(true);
            } catch (error) {
                // 中文：若播放失败，保持关闭状态。
                // Español: Si falla la reproducción, mantiene el estado desactivado.
                actualizarBoton(false);
            }
        } else {
            // 中文：正在播放则暂停。
            // Español: Si está sonando, pausa.
            audio.pause();
            actualizarBoton(false);
        }
    });

    // 中文：同步真实播放状态（可能由其他方式触发）。
    // Español: Sincroniza el estado real de reproducción (puede dispararse por otras vías).
    audio.addEventListener("play", () => actualizarBoton(true));
    audio.addEventListener("pause", () => actualizarBoton(false));
})();
