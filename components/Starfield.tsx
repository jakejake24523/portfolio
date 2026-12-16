"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; depth: number; phase: number; speed: number };

/** Canvas starfield with twinkle and mouse/scroll parallax. Draws once (static) for reduced motion. */
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((width * height) / 5000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.2,
        depth: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.005,
      }));
    }

    function draw() {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const scroll = window.scrollY;
      ctx!.clearRect(0, 0, width, height);
      for (const s of stars) {
        if (!reduceMotion) s.phase += s.speed;
        const twinkle = 0.55 + Math.sin(s.phase) * 0.45;
        // wrap so parallax never leaves gaps
        const x = (((s.x + mouse.x * s.depth * 20) % width) + width) % width;
        const y = (((s.y - scroll * s.depth * 0.15 + mouse.y * s.depth * 20) % height) + height) % height;
        ctx!.beginPath();
        ctx!.arc(x, y, s.r * (0.6 + s.depth * 0.6), 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(220, 225, 255, ${twinkle * (0.35 + s.depth * 0.65)})`;
        ctx!.fill();
      }
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    }

    function onMove(e: PointerEvent) {
      mouse.tx = (e.clientX / width - 0.5) * -1;
      mouse.ty = (e.clientY / height - 0.5) * -1;
    }

    resize();
    draw();
    const onResize = () => {
      resize();
      if (reduceMotion) draw();
    };
    window.addEventListener("resize", onResize);
    if (!reduceMotion) window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
