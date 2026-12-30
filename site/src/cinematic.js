export function startCinematic() {
  const story = document.querySelector(".cinematic-story");
  if (!story) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const connection = navigator.connection;
  if (motion.matches || connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || "")) return;
  const stage = story.querySelector(".story-stage");
  const canvas = story.querySelector("canvas");
  const ctx = canvas?.getContext("2d", { alpha: false });
  if (!ctx) return;
  const panels = [...story.querySelectorAll(".story-panel")];
  const progress = story.querySelector(".story-progress span");
  const counter = story.querySelector(".story-counter");
  const mobile = matchMedia("(max-width: 900px)");
  const count = 33;
  let frames = [], loading = new Set(), visible = false, raf = 0, revision = 0, current = 0, lastDraw = -1;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const url = (i) => `/assets/cinematic/${mobile.matches ? "m" : "d"}-${String(i).padStart(2, "0")}.webp`;
  const load = (i) => {
    if (i < 0 || i >= count || frames[i] || loading.has(i)) return;
    loading.add(i);
    const image = new Image();
    const version = revision;
    image.onload = () => {
      if (version !== revision) return;
      frames[i] = image;
      loading.delete(i);
      if (visible) schedule();
      if (i === 0) {
        story.classList.add("story-ready");
        schedule();
      }
    };
    image.onerror = () => { if (version === revision) loading.delete(i); };
    image.src = url(i);
  };
  const drawImage = (image, alpha = 1) => {
    if (!image) return;
    canvas.dataset.frame = image.src.split("/").pop();
    const iw = image.naturalWidth, ih = image.naturalHeight;
    const scale = mobile.matches
      ? Math.min(canvas.width / iw, canvas.height / ih)
      : Math.max(canvas.width / iw, canvas.height / ih);
    const w = iw * scale, h = ih * scale;
    if (alpha === 1 && mobile.matches) {
      ctx.fillStyle = "#0c0b10";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.globalAlpha = alpha;
    ctx.drawImage(image, (canvas.width-w)/2, mobile.matches ? 0 : (canvas.height-h)/2, w, h);
    ctx.globalAlpha = 1;
  };
  const render = () => {
    raf = 0;
    if (!visible || document.hidden) return;
    const rect = story.getBoundingClientRect();
    const distance = Math.max(1, story.offsetHeight - stage.offsetHeight);
    const p = clamp((stage.getBoundingClientRect().top - rect.top) / distance);
    current = p * (count - 1);
    const low = Math.floor(current), high = Math.min(count-1, low+1);
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    const width = Math.round(stage.clientWidth * scale), height = Math.round(stage.clientHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width; canvas.height = height; lastDraw = -1;
    }
    load(low); load(high); load(low+2); load(low-1);
    if (frames[low] && (lastDraw !== current || frames[high])) {
      drawImage(frames[low]);
      if (frames[high]) drawImage(frames[high], current-low);
      lastDraw = current;
    }
    const scene = Math.min(4, Math.round(p*4));
    panels.forEach((panel, i) => {
      panel.classList.toggle("is-current", i === scene);
      panel.setAttribute("aria-hidden", String(i !== scene));
      panel.inert = i !== scene;
    });
    if (progress) progress.style.transform = `scaleX(${p})`;
    if (counter) counter.textContent = `0${scene+1} / 05`;
  };
  function schedule() { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(render); }
  const reset = () => {
    revision++; frames = []; loading = new Set(); lastDraw = -1;
    story.classList.remove("story-ready");
    panels.forEach((panel, i) => { panel.removeAttribute("aria-hidden"); panel.inert = false; panel.classList.toggle("is-current", i === 0); });
    load(0);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  });
  observer.observe(story);
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule, { passive: true });
  mobile.addEventListener("change", reset);
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", () => location.reload());
  reset();

  // Warm the sequence gradually, leaving the first frame and page content ahead of it.
  const warm = (i = 1) => {
    if (i >= count || document.hidden) return;
    load(i);
    setTimeout(() => warm(i+1), 180);
  };
  setTimeout(() => warm(), 900);

  let played = false;
  try { played = sessionStorage.getItem("navio-opening") === "played"; } catch {}
  if (played || scrollY > 8) return;
  try { sessionStorage.setItem("navio-opening", "played"); } catch {}
  const opening = document.createElement("div");
  opening.className = "story-intro-light";
  opening.setAttribute("aria-hidden", "true");
  const star = document.createElement("img");
  star.src = "/assets/icon/navio-star.png"; star.alt = "";
  opening.append(star); stage.append(opening);
  const events = ["pointerdown", "wheel", "keydown", "touchstart", "scroll"];
  const finish = () => {
    opening.remove();
    events.forEach(name => removeEventListener(name, finish));
  };
  events.forEach(name => addEventListener(name, finish, { passive: true, once: true }));
  opening.addEventListener("animationend", (e) => { if (e.target === opening) finish(); });
  setTimeout(finish, 2300);
}
