(() => {
/* ===== Change here ===== */
  const CONFIG = {
    label: "let’s collab",                 // text on the pill
    link: "https://wa.me/8801829796335?text=Hi%20Tithy%2C%20I%27d%20like%20to%20collab!",   // where a click goes (WhatsApp, email, #contact, a form...)
    // On a real site, turn this on: slow graphics chips then get the light CSS pill instead, so the page never lags.
    // It's off in this demo so you always see the 3D on a computer.
    speedTest: true,
  };

  const $ = (s) => document.querySelector(s);
  const frame = $("#venomFrame"), hit = $("#venomHit"), status = $("#status");
  hit.textContent = CONFIG.label;
  hit.href = CONFIG.link;
  if (/^https?:/.test(CONFIG.link)) { hit.target = "_blank"; hit.rel = "noopener"; }
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let geo = null, ready = false, rect = null;

  // Time a few real goo frames. Smooth needs ~16 ms per frame for everything; the goo gets 10 ms at most.
  function gpuFastEnough() {
    try {
      const w = frame.contentWindow, v = w.VenomButton, cv = w.document.getElementById("stage");
      const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      const sync = () => { probe.drawImage(cv, 0, 0, 1, 1); probe.getImageData(0, 0, 1, 1); }; // waits for the GPU
      v._debug.paused = true; sync();
      const t = [];
      for (let i = 0; i < 5; i++) { const s = performance.now(); v._debug.advance(1 / 240); sync(); t.push(performance.now() - s); }
      v._debug.paused = false;
      t.sort((a, b) => a - b);
      status.textContent = `goo frame: ${t[2].toFixed(1)} ms`;
      return t[2] < 10;
    } catch { return false; }
  }

  // put the invisible link exactly over the 3D pill
  const measure = () => { rect = frame.getBoundingClientRect(); };
  const place = () => {
    if (!geo || !ready) return;
    measure();
    Object.assign(hit.style, { left: `${rect.left + geo.cx - geo.hw}px`, top: `${rect.top + geo.cy - geo.hh}px`, width: `${geo.hw * 2}px`, height: `${geo.hh * 2}px` });
  };
  // forward the mouse to the frame (it can't see the mouse itself)
  const send = (t, e) => {
    if (!ready || !rect) return;
    frame.contentWindow.postMessage({ venom: "ptr", t, x: e ? e.clientX - rect.left : 0, y: e ? e.clientY - rect.top : 0, pt: e ? e.pointerType : "mouse" }, "*");
  };
  addEventListener("pointermove", (e) => send("move", e), { passive: true });
  addEventListener("pointerdown", (e) => send("down", e), { passive: true });
  addEventListener("pointerup", (e) => send("up", e), { passive: true });
  document.documentElement.addEventListener("pointerleave", () => send("leave"));
  addEventListener("blur", () => send("leave"));
  addEventListener("resize", () => { measure(); send("layout"); place(); });

  // messages from the frame: "ready", "layout" (where the pill is), "engaged" (goo is holding the cursor)
  addEventListener("message", (m) => {
    if (m.source !== frame.contentWindow || !m.data) return;
    const d = m.data;
    if (d.venom === "layout") { geo = d; place(); }
    if (d.venom === "ready") setTimeout(() => {
      if (CONFIG.speedTest && !gpuFastEnough()) { frame.remove(); status.textContent += " · too slow, using the simple pill"; return; }
      ready = true; measure(); document.documentElement.classList.add("goo-ready"); place();
    }, 400);
    if (d.venom === "engaged") document.documentElement.classList.toggle("venom-engaged", !!d.on);
  });

  // load the heavy 3D last, only on computers, once the page is idle
  if (finePointer && !reduceMotion) {
    const go = () => { frame.src = `collab/venom.html?label=${encodeURIComponent(CONFIG.label)}`; };
    setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 3000 }) : go()), 800);
  } else {
    frame.remove();
    status.textContent = "Phone or reduced motion: showing the simple pill.";
  }
})();
