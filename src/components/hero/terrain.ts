import { seededRandom } from "@/lib/motion";

// The surface is sampled in rows receding into the distance. Two shifting
// ridges trace the overlapping peaks in the SDS mark. Each sample also owns
// one destination in the bitmap wordmark for the scroll transition.
const vertex = `#version 300 es
precision highp float;
in vec4 field;
in vec2 letter;
uniform vec2 viewport;
uniform vec3 pointer;
uniform float time;
uniform float progress;
uniform float ratio;
uniform float density;
out vec3 tint;
out float alpha;
out float bloom;

float ridge(float x, float width) {
  float q = x/width;
  return exp(-q*q);
}
void main() {
  float a = field.x;
  float d = field.y;
  float r = field.z;
  float k = field.w;
  float t = time*.28;
  float flight = smoothstep(.0,.26,progress);
  float gather = smoothstep(.09 + r*.07,.315 + k*.04, progress);
  float exitWave = smoothstep(.45 + r*.06,.75,progress);
  float aspect = viewport.x/viewport.y;
  float portrait = 1.-smoothstep(.62,1.18,aspect);

  // Project a broad, gently rolling valley towards the eye. More detail and
  // larger grains towards the viewer give the grid a sense of depth.
  float v = d*d*.6+d*.4;
  float x = a*(.57+v*.28);
  float u = x + sin(5.*v+t)*.041;
  float left = ridge(u+.48-.19*v+.08*sin(v*7.+t), .185);
  float right = ridge(u-.42+.06*cos(v*8.+t), .143);
  float y = .638+.55*v;
  y -= left*(.18+.125*sin(v*9.+t*.63+.9));
  y -= right*(.25+.145*cos(v*10.+t*.71-2.2));
  y += (.051+.044*v)*sin(x*11.+v*12.+.57*t)+.037*cos(7.1*x-v*8.-t*.67);
  y += v*.06*cos(x*13.+d*6.+t);
  y = mix(y,y*.55+.486,portrait);
  vec2 pos = vec2(x+.5,y);
  vec2 delta = (pos-pointer.xy)*vec2(aspect,1.);
  float radius = length(delta);
  pos.y += pointer.z*.046*sin(26.*radius-t*4.)*exp(-13.*radius*radius);
  pos.x += pointer.z*.014*exp(-24.*radius*radius)*sin(t*3.1);
  float dust = step(.966,r);
  pos.y -= dust*.29*pow(k,3.)*(.65+.35*sin(6.28*k+t));
  pos.x += dust*.012*sin(t*1.3+k*258.);
  pos += vec2(k-.5,r-.5)*(.0014+.002*v);
  float energy = (.18+.56*v+.45*left+.52*right)*(.36+.64*pow(r,1.9));
  energy *= smoothstep(.0,.19,d);
  energy += .25*pow(max(0.,cos(d*34.+x*4.-t*2.)),14.);
  energy += pointer.z*.27*exp(-28.*radius*radius);
  energy *= mix(1.,.52+.35*sin(12.*r+time),dust);
  float size = (.68+1.6*v+.28*r)*density;
  size += step(.994,r)*2.1;
  vec2 noise = vec2(k-.5,fract(r*829.35)-.5);
  pos = vec2(.5,.61) + (pos-vec2(.5,.61)) * (1.+flight*.78);
  pos.y -= flight*(.26+.38*r);
  vec2 target = (letter-.5)*min(.85,1.67/aspect)*vec2(1.,aspect) + vec2(.5,.45);
  float mid = sin(gather*3.14159);
  pos = mix(pos,target,gather)+(noise*.17+vec2(cos(x*7.+v*3.+t),sin(d*6.+u*3.+t))*.28)*mid;
  pos += gather*pointer.z*noise*.06*exp(-120.*dot((target-pointer.xy),(target-pointer.xy)));
  pos += exitWave*((target-.5)*3.8 + .32*noise + vec2(target.y-.45, .5-target.x)*1.7);
  size = mix(size, max(1.45,viewport.x/490.),gather);
  size += 1.*exitWave;
  tint = mix(vec3(.43,.66,.14),vec3(.77,1.,.255),smoothstep(.15,.92,energy));
  tint = mix(tint,vec3(.79,1.,.31),gather);
  alpha = mix(energy*.96,(.16+.26*r)*smoothstep(.16, .67, r),gather);
  alpha *= 1.-smoothstep(.50,.705,progress);
  bloom = step(.994,r)*(1.-gather);
  gl_Position = vec4((pos*2.-1.)*vec2(1.,-1.),0.,1.);
  gl_PointSize = size*ratio;
}`;

const fragment = `#version 300 es
precision mediump float;
in vec3 tint;
in float alpha;
in float bloom;
out vec4 outColor;
void main() {
  float dist = length(gl_PointCoord-.5);
  float edge = 1.-smoothstep(.32,.64,dist);
  outColor = vec4(tint,alpha*mix(edge,1.,bloom));
}`;

function makeGrid(cols: number, rows: number) {
  const surface = document.createElement("canvas");
  surface.width = 480;
  surface.height = 120;
  const ctx = surface.getContext("2d");
  if (!ctx) return;
  ctx.font = '111px "Mesra Pixel", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  ctx.fillText("DSS'27", 240, 60, 475);
  const letters = ctx.getImageData(0, 0, 480, 120).data;
  const targets: number[] = [];
  for (let i = 0; i < letters.length; i += 4) if (letters[i] > 110) targets.push(i / 4);
  const random = seededRandom(27);
  const grid = new Float32Array(cols * rows * 6);
  for (let i = 0; i < cols * rows; i++) {
    const dest = targets[i % targets.length];
    grid.set([(i % cols) / (cols - 1) * 2 - 1, Math.floor(i / cols) / rows, random(), random(),
      dest % 480 / 480, .5 + (Math.floor(dest / 480) - 60) / 480], i * 6);
  }
  return grid;
}

export function terrain(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, depth: false });
  if (!gl) return;
  const compact = canvas.clientWidth < 760;
  const points = makeGrid(compact ? 225 : 492, compact ? 158 : 224);
  if (!points) return;
  const count = points.length / 6;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  for (const [name, size, offset] of [["field",4,0],["letter",2,16]] as const) {
    const index = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, gl.FLOAT, false, 24, offset);
  }
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const phase = uniform("progress");
  const mouse = uniform("pointer");
  const time = uniform("time");
  let frame = 0;
  let progress = 0;
  let paused = false;
  let visible = true;
  let previous = 0;
  let clock = 0;
  let x = .5, y = .7, force = 0, targetForce = 0;

  function draw(now: number) {
    frame = 0;
    if (!visible || progress >= .71 || !gl) return;
    const dt = Math.min(50, now - previous);
    previous = now;
    if (!paused) {
      clock += dt;
      frame = requestAnimationFrame(draw);
    }
    force += (targetForce - force) * .17;
    gl.uniform3f(mouse, x, y, paused ? 0 : force);
    gl.uniform1f(phase, progress);
    gl.uniform1f(time, clock / 1000);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
  }
  function wake() { if (!frame) frame = requestAnimationFrame(draw); }

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const ratio = Math.min(2, window.devicePixelRatio);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniform("viewport"), w, h);
    gl.uniform1f(uniform("density"), Math.max(.78, Math.min(1.6, w / (compact ? 620 : 1360))));
    gl.uniform1f(uniform("ratio"), ratio);
    wake();
  };
  const move = (event: PointerEvent) => {
    if (!visible || paused) return;
    const rect = canvas.getBoundingClientRect();
    x = (event.clientX - rect.left) / rect.width;
    y = (event.clientY - rect.top) / rect.height;
    targetForce = 1;
  };
  const leave = () => { targetForce = 0; };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  observer.observe(canvas);
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", move, { passive: true });
  window.addEventListener("pointerup", leave);
  document.addEventListener("pointerleave", leave);
  resize();
  return {
    moveTo(t: number) {
      progress = t;
      if (t >= .71) gl.clear(gl.COLOR_BUFFER_BIT);
      else wake();
    },
    pause(value: boolean) { paused = value; wake(); },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", leave);
      document.removeEventListener("pointerleave", leave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
