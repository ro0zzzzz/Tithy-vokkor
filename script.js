/* ===== All personal content lives here. Edit this object to change the site. ===== */
const CONTENT = {
  name: "Tithy Chakraborty",
  tagline: "I shape attention through pacing, motion and composition.",
  bio: "I’m Tithy Chakraborty, an AI video editor who cares about where a cut lands, how long a frame breathes and what the viewer feels next. I mix AI tools with classic editing craft to turn raw ideas and footage into stories that hold attention from the first second.",
  strengths: ["Visual direction", "Storytelling", "Pacing"],
  skills: ["Pacing", "Color grading", "Sound design", "AI video", "Motion", "Storytelling"],
  tools: ["Claude", "Flow", "ChatGPT", "Grok", "n8n", "Perplexity", "Gemini", "CapCut", "ElevenLabs", "Suno", "Cartesia"],
  // Placeholders: replace title and add "url" when your real videos are ready
  long: ["AI product commercial", "Brand story edit", "Podcast highlight cut", "Cinematic travel film"],
  short: ["Hook-first reel", "AI voiceover short", "Before / after edit", "Trending sound edit", "Product teaser"],
  email: "tithychakraborty14@gmail.com",
  whatsapp: "8801829796335",
  socials: [
    { n: "Facebook", u: "https://www.facebook.com/aritri.upsi" },
    { n: "Instagram", u: "https://www.instagram.com/t_for_tithy" }
  ]
};

(() => {
  const $ = (s) => document.querySelector(s), C = CONTENT;
  const set = (id, h) => { $(id).innerHTML = h; };
  set("#name", C.name.split(" ").join("<br>"));
  set("#tag", C.tagline);
  set("#tools", C.tools.map((t) => `<span>${t}</span>`).join(""));
  const sk = C.skills.map((s) => `<span>${s} <em>✦</em></span>`).join("");
  set("#skills", sk + sk);
  const card = (t, i, w) => `<article><div class="th"><span>▶</span></div><h4>${t}</h4><small>Sample ${String(i + 1).padStart(2, "0")} · replace me</small></article>`;
  set("#long", C.long.map(card).join(""));
  set("#short", C.short.map(card).join(""));
  set("#bio", C.bio);
  set("#pills", C.strengths.map((s) => `<span>${s}</span>`).join(""));
  set("#mail", C.email);
  $("#wa").href = `https://wa.me/${C.whatsapp}`;
  set("#socials", C.socials.map((s) => `<a class="btn" href="${s.u}" target="_blank" rel="noopener">${s.n}</a>`).join(""));
  $("#copy").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(C.email); e.target.textContent = "Copied"; setTimeout(() => (e.target.textContent = "Copy"), 1600); } catch {}
  });
})();
