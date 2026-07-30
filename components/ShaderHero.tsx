"use client";

import { useRef, useEffect, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ── Vertex shader: passes position & uv to fragment shader ──
const VERT_SRC = `
  attribute vec2 a_position;
  varying vec2 v_uv;

  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// ── Fragment shader source will be injected from public/shaders/aurora.frag ──
// We keep it as a static string here as a fallback if the file fetch fails.
const FRAG_FALLBACK = `
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float auroraLayer(vec2 uv, float t, float freq, float speed, float amp, float offset) {
  float wave = sin(uv.x * freq + t * speed + offset);
  float detail = noise(uv * 3.0 + t * 0.1);
  return amp * wave * (0.6 + 0.4 * detail) * smoothstep(0.0, 0.5, uv.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  uv.y = 1.0 - uv.y;
  uv += (u_mouse - 0.5) * 0.2;
  float t = u_time;

  float aurora = 0.0;
  aurora += auroraLayer(uv, t, 2.5, 0.4, 0.5, 0.0);
  aurora += auroraLayer(uv * 1.3 + 0.5, t * 1.3, 3.5, 0.6, 0.35, 1.5);
  aurora += auroraLayer(uv * 2.0 + 1.0, t * 1.8, 5.0, 0.9, 0.2, 3.0);
  aurora += auroraLayer(uv * 0.8, t * 0.3, 1.5, 0.2, 0.3, 5.0);

  vec3 color;
  color.r = 0.05 + 0.3 * aurora;
  color.g = 0.02 + 0.5 * aurora + 0.15 * aurora * aurora;
  color.b = 0.15 + 0.5 * aurora + 0.3 * aurora * aurora;

  float glow = aurora * aurora;
  color += vec3(0.1, 0.05, 0.2) * glow;

  vec2 starUv = uv * 80.0;
  float star = hash(floor(starUv));
  star = step(0.997, star) * (0.5 + 0.5 * sin(t * 2.0 + star * 100.0));
  color += vec3(1.0, 1.0, 0.95) * star * 0.6;

  float vignette = 1.0 - 0.5 * length(uv - 0.5);
  color *= vignette;

  gl_FragColor = vec4(color, 1.0);
}
`;

interface ShaderHeroProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
}

export default function ShaderHero({
  title = "OKELLO ELLY",
  subtitle = "Frontend AI Engineer",
  ctaLabel = "Explore Work",
}: ShaderHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const rafRef = useRef<number>(0);
  const contextRef = useRef<WebGLRenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);
  const startTimeRef = useRef<number>(performance.now());
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const isVisibleRef = useRef(true);

  // ── Build and compile the WebGL program ──
  const buildProgram = useCallback((gl: WebGLRenderingContext) => {
    const vs = gl.createShader(gl.VERTEX_SHADER);
    if (!vs) return null;
    gl.shaderSource(vs, VERT_SRC);
    gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) return null;

    const fragSource = FRAG_FALLBACK;
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    if (!fs) return null;
    gl.shaderSource(fs, fragSource);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) return null;

    const prog = gl.createProgram();
    if (!prog) return null;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    return prog;
  }, []);

  // ── Resize canvas to fill container ──
  const resize = useCallback((gl: WebGLRenderingContext) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.floor(rect.width * dpr);
    const height = Math.floor(rect.height * dpr);

    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  }, []);

  // ── Animation loop ──
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    const gl = contextRef.current;
    const program = programRef.current;

    if (!canvas || !gl || !program) return;

    // Pause when tab is hidden
    if (!isVisibleRef.current) {
      rafRef.current = requestAnimationFrame(animate);
      return;
    }

    const elapsed = (performance.now() - startTimeRef.current) / 1000;

    gl.useProgram(program);

    // Set uniforms
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");

    if (timeLoc) gl.uniform1f(timeLoc, elapsed);
    if (resLoc) gl.uniform2f(resLoc, canvas.width, canvas.height);
    if (mouseLoc) gl.uniform2f(mouseLoc, mouseRef.current.x, mouseRef.current.y);

    // Draw a full-screen triangle strip (2 triangles = 1 rectangle)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  // ── Initialise WebGL on mount ──
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    contextRef.current = gl;
    const program = buildProgram(gl);
    if (!program) return;

    programRef.current = program;

    // Set up a full-screen quad using a triangle strip
    const positions = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    resize(gl);
    animate();

    // ── Resize observer ──
    const observer = new ResizeObserver(() => resize(gl));
    observer.observe(canvas.parentElement || canvas);

    // ── Mouse tracking ──
    function handleMouseMove(e: MouseEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: 1.0 - (e.clientY - rect.top) / rect.height,
      };
    }
    window.addEventListener("mousemove", handleMouseMove);

    // ── Visibility: pause when tab is hidden ──
    function handleVisibility() {
      isVisibleRef.current = document.visibilityState === "visible";
    }
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [buildProgram, resize, animate]);

  // ── Reduced motion: show static gradient fallback ──
  if (reducedMotion) {
    return (
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a2e 0%, #1a1a3e 40%, #2a1a4e 70%, #0a0a1e 100%)",
          color: "#fff",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 4rem)", fontWeight: 700 }}>{title}</h1>
        <p style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)", marginTop: "1rem", opacity: 0.8 }}>{subtitle}</p>
        <button
          style={{
            marginTop: "2rem",
            padding: "0.75rem 2rem",
            border: "2px solid #fff",
            borderRadius: 9999,
            background: "transparent",
            color: "#fff",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          {ctaLabel}
        </button>
      </section>
    );
  }

  return (
    <section style={{ position: "relative", minHeight: "100vh" }}>
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          position: "absolute",
          inset: 0,
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          color: "#fff",
          textAlign: "center",
          padding: "2rem",
          textShadow: "0 2px 10px rgba(0,0,0,0.6)",
        }}
      >
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 4rem)", fontWeight: 700 }}>{title}</h1>
        <p style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)", marginTop: "1rem", opacity: 0.9 }}>{subtitle}</p>
        <button
          style={{
            marginTop: "2rem",
            padding: "0.75rem 2rem",
            border: "2px solid rgba(255,255,255,0.7)",
            borderRadius: 9999,
            background: "rgba(255,255,255,0.1)",
            color: "#fff",
            fontSize: "1rem",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
          }}
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}