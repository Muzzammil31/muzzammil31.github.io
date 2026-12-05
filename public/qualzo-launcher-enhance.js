/* Visual-only enhancement for the third-party Qualzo floating launcher. */
(() => {
  const className = "qualzo-launcher-motion";
  const style = document.createElement("style");
  style.textContent = `
    @keyframes qualzoBreathe {
      0%, 100% {
        transform: scale(1);
        filter: drop-shadow(0 0 0 rgba(111, 83, 255, 0));
      }
      50% {
        transform: scale(1.055);
        filter: drop-shadow(0 0 12px rgba(111, 83, 255, .55))
          drop-shadow(0 0 23px rgba(34, 211, 238, .2));
      }
    }

    .${className} {
      transform-origin: center;
      animation: qualzoBreathe 2.8s ease-in-out infinite;
      transition: filter .25s ease, transform .25s ease;
      border-radius: 999px !important;
      will-change: transform, filter;
    }

    .${className}:hover {
      animation-play-state: paused;
      transform: translateY(-3px) scale(1.08) !important;
      filter: drop-shadow(0 8px 20px rgba(84, 72, 220, .48)) !important;
    }

    @media (prefers-reduced-motion: reduce) {
      .${className} {
        animation: none !important;
        transition: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  const enhance = () => {
    document
      .querySelectorAll(
        '[id*="qualzo" i], [class*="qualzo" i], iframe[src*="qualzo" i], iframe[title*="chat" i]',
      )
      .forEach((element) => {
        const rect = element.getBoundingClientRect();
        const isLauncher =
          rect.width > 0 &&
          rect.height > 0 &&
          rect.width <= 180 &&
          rect.height <= 180;

        if (isLauncher) {
          element.classList.add(className);
          if (
            element.parentElement &&
            getComputedStyle(element.parentElement).position === "fixed"
          ) {
            element.parentElement.classList.add(className);
          }
        }
      });
  };

  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      enhance();
    });
  };

  enhance();
  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
  });
  window.addEventListener("resize", schedule, { passive: true });
})();
