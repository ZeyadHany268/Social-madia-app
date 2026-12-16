// The hand-off into the app: a band of light crosses the auth screen and the
// feed is what it leaves behind. Pure CSS on purpose. The WebGL version of this
// was the most expensive thing in the app on a real phone, so this one is a
// transform and a mask the browser composites on the GPU, with a backdrop blur
// for the glass: no canvas, no second WebGL context, no extra chunk.
export function glassHandOff(_el: Element | null, go: () => void) {
  if (
    typeof document === "undefined" ||
    typeof Element.prototype.animate !== "function" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    go();
    return;
  }

  const veil = document.createElement("div");
  veil.className = "handoff-veil";
  veil.setAttribute("aria-hidden", "true");
  veil.innerHTML = '<div class="handoff-glass"></div><div class="handoff-band"></div>';

  const shell = document.getElementById("root");
  shell?.classList.add("handoff-lean");
  document.body.appendChild(veil);

  // Driven frame by frame: two transform writes per frame, and the transform is
  // still the compositor's work, not ours.
  const layers = Array.from(veil.children) as HTMLElement[];
  const started = performance.now();
  const DURATION = 780;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now: number) => {
    const p = Math.min(1, (now - started) / DURATION);
    const x = -100 + 200 * ease(p);
    for (const layer of layers) layer.style.transform = `translate3d(${x}%, 0, 0)`;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);

  // The auth page leans only while the band is coming; the app it uncovers is sharp.
  window.setTimeout(() => {
    shell?.classList.remove("handoff-lean");
    go();
  }, 360);
  window.setTimeout(() => veil.remove(), 900);
}
