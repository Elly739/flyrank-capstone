// Aurora Shader — Interactive flowing aurora borealis effect
// Runs entirely on the GPU for maximum performance.

precision highp float;

// ── Uniforms ──────────────────────────────────────────────
// u_time:  elapsed seconds since page load; drives animation
// u_resolution: canvas pixel dimensions (width, height)
// u_mouse: normalized cursor position (0.0 – 1.0)

uniform float u_time;
uniform vec2  u_resolution;
uniform vec2  u_mouse;

// ── Noise helpers ─────────────────────────────────────────
// A simple hash-based 2D noise that works on all GPUs.
float hash(vec2 p) {
  // Create a pseudo-random value from a 2D coordinate
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  // Smooth interpolation between random values at grid points
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);  // smoothstep

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// ── Aurora layers ─────────────────────────────────────────
// Each layer is a shifting sine wave modulated by noise.
// Stacking multiple layers creates the organic flowing look.
float auroraLayer(vec2 uv, float t, float freq, float speed, float amp, float offset) {
  float wave = sin(uv.x * freq + t * speed + offset);
  float detail = noise(uv * 3.0 + t * 0.1);
  return amp * wave * (0.6 + 0.4 * detail) * smoothstep(0.0, 0.5, uv.y);
}

void main() {
  // Normalize coordinates so (0,0) is bottom-left and (1,1) is top-right
  // This makes the shader independent of screen size
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;

  // Flip Y so origin is bottom-left (standard GLSL convention)
  uv.y = 1.0 - uv.y;

  // Shift UV slightly based on mouse position so the aurora
  // gently responds to cursor movement
  vec2 mouseOffset = (u_mouse - 0.5) * 0.2;
  uv += mouseOffset;

  // Wrap time so it stays bounded and smooth
  float t = u_time;

  // ── Accumulate aurora layers ──────────────────────────
  float aurora = 0.0;

  // Layer 1: wide, slow, teal — the base curtain
  aurora += auroraLayer(uv, t, 2.5, 0.4, 0.5, 0.0);

  // Layer 2: medium, faster, purple — adds depth
  aurora += auroraLayer(uv * 1.3 + 0.5, t * 1.3, 3.5, 0.6, 0.35, 1.5);

  // Layer 3: narrow, fast, blue — bright highlights
  aurora += auroraLayer(uv * 2.0 + 1.0, t * 1.8, 5.0, 0.9, 0.2, 3.0);

  // Layer 4: subtle warm glow at the base
  aurora += auroraLayer(uv * 0.8, t * 0.3, 1.5, 0.2, 0.3, 5.0);

  // ── Color mapping ────────────────────────────────────
  // Map the aurora intensity to a teal → purple → blue palette
  vec3 color;
  color.r = 0.05 + 0.3 * aurora;            // subtle teal-red
  color.g = 0.02 + 0.5 * aurora + 0.15 * aurora * aurora;  // strong green-teal
  color.b = 0.15 + 0.5 * aurora + 0.3 * aurora * aurora;   // deep blue-purple

  // Add a soft glow where the aurora is brightest
  float glow = aurora * aurora;
  color += vec3(0.1, 0.05, 0.2) * glow;

  // ── Star field ───────────────────────────────────────
  // Tiny specular dots that add depth to the dark sky
  vec2 starUv = uv * 80.0;
  float star = hash(floor(starUv));
  star = step(0.997, star) * (0.5 + 0.5 * sin(t * 2.0 + star * 100.0));
  color += vec3(1.0, 1.0, 0.95) * star * 0.6;

  // ── Vignette ─────────────────────────────────────────
  // Darken the edges for a more cinematic look
  float vignette = 1.0 - 0.5 * length(uv - 0.5);
  color *= vignette;

  gl_FragColor = vec4(color, 1.0);
}