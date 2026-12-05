/* Qualzo launcher replacement skin.
   The visual layer sits above the original launcher with pointer-events:none,
   so clicks pass through to Qualzo and its original chat behavior is preserved. */
(() => {
  const overlayId = "qualzo-custom-launcher-skin";
  const styleId = "qualzo-custom-launcher-style";

  const style = document.createElement("style");
  style.id = styleId;
  style.textContent = `
    @keyframes qzOrbFloat {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-4px) scale(1.035); }
    }
    @keyframes qzOrbPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(111, 91, 255, .36), 0 8px 25px rgba(40, 48, 130, .35); }
      50% { box-shadow: 0 0 0 10px rgba(111, 91, 255, 0), 0 12px 32px rgba(40, 48, 130, .48); }
    }
    #${overlayId} {
      position: fixed;
      z-index: 2147483646;
      display: grid;
      place-items: center;
      border-radius: 50%;
      pointer-events: none !important;
      background: transparent;
      animation: qzOrbFloat 3s ease-in-out infinite;
      contain: layout paint;
    }
    #${overlayId} .qz-orb {
      position: relative;
      display: grid;
      width: 100%;
      height: 100%;
      place-items: center;
      overflow: hidden;
      border: 1.5px solid rgba(255,255,255,.72);
      border-radius: 50%;
      color: white;
      background:
        radial-gradient(circle at 30% 22%, rgba(255,255,255,.55), transparent 24%),
        linear-gradient(145deg, #8b5cf6 0%, #5355e8 48%, #087eaa 100%);
      box-shadow: inset 0 1px 5px rgba(255,255,255,.35);
      animation: qzOrbPulse 2.5s ease-out infinite;
      font: 800 17px/1 Inter, system-ui, sans-serif;
      letter-spacing: -.04em;
    }
    #${overlayId} .qz-orb::before {
      content: "✦";
      position: absolute;
      top: 12%;
      right: 17%;
      color: #fff;
      font-size: 11px;
      text-shadow: 0 0 9px rgba(255,255,255,.95);
    }
    #${overlayId} .qz-orb::after {
      content: "";
      position: absolute;
      inset: 5px;
      border: 1px solid rgba(255,255,255,.28);
      border-radius: 50%;
    }
    @media (prefers-reduced-motion: reduce) {
      #${overlayId}, #${overlayId} .qz-orb { animation: none !important; }
    }
  `;
  if (!document.getElementById(styleId)) document.head.appendChild(style);

  let overlay = null;
  let target = null;

  const findLauncher = () => {
    const frames = [...document.querySelectorAll('iframe[src*="qualzo" i]')];
    return (
      frames.find((frame) => {
        const rect = frame.getBoundingClientRect();
        return (
          rect.width >= 35 &&
          rect.width <= 180 &&
          rect.height >= 35 &&
          rect.height <= 180 &&
          rect.bottom > 0 &&
          rect.right > 0 &&
          rect.top < window.innerHeight &&
          rect.left < window.innerWidth
        );
      }) || null
    );
  };

  const paint = () => {
    const nextTarget = findLauncher();
    if (!nextTarget) {
      if (overlay) overlay.style.display = "none";
      target = null;
      return;
    }
    target = nextTarget;
    const rect = target.getBoundingClientRect();
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = overlayId;
      overlay.setAttribute("aria-hidden", "true");
      overlay.innerHTML = '<div class="qz-orb">AI</div>';
      document.body.appendChild(overlay);
    }
    overlay.style.display = "grid";
    overlay.style.left = rect.left + "px";
    overlay.style.top = rect.top + "px";
    overlay.style.width = rect.width + "px";
    overlay.style.height = rect.height + "px";
  };

  let raf = 0;
  const schedule = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      paint();
    });
  };

  paint();
  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
  });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("scroll", schedule, { passive: true });
  setInterval(schedule, 1200);
})();
