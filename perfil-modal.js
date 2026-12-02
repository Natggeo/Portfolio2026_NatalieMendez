const datosPerfil = [
    {
        icono: "✦",
        tab: "Identidad",
        esIdentidad: true,
        logo: "img/LOGO/LOG_YLLW.png",
        foto: "img/IMAGEN%20PORTA.png",
        bio: "En el mundo de la animación y el desarrollo digital, no me limito a una sola disciplina. Desde el trazo conceptual y la estructura de un modelo 3D hasta la fluidez de un storyboard y la animación, disfruto conectando ideas con historias que impacten.\n\nMi experiencia en atención al cliente me ha enseñado a escuchar activamente, adaptarme a dinámicas exigentes y comprender las necesidades del público y del cliente final. Hablo español, inglés y un poco de japonés. Para mí, un proyecto nunca es solo un encargo; es un universo creativo con alma propia, diseñado para cobrar vida, comunicar, emocionar.",
        filas: [
            ["Nombre", "Natalie Méndez"],
            ["Ubicación", "San Salvador, El Salvador"],
            ["Especialidades", "Animación 2D/3D, Concept art, Ilustración, Storyboard, Publicidad y Visual development."]
        ],
        nota: "Abierta a oportunidades creativas, colaboraciones y proyectos donde la narrativa visual sea protagonista."
    },
    {
        icono: "🎬",
        tab: "Aprendizaje",
        esIdentidad: false,
        titulo: "APRENDIZAJE",
        filas: [
            ["Carrera", "Animación Digital y Videojuegos — Universidad Francisco Gavidia"],
            ["Curso online", "This Is Animation — Sony Pictures Animation, Sony Pictures Imageworks & Yellowbrick (2026)"]
        ],
        nota: "Combino piezas técnicas y creativas buscando que cada proyecto se sienta vivo y con personalidad propia."
    },
    {
        icono: "🌐",
        tab: "Habilidades blandas",
        esIdentidad: false,
        titulo: "HABILIDADES BLANDAS",
        gruposPuntos: [
            {
                encabezado: "Habilidades blandas",
                puntos: [
                    "Creatividad",
                    "Adaptabilidad",
                    "Gestión del tiempo",
                    "Escucha activa",
                    "Trabajo en equipo"
                ]
            },
            {
                encabezado: "Idiomas",
                puntos: [
                    "Español — Nativo",
                    "Inglés — Intermedio",
                    "Japonés — Básico (en práctica constante)"
                ]
            }
        ],
        nota: "Abierta a oportunidades creativas, colaboraciones y proyectos donde la narrativa visual sea protagonista."
    },
    {
        icono: "💼",
        tab: "Experiencia",
        esIdentidad: false,
        titulo: "EXPERIENCIA LABORAL Y VOLUNTARIADO",
        filas: [
            ["2025 · 3D", "Producción de contenido animado en 3d | Hospital Pro-Familia — Organización, guiones, arte conceptual, storyboards, modelado, texturas y rigging de assets"],
            ["2024 · Ventas", "Auxiliar de ventas | Almacenes Siman S.A. de C.V. — Organización e inventariado de juguetes en temporada navideña y asistencia directa a clientes"],
            ["2024 · Voluntariado", "Voluntariado | Universidad Francisco Gavidia — Creación de contenido y publicaciones para gamesday_ufg"],
            ["2023 · Voluntariado", "Voluntariado | Universidad Francisco Gavidia — Traducción de un libro educativo sobre creación de videojuegos para estudiantes de la UFG"]
        ],
        nota: "Cada experiencia ha fortalecido mi organización, comunicación y capacidad para adaptarme a distintos ritmos de trabajo."
    }
];

let tabActual = 0;

function crearModalPerfil() {
    if (document.getElementById("perfilBackdrop")) return;

    const div = document.createElement("div");
    div.id = "perfilBackdrop";
    div.className = "perfil-backdrop";
    div.innerHTML = `
        <div class="perfil-modal-caja">
            <div class="perfil-modal-barra">
                <span class="perfil-modal-titulo">AJUSTES DE PERFIL · GIA</span>
                <button type="button" class="perfil-modal-cerrar" id="btnCerrarPerfil" aria-label="Cerrar perfil">✕</button>
            </div>
            <div class="perfil-modal-cuerpo">
                <div class="perfil-modal-menu" id="perfilMenuTabs"></div>
                <div class="perfil-modal-panel" id="perfilPanelContenido"></div>
            </div>
        </div>
    `;

    document.body.appendChild(div);
}

function pintarModalPerfil() {
    crearModalPerfil();
    const menu = document.getElementById("perfilMenuTabs");
    const panel = document.getElementById("perfilPanelContenido");
    const item = datosPerfil[tabActual];

    menu.innerHTML = datosPerfil.map((d, i) => `
        <button type="button" class="perfil-tab-btn ${i === tabActual ? "activo" : ""}" data-i="${i}">
            <span>${d.icono}</span>
            <span>${d.tab}</span>
        </button>
    `).join("");

    const filasHtml = item.filas
        ? `<div class="perfil-filas">${item.filas.map(([k, v]) => `
            <div class="perfil-fila">
                <span class="perfil-clave">${k}</span>
                <span class="perfil-valor">${v}</span>
            </div>
        `).join("")}</div>`
        : "";

    const gruposPuntosHtml = item.gruposPuntos
        ? `<div class="perfil-grupos-puntos">${item.gruposPuntos.map(grupo => `
            <div class="perfil-grupo-card">
                <div class="perfil-grupo-titulo">${grupo.encabezado}</div>
                <ul class="perfil-grupo-lista">
                    ${grupo.puntos.map(pt => `<li>${pt}</li>`).join("")}
                </ul>
            </div>
        `).join("")}</div>`
        : "";

    const bioHtml = item.bio
        ? `<p class="perfil-bio">${item.bio}</p>`
        : "";

    const notaHtml = `<div class="perfil-nota">${item.nota}</div>`;

    if (item.esIdentidad) {
        panel.innerHTML = `
            <div class="perfil-grid-superior">
                <div class="perfil-col-izq">
                    <div>
                        <div class="perfil-conoce">CONOCE A</div>
                        <img src="${item.logo}" alt="GIA" class="perfil-logo-img" onerror="this.outerHTML='<h2 class=perfil-subtitulo>GIA / GY ARTS</h2>'">
                    </div>
                    ${filasHtml}
                </div>
                <div class="perfil-foto-box">
                    <img src="${item.foto}" alt="Foto perfil" onload="this.nextElementSibling.style.display='none'" onerror="this.style.display='none'">
                    <span class="perfil-foto-texto">FOTO<br>PERFIL</span>
                </div>
            </div>
            ${gruposPuntosHtml}
            ${bioHtml}
            ${notaHtml}
        `;
    } else {
        panel.innerHTML = `
            <h2 class="perfil-subtitulo">${item.titulo}</h2>
            ${filasHtml}
            ${gruposPuntosHtml}
            ${bioHtml}
            ${notaHtml}
        `;
    }
}

function abrirModalPerfil(e) {
    if (e) e.preventDefault();
    pintarModalPerfil();
    document.getElementById("perfilBackdrop").classList.add("abierto");
}

function cerrarModalPerfil() {
    const el = document.getElementById("perfilBackdrop");
    if (el) {
        el.classList.remove("abierto");
    }
}

document.addEventListener("click", (e) => {
    const cerrarBtn = e.target.closest("#btnCerrarPerfil");
    if (cerrarBtn) {
        e.preventDefault();
        e.stopPropagation();
        cerrarModalPerfil();
        return;
    }

    const tabBtn = e.target.closest(".perfil-tab-btn");
    if (tabBtn) {
        e.preventDefault();
        tabActual = Number(tabBtn.dataset.i);
        pintarModalPerfil();
        return;
    }

    const backdrop = document.getElementById("perfilBackdrop");
    if (backdrop && e.target === backdrop) {
        cerrarModalPerfil();
        return;
    }

    const disparadorPerfil = e.target.closest("a, button");
    if (disparadorPerfil && !disparadorPerfil.closest("#perfilBackdrop")) {
        const txt = (disparadorPerfil.textContent || "").trim().toUpperCase();
        const href = (disparadorPerfil.getAttribute("href") || "").toLowerCase();
        if (txt === "PERFIL" || href.includes("perfil.html")) {
            e.preventDefault();
            abrirModalPerfil();
        }
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        cerrarModalPerfil();
    }
});
