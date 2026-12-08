"use client";

import * as React from "react";

/**
 * Restrained Near-Black Emerald Atmospheric Backdrop
 * Keeps ~80% of the canvas dark (#020A06 / #061510) with subtle localized
 * forest/emerald illumination sitting behind glass surfaces.
 */
export function AuroraBackground({
  fixed = false,
  className = "",
}: {
  fixed?: boolean;
  className?: string;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = React.useState(false);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vertSrc = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    // Restrained Deep Emerald (#0B2119 -> #10B981) localized ribbon shader
    const fragSrc = `
      precision mediump float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec2 m = u_mouse / u_resolution.xy;

        float t = u_time * 0.14;
        float w1 = sin(uv.x * 2.4 + t + m.x * 0.5) * cos(uv.y * 2.0 - t * 0.7);
        float w2 = cos(uv.x * 1.9 - t * 0.55 + uv.y * 2.2 + m.y * 0.45);
        float ribbon = smoothstep(-0.6, 1.15, (w1 + w2) * 0.5);

        vec3 forest = vec3(0.043, 0.129, 0.098);
        vec3 emerald = vec3(0.063, 0.725, 0.506);
        vec3 mint = vec3(0.204, 0.827, 0.600);

        vec3 col = mix(forest, emerald, clamp(uv.x * 0.55 + w1 * 0.2, 0.0, 1.0));
        col = mix(col, mint, clamp((1.0 - uv.y) * 0.25 + w2 * 0.15, 0.0, 1.0));

        float radial = 1.0 - smoothstep(0.0, 0.78, distance(uv, vec2(0.5, 0.36)));
        gl_FragColor = vec4(col, ribbon * radial * 0.14);
      }
    `;

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, "position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let width = 1;
    let height = 1;
    let mouseX = 400;
    let mouseY = 300;
    let visible = true;
    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    resize();
    setWebglReady(true);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      mouseX = (e.clientX - rect.left) * dpr;
      mouseY = (rect.height - (e.clientY - rect.top)) * dpr;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const tick = (now: number) => {
      if (visible) {
        gl.uniform1f(uTime, (now - start) / 1000);
        gl.uniform2f(uRes, width, height);
        gl.uniform2f(uMouse, mouseX, mouseY);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${
        fixed ? "fixed inset-0 z-0" : "absolute inset-0 z-0"
      } overflow-hidden ${className}`}
    >
      {/* Restrained localized forest-green glow orbs behind center content */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[620px] rounded-full bg-[#10B981]/10 blur-[140px] animate-pulse"
        style={{ animationDuration: "16s" }}
      />
      <div
        className="absolute top-[28%] left-[14%] h-[320px] w-[380px] rounded-full bg-[#0B2119]/80 blur-[120px]"
      />
      <div
        className="absolute bottom-[-8%] right-[12%] h-[340px] w-[420px] rounded-full bg-[#34D399]/7 blur-[140px] animate-pulse"
        style={{ animationDuration: "18s" }}
      />

      {/* Minimal masked architectural grid */}
      <div
        className="absolute inset-0 bg-spatial-grid opacity-65"
        style={{
          maskImage:
            "radial-gradient(ellipse 78% 60% at 50% 28%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 60% at 50% 28%, #000 35%, transparent 100%)",
        }}
      />

      {/* Quiet WebGL emerald aurora ribbon */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Extremely fine tactile grain */}
      <div className="absolute inset-0 bg-noise-overlay opacity-[0.022]" />
    </div>
  );
}
