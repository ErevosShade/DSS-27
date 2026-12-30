import { textPixels } from "./textMorph";

const ramp = (value: number, start: number, end: number) => {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
};

export function attachCampusMorph(track: HTMLElement) {
  const pin = track.querySelector<HTMLElement>(".campus-pin")!;
  const source = pin.querySelector<HTMLElement>(".campus-source")!;
  const heading = pin.querySelector("h2")!;
  const canvas = pin.querySelector<HTMLCanvasElement>(".campus-particles")!;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dissolveStart = .53;
  const stretch = 1.2;
  const duration = dissolveStart + (1 - dissolveStart) * stretch;
  track.style.setProperty("--morph-duration", String(duration));

  let frame = 0;
  let size = 3;
  let start = 0;
  let distance = 1;
  let last = -1;
  let from: ReturnType<typeof textPixels> = [];
  let to: typeof from = [];

  function render() {
    frame = 0;
    // Preserve the opening timing and stretch only the particle sequence.
    const scroll = Math.max(0, (start - track.getBoundingClientRect().top) / distance);
    const progress = Math.min(1, scroll <= dissolveStart ? scroll : dissolveStart + (scroll - dissolveStart) / stretch);
    if (last === progress || !ctx) return;
    last = progress;
    // Finish the original two scale reveals before dissolving the second line.
    const firstExit = ramp(progress, .06, .23);
    const secondEnter = ramp(progress, .23, .41);
    const dissolve = ramp(progress, dissolveStart, .6);
    const assembled = ramp(progress, .84, .92);
    pin.toggleAttribute("data-trail", dissolve < 1);
    pin.style.setProperty("--trail-opacity", String(1 - dissolve));
    pin.toggleAttribute("data-forming", progress < .88);
    pin.style.setProperty("--first", String(1 - firstExit));
    pin.style.setProperty("--first-scale", String(1 - .2 * firstExit));
    pin.style.setProperty("--source", String(secondEnter * (1 - dissolve)));
    pin.style.setProperty("--source-scale", String(1.2 - .2 * secondEnter));
    pin.style.setProperty("--heading", String(assembled));
    pin.style.setProperty("--details", String(ramp(progress, .78, .97)));
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!dissolve || assembled === 1 || !from.length || !to.length) return;

    ctx.globalAlpha = dissolve * (1 - assembled);
    const count = Math.max(from.length, to.length);
    for (let i = 0; i < count; i++) {
      const a = from[Math.floor(i * from.length / count)];
      const b = to[Math.floor(i * to.length / count)];
      // Fixed offsets keep the same particle paths when scrolling backwards.
      const phase = i * 2.39996;
      const t = ramp(progress - .035 * (1 + Math.sin(phase)), .57, .8);
      const burst = Math.sin(Math.PI * t);
      const x = a.x + (b.x - a.x) * t + Math.cos(phase) * burst * canvas.width * .17;
      const y = a.y + (b.y - a.y) * t + Math.sin(phase * 3.7) * burst * canvas.height * .29;
      ctx.fillStyle = burst > .5 && i % 7 === 0 ? "#f5c518" : t < .5 ? a.color : b.color;
      ctx.fillRect(Math.round(x), Math.round(y), size, size);
    }
  }

  function measure() {
    const rect = pin.getBoundingClientRect();
    size = rect.width < 760 ? 2 : 4;
    start = Math.max(0, (window.innerHeight - rect.height) / 2);
    pin.style.top = start + "px";
    canvas.width = Math.round(rect.width);
    canvas.height = Math.round(rect.height);
    distance = Math.max(1, (track.offsetHeight - pin.offsetHeight) / duration);
    // Sample the settled lettering even when resizing during its entrance.
    pin.style.setProperty("--source-scale", "1");
    from = textPixels(source, rect, size);
    to = textPixels(heading, rect, size);
    last = -1;
    render();
  }

  function queue() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  track.classList.add("is-morphing");
  const observer = new ResizeObserver(measure);
  observer.observe(pin);
  observer.observe(heading);
  observer.observe(source);
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", measure);
  document.fonts.addEventListener("loadingdone", measure);
  measure();
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", measure);
    document.fonts.removeEventListener("loadingdone", measure);
    pin.removeAttribute("data-forming");
    track.classList.remove("is-morphing");
  };
}
