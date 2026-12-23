"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
};

const COLORS = [
  "rgba(108, 140, 255, 0.82)",
  "rgba(167, 139, 250, 0.78)",
  "rgba(85, 214, 232, 0.8)",
];
const MAX_PARTICLES = 96;
const MAX_DEVICE_PIXEL_RATIO = 1.5;
const LINK_DISTANCE = 118;

/** Decorative neural-particle field. All meaningful hero content is HTML. */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasElement = canvasRef.current;
    if (!canvasElement) return;
    const renderingContext = canvasElement.getContext("2d");
    if (!renderingContext) return;
    const canvas: HTMLCanvasElement = canvasElement;
    const context: CanvasRenderingContext2D = renderingContext;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let running = false;
    let visible = true;
    let staticMode = true;

    function isConstrained(nextWidth: number) {
      const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
      return (
        nextWidth < 640 ||
        (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
        (typeof deviceMemory === "number" && deviceMemory <= 4)
      );
    }

    function seedParticles() {
      const areaCount = Math.floor((width * height) / 16000);
      const cap = staticMode ? 56 : MAX_PARTICLES;
      const count = Math.min(cap, Math.max(34, areaCount));
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: 0.8 + Math.random() * 1.5,
        color: COLORS[index % COLORS.length],
      }));
    }

    function draw() {
      context.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance >= LINK_DISTANCE) continue;
          const alpha = 0.15 * (1 - distance / LINK_DISTANCE);
          context.strokeStyle = `rgba(108, 140, 255, ${alpha.toFixed(3)})`;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }

      for (const particle of particles) {
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
    }

    function step() {
      if (staticMode || !visible || document.hidden) {
        running = false;
        return;
      }
      const margin = 24;
      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < -margin) particle.x = width + margin;
        if (particle.x > width + margin) particle.x = -margin;
        if (particle.y < -margin) particle.y = height + margin;
        if (particle.y > height + margin) particle.y = -margin;
      }
      draw();
      frame = window.requestAnimationFrame(step);
    }

    function stop() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      running = false;
    }

    function start() {
      if (running || staticMode || !visible || document.hidden) return;
      running = true;
      frame = window.requestAnimationFrame(step);
    }

    function syncAnimation() {
      if (staticMode) {
        stop();
        draw();
      } else if (visible && !document.hidden) {
        start();
      } else {
        stop();
      }
    }

    function resize(force = false) {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      const nextStaticMode = reducedMotion.matches || isConstrained(nextWidth);
      if (!force && nextWidth === width && nextHeight === height && nextStaticMode === staticMode) return;

      const previousWidth = width;
      const previousHeight = height;
      width = nextWidth;
      height = nextHeight;
      staticMode = nextStaticMode;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, staticMode ? 1 : MAX_DEVICE_PIXEL_RATIO);
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (particles.length && previousWidth && previousHeight) {
        const scaleX = width / previousWidth;
        const scaleY = height / previousHeight;
        particles = particles.map((particle) => ({
          ...particle,
          x: particle.x * scaleX,
          y: particle.y * scaleY,
        }));
      } else {
        seedParticles();
      }
      draw();
      syncAnimation();
    }

    const handleVisibility = () => syncAnimation();
    const handleResize = () => resize();
    const handleMotionChange = () => resize(true);
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        syncAnimation();
      },
      { threshold: 0.01 },
    );
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(handleResize);

    resize(true);
    intersectionObserver.observe(canvas);
    resizeObserver?.observe(canvas);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", handleResize);
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      tabIndex={-1}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
