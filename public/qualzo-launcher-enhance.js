/* global document, window, getComputedStyle, MutationObserver, requestAnimationFrame */
/* Qualzo launcher visual polish — styles only; does not intercept or alter widget behavior. */
(() => {
  const launcherClass = "qualzo-launcher-motion";
  const shellClass = "qualzo-launcher-shell";
  const style = document.createElement("style");
  style.textContent = `
    @keyframes qualzoHalo {
      0%, 100% { box-shadow: 0 0 0 0 rgba(102, 91, 245, .34), 0 10px 28px rgba(32, 50, 110, .20); }
      50% { box-shadow: 0 0 0 10px rgba(102, 91, 245, 0), 0 14px 34px rgba(32, 50, 110, .30); }
    }
    @keyframes qualzoFloat {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-4px) scale(1.035); }
    }
    @keyframes qualzoBadgeIn {
      0% { opacity: 0; transform: translate(-50%, 8px) scale(.94); }
      100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
    }
    .${launcherClass} {
      transform-origin: center !important;
      animation: qualzoFloat 3.2s ease-in-out infinite !important;
      transition: filter .25s ease, transform .25s ease !important;
      border-radius: 999px !important;
      will-change: transform, filter;
      filter: drop-shadow(0 8px 18px rgba(82, 76, 210, .28));
    }
    .${launcherClass}:hover {
      animation-play-state: paused !important;
      transform: translateY(-5px) scale(1.09) !important;
      filter: drop-shadow(0 12px 24px rgba(82, 76, 210, .48)) !important;
    }
    .${shellClass} {
      isolation: isolate;
      border-radius: 999px !important;
      animation: qualzoHalo 2.6s ease-out infinite;
    }
    .${shellClass}::after {
      content: "ASK QUALZO  ·  AI ASSISTANT";
      position: absolute;
      left: 50%;
      bottom: calc(100% + 13px);
      z-index: 3;
      width: max-content;
      max-width: 190px;
      padding: 8px 12px;
      border: 1px solid rgba(180, 190, 255, .58);
      border-radius: 999px;
      background: linear-gradient(115deg, #111b3b, #392c78 58%, #12647a);
      color: #fff;
      box-shadow: 0 9px 28px rgba(21, 27, 70, .28), inset 0 1px 0 rgba(255,255,255,.18);
      font: 800 9px/1.2 Inter, system-ui, sans-serif;
      letter-spacing: .13em;
      white-space: nowrap;
      pointer-events: none;
      animation: qualzoBadgeIn .65s cubic-bezier(.2,.8,.2,1) both;
    }
    .${shellClass}::before {
      content: "";
      position: absolute;
      left: 50%;
      bottom: calc(100% + 5px);
      width: 7px;
      height: 7px;
      z-index: 4;
      border-radius: 2px;
      background: #8ce8ff;
      transform: translateX(-50%) rotate(45deg);
      box-shadow: 0 0 12px rgba(140,232,255,.8);
      pointer-events: none;
    }
    @media (max-width: 520px) {
      .${shellClass}::after { font-size: 8px; padding: 7px 10px; bottom: calc(100% + 10px); }
    }
    @media (prefers-reduced-motion: reduce) {
      .${launcherClass}, .${shellClass}, .${shellClass}::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  const enhance = () => {
    const candidates = document.querySelectorAll(
      '[id*="qualzo" i], [class*="qualzo" i], iframe[src*="qualzo" i], iframe[title*="chat" i]',
    );
    candidates.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const visibleLauncher =
        rect.width > 0 &&
        rect.height > 0 &&
        rect.width <= 180 &&
        rect.height <= 180 &&
        rect.bottom > 0 &&
        rect.right > 0 &&
        rect.top < window.innerHeight &&
        rect.left < window.innerWidth;
      if (!visibleLauncher) return;
      element.classList.add(launcherClass);
      let shell = element.parentElement;
      for (let depth = 0; shell && depth < 3; depth++, shell = shell.parentElement) {
        const css = getComputedStyle(shell);
        if (css.position === "fixed" || shell === document.body) {
          if (shell !== document.body) {
            shell.classList.add(shellClass);
            if (css.position === "static") shell.style.position = "relative";
          }
          break;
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
  window.addEventListener("scroll", schedule, { passive: true });
})();
