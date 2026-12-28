(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toast = document.getElementById("toast");
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
  }

  async function copyText(text, label) {
    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await Promise.race([
          navigator.clipboard.writeText(text),
          new Promise((_, reject) => window.setTimeout(reject, 500))
        ]);
        ok = true;
      } catch (_) {
        ok = false;
      }
    }
    if (!ok) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, area.value.length);
      try {
        ok = document.execCommand("copy");
      } catch (_) {
        ok = false;
      }
      document.body.removeChild(area);
    }
    showToast(ok ? `已复制${label || "内容"}，可直接粘贴使用` : "复制未成功，请长按或手动复制链接");
  }

  document.querySelectorAll("[data-copy], [data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", () => {
      let value = btn.dataset.copy || "";
      let label = btn.dataset.label || "内容";
      if (btn.dataset.copyText) {
        const key = btn.dataset.copyText;
        value = (window.SHARE_TEXTS && window.SHARE_TEXTS[key]) || "";
        label = "分享文案（含链接与口令）";
      }
      if (!value) return;
      copyText(value, label);
      btn.classList.add("copied");
      window.setTimeout(() => btn.classList.remove("copied"), 1200);
    });
  });

  const cards = [...document.querySelectorAll(".link-card")];
  const canvas = document.getElementById("petals");
  const context = canvas.getContext("2d", { alpha: true });
  const palette = [
    [255, 138, 178],
    [255, 180, 205],
    [238, 105, 155],
    [255, 214, 230]
  ];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let frameId = 0;
  let lastFrame = performance.now();
  const petals = [];
  const ripples = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawHeart(x, y, size, angle) {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.scale(size / 16, size / 16);
    context.beginPath();
    context.moveTo(0, 5);
    context.bezierCurveTo(-8, -2, -9, -9, -4.5, -10);
    context.bezierCurveTo(-1.5, -10.6, 0, -8, 0, -6.5);
    context.bezierCurveTo(0, -8, 1.5, -10.6, 4.5, -10);
    context.bezierCurveTo(9, -9, 8, -2, 0, 5);
    context.closePath();
    context.fill();
    context.restore();
  }

  function seedPetals() {
    petals.length = 0;
    const count = width < 760 ? 14 : 24;
    for (let i = 0; i < count; i += 1) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 7 + Math.random() * 9,
        speed: 12 + Math.random() * 20,
        drift: 8 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.9,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 0.14 + Math.random() * 0.2
      });
    }
  }

  function handlePointerMove(event) {
    const normalizedX = (event.clientX / width - 0.5) * -10;
    const normalizedY = (event.clientY / height - 0.5) * -8;
    root.style.setProperty("--px", `${normalizedX.toFixed(2)}px`);
    root.style.setProperty("--py", `${normalizedY.toFixed(2)}px`);

    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) {
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
        break;
      }
    }
  }

  function handlePointerDown(event) {
    if (reduceMotion) return;
    ripples.push({ x: event.clientX, y: event.clientY, r: 6, life: 1 });
  }

  function animate(now) {
    const delta = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    context.clearRect(0, 0, width, height);

    for (const p of petals) {
      p.y += p.speed * delta;
      p.phase += delta * 1.1;
      p.rot += p.spin * delta;
      p.x += Math.sin(p.phase) * p.drift * delta;
      if (p.y > height + 24) {
        p.y = -20;
        p.x = Math.random() * width;
      }
      const [r, g, b] = p.color;
      context.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
      drawHeart(p.x, p.y, p.size, Math.sin(p.phase) * 0.35 + p.rot * 0.25);
    }

    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const ripple = ripples[i];
      ripple.r += 150 * delta;
      ripple.life -= 1.5 * delta;
      if (ripple.life <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      context.beginPath();
      context.arc(ripple.x, ripple.y, ripple.r, 0, Math.PI * 2);
      context.strokeStyle = `rgba(238, 109, 155, ${ripple.life * 0.28})`;
      context.lineWidth = 1.6;
      context.stroke();
    }

    frameId = requestAnimationFrame(animate);
  }

  function start() {
    if (frameId || reduceMotion) return;
    lastFrame = performance.now();
    frameId = requestAnimationFrame(animate);
  }

  resize();
  if (!reduceMotion) seedPetals();
  window.addEventListener("resize", () => {
    resize();
    if (!reduceMotion && petals.length === 0) seedPetals();
  }, { passive: true });
  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("pointerdown", handlePointerDown, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    } else {
      start();
    }
  });
  start();
})();
