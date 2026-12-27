// Eight-frame, two-row atlases: open bag, packing, zip, ready, then four steps.
export const duration = 4450;
const twoPi = Math.PI * 2;
const footAnchors = [.415, .39, .37, .49, .5, .48, .48, .49];

function student(
  ctx: CanvasRenderingContext2D, sprite: HTMLImageElement, x: number, y: number,
  height: number, t: number, second: boolean, travel: number
) {
  const walk = Math.max(0, t - (second ? 2440 : 2680));
  const time = t - (second ? 340 : 80);
  const frame = walk ? 4 + Math.floor(walk / 120) % 4 :
    time < 530 ? 0 : time < 1030 ? 1 : time < 1510 ? 2 : 3;
  const mirror = second && !walk;
  const tile = sprite.naturalWidth / 4;
  // Keep each student's feet fixed as the backpack moves from floor to shoulder.
  const foot = footAnchors[frame];
  const xStep = x + travel + (frame === 5 || frame === 7 ? 1 : 0);

  ctx.save();
  ctx.translate(Math.round(xStep), Math.round(y));
  ctx.scale(mirror ? -1 : 1, 1);
  ctx.fillStyle = "#000a";
  ctx.beginPath();
  ctx.ellipse(0, 0, height * .32, height * .04, 0, 0, twoPi);
  ctx.fill();
  ctx.drawImage(sprite, (frame % 4) * tile, Math.floor(frame / 4) * tile, tile, tile,
    -height * foot, -height * .974, height, height);
  ctx.restore();
}

export function drawPacking(
  canvas: HTMLCanvasElement, images: HTMLImageElement[], elapsed: number
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width, h = canvas.height;
  const [room, laptop, books] = images;
  const scale = Math.max(w / room.naturalWidth, h / room.naturalHeight);
  const roomW = room.naturalWidth * scale, roomH = room.naturalHeight * scale;
  const floor = h * .765;
  const travel = Math.max(0, elapsed - 2300) / 1850;
  const size = Math.min(w * .53, h * .415);
  const gap = Math.min(w * .24, size * .72);
  const speed = Math.min(size * 1.52, w * .54);
  ctx.clearRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(room, (w - roomW) / 2 - 12 * travel, floor - roomH * .765, roomW + 24, roomH);

  for (let i = 1; i < 38; i++) {
    const wave = Math.sin(elapsed * .003 + i);
    ctx.fillStyle = `rgba(216,255,128,${.32 + .29 * wave})`;
    ctx.fillRect(Math.floor((i * 283) % w), Math.round(h * (.14 + i * 17 % 26 / 100) + wave * 2), 2, 2);
  }

  const firstWalk = Math.max(0, elapsed - 2680) / 1000 * speed;
  const secondWalk = Math.max(0, elapsed - 2440) / 1000 * speed;
  student(ctx, laptop, w / 2 - gap, floor, size, elapsed, false, firstWalk);
  student(ctx, books, w / 2 + gap, floor, size * .975, elapsed, true, secondWalk);

  // Pass through the final frame in rising pixel columns.
  const exit = (elapsed - duration + 560) / 560;
  if (exit > 0) {
    const cell = Math.ceil(Math.max(w, h) / 34);
    for (let x = 0; x < w; x += cell) {
      const lag = ((x / cell * 17) % 29) / 29;
      const edge = Math.floor(h * (1 - 1.36 * exit + lag * .3) / cell) * cell;
      ctx.clearRect(x, edge, cell, h + cell * 2);
      if (lag < .25) {
        ctx.fillStyle = "#c5ff41";
        ctx.fillRect(x, edge - cell, cell, cell);
      }
    }
  }
}
