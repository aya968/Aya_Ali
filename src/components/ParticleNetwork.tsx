"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; radius: number; phase: number; speed: number; alpha: number };

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let lastTime = 0;

    const draw = (time = 0) => {
      const elapsed = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        if (!reduceMotion) star.phase += elapsed * star.speed;
        const alpha = star.alpha * (reduceMotion ? 0.78 : 0.52 + Math.sin(star.phase) * 0.22);
        context.save();
        context.translate(star.x, star.y);
        context.globalAlpha = alpha;
        context.fillStyle = "#BDECF0";
        context.shadowColor = "rgba(88, 210, 225, 0.48)";
        context.shadowBlur = star.radius * 5;
        context.beginPath();
        context.arc(0, 0, star.radius, 0, Math.PI * 2);
        context.fill();
        if (star.radius > 1.35) {
          context.strokeStyle = "rgba(189, 236, 240, 0.55)";
          context.lineWidth = 0.55;
          context.beginPath();
          context.moveTo(-star.radius * 2.1, 0);
          context.lineTo(star.radius * 2.1, 0);
          context.moveTo(0, -star.radius * 2.1);
          context.lineTo(0, star.radius * 2.1);
          context.stroke();
        }
        context.restore();
      }
      if (!reduceMotion && visible && !document.hidden) frame = window.requestAnimationFrame(draw);
      else frame = 0;
    };
    const start = () => {
      if (visible && !document.hidden && !reduceMotion && !frame) {
        lastTime = 0;
        frame = window.requestAnimationFrame(draw);
      }
    };
    const resize = () => {
      const bounds = hero.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: width < 760 ? 35 : 80 }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        radius: 0.55 + Math.random() * 1.2, phase: Math.random() * Math.PI * 2,
        speed: 1.2 + Math.random() * 1.4, alpha: 0.28 + Math.random() * 0.48,
      }));
      if (reduceMotion) draw(); else start();
    };
    const onVisibility = () => {
      if (document.hidden) { window.cancelAnimationFrame(frame); frame = 0; }
      else start();
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) { window.cancelAnimationFrame(frame); frame = 0; } else start();
    }, { threshold: 0.01 });
    const resizeObserver = new ResizeObserver(resize);
    intersection.observe(hero);
    resizeObserver.observe(hero);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    return () => {
      intersection.disconnect(); resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.cancelAnimationFrame(frame);
    };
  }, []);
  return <canvas aria-hidden="true" className="particle-network" ref={canvasRef} />;
}
