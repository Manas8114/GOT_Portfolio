"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only WebGL particle drift field for the hero. The loop starts
 * only on laptop-class pointers: fine pointer + hover, >=1024px viewport,
 * no reduced-motion preference, working WebGL2. Phones/tablets never run
 * it (canvas stays display:none below lg). Pauses off-screen or hidden.
 */
const FS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec3 uColor; out vec4 outColor;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 grid = uv * vec2(90.0, 54.0);
  vec2 id = floor(grid); vec2 f = fract(grid);
  float h = hash(id);
  vec2 centre = vec2(0.5) + 0.32 * vec2(sin(uTime*0.35 + h*39.0), cos(uTime*0.27 + h*17.0));
  float d = length(f - centre);
  float glow = smoothstep(0.16, 0.0, d) * (0.35 + 0.65 * h);
  float line = smoothstep(0.035, 0.0, min(f.x, f.y)) * 0.05;
  vec3 col = uColor * (glow * 0.75 + line);
  outColor = vec4(col, clamp(glow * 0.8 + line, 0.0, 1.0));
}`;
const VS = "#version 300 es\nvoid main(){ vec2 p = vec2((gl_VertexID==1)?3.0:-1.0, (gl_VertexID==2)?3.0:-1.0); gl_Position = vec4(p,0.,1.); }";

export function HeroWebGLField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const wide = window.matchMedia("(min-width: 1024px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || !wide.matches || calm.matches) return;

    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const cssVar = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
    const rgb = (cssVar.match(/\d+(\.\d+)?/g) || []).map(Number);
    const r = (rgb[0] ?? 214) / 255, g = (rgb[1] ?? 168) / 255, b = (rgb[2] ?? 75) / 255;

    const compile = (type: number, src: string) => { const sh = gl.createShader(type)!; gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    gl.uniform3f(gl.getUniformLocation(prog, "uColor"), r, g, b);
    canvas.dataset.webglActive = "true";

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let raf = 0, running = false, visible = true;
    const resize = () => { const rect = canvas.getBoundingClientRect(); canvas.width = Math.max(1, Math.round(rect.width * dpr)); canvas.height = Math.max(1, Math.round(rect.height * dpr)); gl.viewport(0, 0, canvas.width, canvas.height); };
    const frame = (t: number) => { if (running) { gl.uniform2f(uRes, canvas.width, canvas.height); gl.uniform1f(uTime, t / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); } raf = requestAnimationFrame(frame); };
    const sync = () => { const should = visible && !document.hidden; if (should && !running) resize(); running = should; };
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; sync(); }, { threshold: 0.02 });
    io.observe(canvas);
    const onResize = () => resize();
    const onVis = () => sync();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    resize(); sync(); raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", onResize); document.removeEventListener("visibilitychange", onVis); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" tabIndex={-1} data-webgl-field="desktop-only" className="pointer-events-none absolute inset-0 -z-[4] hidden h-full w-full opacity-70 lg:block" />;
}
