(function () {
  const CURSOR_CONFIG = {
    enabled: true,
    imgSrc: "img/MOUSE.png",
    width: 56,
    height: 56,
    // Menor que el z-index de tu capa CRT para quedar debajo de las barras/scanlines
    zIndex: 9990
  };

  if (!CURSOR_CONFIG.enabled) return;

  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!hasFinePointer) return;

  const style = document.createElement("style");
  style.textContent = `
    #crtCustomCursor {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: ${CURSOR_CONFIG.width}px;
      height: ${CURSOR_CONFIG.height}px;
      pointer-events: none;
      user-select: none;
      transform: translate3d(-100px, -100px, 0);
      will-change: transform;
      z-index: ${CURSOR_CONFIG.zIndex};
    }
    #crtCustomCursor img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      filter: drop-shadow(0 0 6px rgba(242, 224, 164, 0.65));
    }
    @media (hover: hover) and (pointer: fine) {
      body.has-mouse-cursor,
      body.has-mouse-cursor * {
        cursor: none !important;
      }
      body.has-mouse-cursor #crtCustomCursor {
        display: block;
      }
    }
  `;
  document.head.appendChild(style);

  const cursorEl = document.createElement("div");
  cursorEl.id = "crtCustomCursor";
  cursorEl.setAttribute("aria-hidden", "true");

  const imgEl = document.createElement("img");
  imgEl.src = CURSOR_CONFIG.imgSrc;
  imgEl.alt = "";
  cursorEl.appendChild(imgEl);

  function mountCursor() {
    if (!document.body || document.getElementById("crtCustomCursor")) return;
    document.body.appendChild(cursorEl);

    let active = false;
    window.addEventListener("mousemove", (e) => {
      if (!active) {
        active = true;
        document.body.classList.add("has-mouse-cursor");
      }
      cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      cursorEl.style.transform = "translate3d(-100px, -100px, 0)";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountCursor);
  } else {
    mountCursor();
  }
})();