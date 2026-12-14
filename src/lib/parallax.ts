type Layer = { el: HTMLElement; speed: number; fade: boolean };

const layers = new Set<Layer>();
let frame = 0;
let bound = false;

function update(): void {
  frame = 0;
  const vh = window.innerHeight;
  for (const layer of layers) {
    const host = layer.el.parentElement;
    if (!host) continue;
    const rect = host.getBoundingClientRect();
    if (rect.bottom < -300 || rect.top > vh + 300) continue;
    const offset = rect.top + rect.height / 2 - vh / 2;
    layer.el.style.transform = `translate3d(0, ${(-offset * layer.speed).toFixed(1)}px, 0)`;
    if (layer.fade) {
      const gone = Math.min(Math.max(-rect.top / (rect.height + 40), 0), 1);
      layer.el.style.opacity = String(1 - gone * 0.85);
    }
  }
  const doc = document.documentElement;
  const max = doc.scrollHeight - vh;
  doc.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
}

function schedule(): void {
  if (!frame) frame = requestAnimationFrame(update);
}

export function registerParallax(layer: Layer): () => void {
  layers.add(layer);
  if (!bound) {
    bound = true;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  schedule();
  return () => {
    layers.delete(layer);
    layer.el.style.transform = "";
    layer.el.style.opacity = "";
  };
}

export function bindProgress(): () => void {
  schedule();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
