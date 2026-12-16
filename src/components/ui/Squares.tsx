"use client";

import { useEffect, useRef } from "react";

interface SquaresProps {
  direction?: "diagonal" | "up" | "right" | "down" | "left";
  speed?: number;
  borderColor?: string;
  squareSize?: number;
  hoverFillColor?: string;
  className?: string;
}

export default function Squares({
  direction = "diagonal",
  speed = 0.4,
  borderColor = "#242420",
  squareSize = 44,
  hoverFillColor = "#e0492a",
  className = "",
}: SquaresProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number | null>(null);
  const numSquaresX = useRef<number>(0);
  const numSquaresY = useRef<number>(0);
  const gridOffset = useRef({ x: 0, y: 0 });
  const hoveredSquare = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      numSquaresX.current = Math.ceil(canvas.width / squareSize) + 1;
      numSquaresY.current = Math.ceil(canvas.height / squareSize) + 1;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const ripples: { x: number; y: number; born: number; strength: number }[] = [];

    const drawGrid = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = performance.now();

      const startX = Math.floor(gridOffset.current.x / squareSize) * squareSize;
      const startY = Math.floor(gridOffset.current.y / squareSize) * squareSize;

      for (let k = ripples.length - 1; k >= 0; k--) {
        if (now - ripples[k].born > 900) ripples.splice(k, 1);
      }

      for (let x = startX; x < canvas.width + squareSize; x += squareSize) {
        for (let y = startY; y < canvas.height + squareSize; y += squareSize) {
          const squareX = x - (gridOffset.current.x % squareSize);
          const squareY = y - (gridOffset.current.y % squareSize);
          const cx = squareX + squareSize / 2;
          const cy = squareY + squareSize / 2;

          let wave = 0;
          if (hoveredSquare.current) {
            const hx = hoveredSquare.current.x;
            const hy = hoveredSquare.current.y;
            const d = Math.hypot(cx - hx, cy - hy) / (squareSize * 2.6);
            if (d < 1) wave = Math.max(wave, (1 - d * d) * (1 - d * d));
          }
          for (const rp of ripples) {
            const r = ((now - rp.born) / 900) * 320;
            const dist = Math.abs(Math.hypot(cx - rp.x, cy - rp.y) - r);
            if (dist < squareSize * 1.1) {
              wave = Math.max(wave, (1 - dist / (squareSize * 1.1)) * rp.strength);
            }
          }

          const shrink = wave * (squareSize * 0.28);
          const drawSize = Math.max(4, squareSize - shrink);
          const drawX = squareX + shrink * 0.5;
          const drawY = squareY + shrink * 0.5;

          if (wave > 0.08) {
            ctx.fillStyle = hoverFillColor;
            ctx.globalAlpha = Math.min(0.18, wave * 0.14);
            ctx.fillRect(drawX, drawY, drawSize, drawSize);
            ctx.strokeStyle = hoverFillColor;
            ctx.globalAlpha = Math.min(0.65, 0.2 + wave * 0.45);
          } else {
            ctx.strokeStyle = borderColor;
            ctx.globalAlpha = 0.75;
          }
          ctx.lineWidth = 1 + wave * 0.5;
          ctx.strokeRect(drawX, drawY, drawSize, drawSize);
          ctx.globalAlpha = 1;
        }
      }

      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.sqrt(canvas.width ** 2 + canvas.height ** 2) / 2
      );
      gradient.addColorStop(0, "rgba(12, 12, 12, 0)");
      gradient.addColorStop(1, "rgba(12, 12, 12, 0.85)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const updateAnimation = () => {
      const effectiveSpeed = Math.max(speed, 0.1);
      if (direction === "right") gridOffset.current.x = (gridOffset.current.x - effectiveSpeed + squareSize) % squareSize;
      else if (direction === "left") gridOffset.current.x = (gridOffset.current.x + effectiveSpeed + squareSize) % squareSize;
      else if (direction === "up") gridOffset.current.y = (gridOffset.current.y + effectiveSpeed + squareSize) % squareSize;
      else if (direction === "down") gridOffset.current.y = (gridOffset.current.y - effectiveSpeed + squareSize) % squareSize;
      else if (direction === "diagonal") {
        gridOffset.current.x = (gridOffset.current.x - effectiveSpeed + squareSize) % squareSize;
        gridOffset.current.y = (gridOffset.current.y - effectiveSpeed + squareSize) % squareSize;
      }
      drawGrid();
      requestRef.current = requestAnimationFrame(updateAnimation);
    };

    let lastRipple = 0;
    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;
      if (mouseX < 0 || mouseY < 0 || mouseX > rect.width || mouseY > rect.height) {
        hoveredSquare.current = null;
        return;
      }
      hoveredSquare.current = { x: mouseX, y: mouseY };
      const now = performance.now();
      if (now - lastRipple > 90) {
        lastRipple = now;
        ripples.push({ x: mouseX, y: mouseY, born: now, strength: 0.65 });
      }
    };

    const handleMouseLeave = () => {
      hoveredSquare.current = null;
    };

    const handlePointerDown = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      if (px >= 0 && py >= 0 && px <= rect.width && py <= rect.height) {
        ripples.push({ x: px, y: py, born: performance.now(), strength: 1.65 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    requestRef.current = requestAnimationFrame(updateAnimation);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [direction, speed, borderColor, hoverFillColor, squareSize]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        zIndex: 0,
      }}
    />
  );
}
