(function () {
    const STYLE_ID = "ajuste-movil-portrait-style";
    const OVERLAY_ID = "ajuste-movil-portrait-overlay";

    function esCelular() {
        const ua = navigator.userAgent || "";
        const porUA = /Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
        const porPantalla = Math.min(window.innerWidth || 0, window.innerHeight || 0) <= 600;
        const tactil = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
        return porUA || (tactil && porPantalla);
    }

    function estaEnVertical() {
        if (window.matchMedia) {
            return window.matchMedia("(orientation: portrait)").matches;
        }
        return window.innerHeight > window.innerWidth;
    }

    function asegurarEstilos() {
        if (document.getElementById(STYLE_ID)) return;

        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
            #${OVERLAY_ID} {
                position: fixed;
                inset: 0;
                z-index: 2147483647;
                background: #070412;
                color: #F6FFE9;
                display: none;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                text-align: center;
                padding: 24px;
                gap: 14px;
                font-family: 'Teko', sans-serif;
                user-select: none;
            }

            #${OVERLAY_ID}.activo {
                display: flex;
            }

            #${OVERLAY_ID} .rotar-icono {
                width: 54px;
                height: 86px;
                border: 4px solid #F6FFE9;
                border-radius: 12px;
                background: linear-gradient(180deg, #8CEBFF 0%, #38B6FF 100%);
                box-shadow: 0 0 24px rgba(140, 235, 255, 0.55);
                animation: rotarCelularAviso 1.8s ease-in-out infinite;
                margin-bottom: 6px;
            }

            #${OVERLAY_ID} .rotar-titulo {
                font-family: 'Chunko', sans-serif;
                font-size: 1.7rem;
                letter-spacing: 2px;
                color: #F6FFE9;
                text-shadow: 0 3px 12px rgba(0, 0, 0, 0.75);
                line-height: 1.1;
            }

            #${OVERLAY_ID} .rotar-subtitulo {
                font-family: 'Teko', sans-serif;
                font-size: 1.35rem;
                line-height: 1.2;
                max-width: 320px;
                color: #D9D2F2;
            }

            @keyframes rotarCelularAviso {
                0%, 100% { transform: rotate(0deg); }
                45%, 65% { transform: rotate(-90deg); }
            }
        `;
        document.head.appendChild(style);
    }

    function asegurarOverlay() {
        asegurarEstilos();
        let overlay = document.getElementById(OVERLAY_ID);
        if (!overlay) {
            overlay = document.createElement("div");
            overlay.id = OVERLAY_ID;
            overlay.setAttribute("role", "dialog");
            overlay.setAttribute("aria-live", "polite");
            overlay.innerHTML = `
                <div class="rotar-icono" aria-hidden="true"></div>
                <div class="rotar-titulo">Gira tu celular</div>
                <div class="rotar-subtitulo">Para tener una mejor experiencia, recomendamos visualizar en computadora.</div>
            `;
            document.body.appendChild(overlay);
        }
        return overlay;
    }

    function actualizarEstado() {
        if (!document.body) return;
        const overlay = asegurarOverlay();
        const mostrar = esCelular() && estaEnVertical();
        overlay.classList.toggle("activo", mostrar);
        document.documentElement.style.overflow = mostrar ? "hidden" : "";
        document.body.style.overflow = mostrar ? "hidden" : "";
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", actualizarEstado);
    } else {
        actualizarEstado();
    }

    window.addEventListener("resize", actualizarEstado);
    window.addEventListener("orientationchange", () => {
        setTimeout(actualizarEstado, 80);
    });
})();
