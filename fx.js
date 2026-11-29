/* Cursor follower, nav behaviour and the per-letter tilt (all text on the page) */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) nav hides on scroll down, progress line
  const nav = document.getElementById("nav"), prog = document.getElementById("prog");
  let ly = 0;
  addEventListener("scroll", () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("hide", y > ly && y > 120);
    prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    ly = y;
  }, { passive: true });

  // 2) cursor follower (dot, ring, halo). Off on touch and reduced motion
  if (!reduced && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    const c = document.getElementById("cur");
    const [halo, ring, dot] = c.children;
    document.documentElement.classList.add("cur-on");
    let mx = -99, my = -99, rx = mx, ry = my, hx = mx, hy = my;
    addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      c.classList.toggle("big", !!e.target.closest("a,button,.card,.rail article"));
      c.classList.toggle("hide", !!e.target.closest(".reveal__frame"));
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2;
      hx += (mx - hx) * 0.12; hy += (my - hy) * 0.12;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      halo.style.transform = `translate3d(${hx}px,${hy}px,0)`;
      requestAnimationFrame(loop);
    })();
  }

  // 3) every letter on the page tilts on its own when the mouse touches it
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.nodeValue.trim() && !n.parentElement.closest("svg,script,style,iframe,#cur,[data-nt]") ? 1 : 2)
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((n) => {
    const p = n.parentElement;
    if (!p.children.length && !p.getAttribute("aria-label")) p.setAttribute("aria-label", n.nodeValue.trim());
    const frag = document.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach((tok) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { frag.append(" "); return; }
      const w = document.createElement("span");
      w.className = "lw";
      [...tok].forEach((ch) => {
        const s = document.createElement("span");
        s.className = "lt";
        s.textContent = ch;
        s.setAttribute("aria-hidden", "true");
        s.style.setProperty("--t", (Math.random() < 0.5 ? -1 : 1) * (7 + Math.random() * 9) + "deg");
        w.append(s);
      });
      frag.append(w);
    });
    n.replaceWith(frag);
  });
})();
