// ajuste-movil.js - Enfoque horizontal tipo TV sin scroll y sin deformar
(function() {
    function actualizarEstadoHorizontal() {
        const html = document.documentElement;
        const ancho = window.innerWidth;
        const alto = window.innerHeight;
        const esMovil = ancho <= 960 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        const esVertical = alto > ancho;

        html.classList.toggle('es-movil', esMovil);
        html.classList.toggle('es-horizontal', !esVertical);
        html.classList.toggle('es-vertical', esVertical);

        // Mantener bloqueado el scroll para conservar la sensación de pantalla/TV
        document.documentElement.style.overflow = 'hidden';
        if (document.body) {
            document.body.style.overflow = 'hidden';
        }

        // Si existe un contenedor principal tipo #tvContainer, encaja en el área visible sin deformar
        const container = document.getElementById('tvContainer');
        if (container) {
            container.style.width = ancho + 'px';
            container.style.height = alto + 'px';
            container.style.maxWidth = '100%';
            container.style.maxHeight = '100%';
        }

        // Aviso de girar a horizontal solo en teléfonos en posición vertical
        gestionarAvisoHorizontal(esMovil && esVertical);
    }

    function gestionarAvisoHorizontal(mostrar) {
        let aviso = document.getElementById('aviso-girar-pantalla');

        if (!aviso) {
            aviso = document.createElement('div');
            aviso.id = 'aviso-girar-pantalla';
            aviso.innerHTML = `
                <div class="aviso-telefono-icon"></div>
                <h2>Gira tu teléfono</h2>
                <p>Coloca tu dispositivo en horizontal para ver la experiencia completa de TV sin scroll.</p>
            `;

            const estilo = document.createElement('style');
            estilo.innerHTML = `
                #aviso-girar-pantalla {
                    position: fixed;
                    inset: 0;
                    width: 100vw;
                    height: 100vh;
                    background-color: #000000;
                    color: #FFFFFF;
                    z-index: 99999;
                    display: none;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 24px;
                    text-align: center;
                    box-sizing: border-box;
                    font-family: 'Teko', sans-serif;
                }

                #aviso-girar-pantalla .aviso-telefono-icon {
                    width: 42px;
                    height: 76px;
                    background: linear-gradient(135deg, #a5f3fc, #38bdf8);
                    border: 3px solid #e0f2fe;
                    border-radius: 10px;
                    margin-bottom: 22px;
                    box-shadow: 0 0 15px rgba(56, 189, 248, 0.4);
                    position: relative;
                    animation: rotarTelefonoAnimado 3s infinite ease-in-out;
                    transform-origin: center center;
                }

                #aviso-girar-pantalla .aviso-telefono-icon::before {
                    content: '';
                    position: absolute;
                    top: 6px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 10px;
                    height: 3px;
                    background-color: #0284c7;
                    border-radius: 2px;
                }

                #aviso-girar-pantalla h2 {
                    font-family: 'Chunko', sans-serif;
                    font-size: 1.8rem;
                    color: #FFFFFF;
                    margin-bottom: 10px;
                    letter-spacing: 0.5px;
                    font-weight: normal;
                }

                #aviso-girar-pantalla p {
                    font-family: 'Teko', sans-serif;
                    font-size: 1.25rem;
                    line-height: 1.2;
                    color: #A1A1AA;
                    max-width: 280px;
                }

                @keyframes rotarTelefonoAnimado {
                    0% { transform: rotate(0deg); }
                    35% { transform: rotate(90deg); }
                    65% { transform: rotate(90deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(estilo);
            document.body.appendChild(aviso);
        }

        aviso.style.display = mostrar ? 'flex' : 'none';
    }

    window.addEventListener('resize', actualizarEstadoHorizontal);
    window.addEventListener('orientationchange', () => setTimeout(actualizarEstadoHorizontal, 250));

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', actualizarEstadoHorizontal);
    } else {
        actualizarEstadoHorizontal();
    }
})();
