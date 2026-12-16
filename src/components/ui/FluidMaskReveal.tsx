'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

interface FluidMaskRevealProps {
  src?: string;
  background?: string;
  maskText?: string;
  fluidStrength?: number;
  fluidRadius?: number;
  fluidWave?: number;
  chromaticSplit?: number;
  style?: CSSProperties;
}

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
uniform sampler2D uImage;
uniform vec2 uResolution;
uniform vec2 uImageResolution;
uniform vec2 uPointer;
uniform vec2 uVelocity;
uniform float uTime;
uniform float uStrength;
uniform float uRadius;
uniform float uWave;
uniform float uChromatic;
varying vec2 vUv;

vec2 coverUv(vec2 uv) {
    float canvasAspect = uResolution.x / max(uResolution.y, 1.0);
    float imageAspect = uImageResolution.x / max(uImageResolution.y, 1.0);
    vec2 scale = vec2(1.0);
    if (canvasAspect > imageAspect) scale.y = imageAspect / canvasAspect;
    else scale.x = canvasAspect / imageAspect;
    return uv * scale + (1.0 - scale) * 0.5;
}

void main() {
    vec2 delta = vUv - uPointer;
    delta.x *= uResolution.x / max(uResolution.y, 1.0);
    float dist = length(delta);
    float rNorm = dist / max(uRadius, 0.001);
    float falloff = exp(-3.2 * (rNorm * rNorm));
    float speed = min(length(uVelocity) * 14.0, 1.5);
    float ripple = sin(dist * 42.0 - uTime * 0.012);
    float waveMix = mix(1.0, 0.72 + ripple * 0.28, uWave);
    vec2 direction = dist > 0.0001 ? delta / dist : vec2(0.0);
    vec2 flow = uVelocity * falloff * uStrength * waveMix;
    flow += direction * falloff * uStrength * (0.45 + speed * 0.35) * (0.65 + 0.35 * ripple);

    vec2 uv = coverUv(vUv - flow);
    vec2 split = flow * uChromatic;
    float r = texture2D(uImage, uv - split).r;
    float g = texture2D(uImage, uv).g;
    float b = texture2D(uImage, uv + split).b;
    gl_FragColor = vec4(r, g, b, 1.0);
}
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function FluidMaskReveal({
  src = '/images/hero-contora-texture.jpg',
  background = '#0c0c0c',
  maskText = "DATA SCIENCE SUMMIT '27",
  fluidStrength = 0.14,
  fluidRadius = 0.28,
  fluidWave = 0.65,
  chromaticSplit = 0.85,
  style,
}: FluidMaskRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [textMaskUrl, setTextMaskUrl] = useState('');

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let active = true;
    const renderMask = async () => {
      const rect = root.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w < 10 || h < 10) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const c = document.createElement('canvas');
      c.width = w * dpr;
      c.height = h * dpr;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      const fs = Math.min(Math.max(w * 0.11, 44), 108);
      try {
        await document.fonts?.load(`700 ${fs}px "Pixelify Sans"`, maskText);
      } catch {
        // ignore
      }
      if (!active) return;
      ctx.font = `700 ${fs}px "Pixelify Sans", sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const words = maskText.split(/\s+/).filter(Boolean);
      const mid = Math.ceil(words.length / 2);
      const line1 = words.slice(0, mid).join(' ');
      const line2 = words.slice(mid).join(' ');
      if (line2) {
        ctx.fillText(line1, w / 2, h * 0.32);
        ctx.fillText(line2, w / 2, h * 0.72);
      } else {
        ctx.fillText(line1, w / 2, h / 2);
      }
      setTextMaskUrl(c.toDataURL('image/png'));
    };
    const ro = new ResizeObserver(renderMask);
    ro.observe(root);
    renderMask();
    return () => {
      active = false;
      ro.disconnect();
    };
  }, [maskText]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
    if (!gl) return;

    const vs = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    let raf = 0;
    let disposed = false;
    let imgW = 1;
    let imgH = 1;
    const pointer = { x: -10, y: -10 };
    const target = { x: -10, y: -10 };
    const vel = { x: 0, y: 0 };
    const velTarget = { x: 0, y: 0 };
    let lastP = { x: 0, y: 0 };
    let lastT = performance.now();

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, 'aPosition');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    gl.uniform1i(u('uImage'), 0);

    const resize = () => {
      const r = root.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const now = performance.now();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / (r.width || 1)));
      const y = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / (r.height || 1)));
      const dt = Math.max(8, now - lastT);
      velTarget.x = ((x - lastP.x) / dt) * 16.67;
      velTarget.y = ((y - lastP.y) / dt) * 16.67;
      target.x = x;
      target.y = y;
      lastP = { x, y };
      lastT = now;
    };
    const onLeave = () => {
      target.x = -10;
      target.y = -10;
      velTarget.x = 0;
      velTarget.y = 0;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    const ro = new ResizeObserver(resize);
    ro.observe(root);

    const render = (time: number) => {
      if (disposed) return;
      raf = requestAnimationFrame(render);
      pointer.x += (target.x - pointer.x) * 0.22;
      pointer.y += (target.y - pointer.y) * 0.22;
      vel.x += (velTarget.x - vel.x) * 0.22;
      vel.y += (velTarget.y - vel.y) * 0.22;
      velTarget.x *= 0.92;
      velTarget.y *= 0.92;

      gl.uniform2f(u('uResolution'), canvas.width, canvas.height);
      gl.uniform2f(u('uImageResolution'), imgW, imgH);
      gl.uniform2f(u('uPointer'), pointer.x, pointer.y);
      gl.uniform2f(u('uVelocity'), vel.x, vel.y);
      gl.uniform1f(u('uTime'), time);
      gl.uniform1f(u('uStrength'), fluidStrength);
      gl.uniform1f(u('uRadius'), fluidRadius);
      gl.uniform1f(u('uWave'), fluidWave);
      gl.uniform1f(u('uChromatic'), chromaticSplit);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (disposed) return;
      imgW = img.naturalWidth || 1;
      imgH = img.naturalHeight || 1;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      resize();
      raf = requestAnimationFrame(render);
    };
    img.src = src;

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [src, fluidStrength, fluidRadius, fluidWave, chromaticSplit]);

  const maskImg = textMaskUrl ? `url("${textMaskUrl}")` : 'none';

  return (
    <div
      ref={rootRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background,
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          ...(textMaskUrl
            ? {
                WebkitMaskImage: maskImg,
                maskImage: maskImg,
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
                WebkitMaskSize: '100% 100%',
                maskSize: '100% 100%',
              }
            : {}),
        }}
      >
        <canvas ref={canvasRef} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>
    </div>
  );
}
