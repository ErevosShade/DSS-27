"use client";

import Image from "next/image";
import { useRef } from "react";

const bayer = [0,8,2,10, 12,4,14,6, 3,11,1,9, 15,7,13,5];

export default function Portrait({ photo, alt }: { photo: string; alt: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  function dither(image: HTMLImageElement) {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    const { width, height } = ctx.canvas;
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    ctx.drawImage(image, (width - w) / 2, (height - h) * .2, w, h);
    const bitmap = ctx.getImageData(0, 0, width, height);
    const pixels = bitmap.data;
    for (let i = 0; i < pixels.length; i += 4) {
      const x = i / 4 % width;
      const y = Math.floor(i / 4 / width);
      const threshold = bayer[(y % 4) * 4 + x % 4] / 16 - .5;
      const light = .3 * pixels[i] + .59 * pixels[i+1] + .11 * pixels[i+2];
      const value = Math.round((light + threshold * 96) / 50) * 50;
      pixels[i] = value;
      pixels[i+1] = value;
      pixels[i+2] = value * .98;
    }
    ctx.putImageData(bitmap, 0, 0);
  }

  return (
    <span className="testi-photo">
      <Image src={photo} fill sizes="(max-width: 640px) 72vw, 350px" style={{ objectPosition: "center 20%" }} alt={alt} onLoad={(e) => dither(e.currentTarget)} />
      <canvas aria-hidden="true" ref={canvas} width={208} height={156} />
    </span>
  );
}
