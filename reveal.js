(() => {
/* ===== Change your photos here =====
     Both photos must be the same size, with the person in the same place.
     Make the hero version with an AI image editor (Gemini, ChatGPT) using your normal photo, e.g.:
     "Edit this photo. Keep everything exactly the same: same person, same pose, same framing, same crop,
      same background, same lighting. Only change the person into Batman: full mask and suit. Photorealistic." */
  const CONFIG = {
    normal: "assets/me-front.webp",
    hero: "assets/me-mask.webp",
    size: 0.2,        // lens radius on hover, as a share of the photo width
    pressSize: 0.32,  // lens radius while the mouse is held down
    smooth: 0.18,     // how fast the lens follows (1 = instantly)
  };

  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#normal").src = CONFIG.normal;
  $("#hero").src = CONFIG.hero;

  const wrap = $("#reveal"), frame = $("#frame"), layer = $("#heroLayer"), ring = $("#ring");
  // target (tx, ty, tr) and current (x, y, r): the current values ease toward the target every frame
  let tx = 0.5, ty = 0.5, x = 0.5, y = 0.5, r = 0, tr = 0, raf = null;

  const tick = () => {
    const k = reduceMotion ? 1 : CONFIG.smooth;
    x = lerp(x, tx, k); y = lerp(y, ty, k); r = lerp(r, tr, reduceMotion ? 1 : 0.12);
    const w = frame.clientWidth, h = frame.clientHeight;
    layer.style.setProperty("--mx", `${x * w}px`);
    layer.style.setProperty("--my", `${y * h}px`);
    layer.style.setProperty("--r", `${r}px`);
    ring.style.left = `${x * w}px`; ring.style.top = `${y * h}px`;
    ring.style.width = ring.style.height = `${r * 2}px`;
    // keep animating only while something is still moving
    raf = Math.abs(r - tr) > 0.3 || Math.abs(x - tx) > 0.001 || Math.abs(y - ty) > 0.001 ? requestAnimationFrame(tick) : null;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const setPos = (e) => { const b = frame.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; };

  frame.addEventListener("pointerenter", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * CONFIG.size; wrap.classList.add("active"); kick(); });
  frame.addEventListener("pointermove", (e) => { setPos(e); if (tr < frame.clientWidth * CONFIG.size) tr = frame.clientWidth * CONFIG.size; kick(); });
  frame.addEventListener("pointerleave", () => { tr = 0; wrap.classList.remove("active"); kick(); });
  frame.addEventListener("pointerdown", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * CONFIG.pressSize; wrap.classList.add("active"); frame.setPointerCapture(e.pointerId); kick(); });
  frame.addEventListener("pointerup", (e) => { tr = e.pointerType === "mouse" ? frame.clientWidth * CONFIG.size : 0; if (tr === 0) wrap.classList.remove("active"); kick(); });
  frame.addEventListener("pointercancel", () => { tr = 0; wrap.classList.remove("active"); kick(); });
})();
