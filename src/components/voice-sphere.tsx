"use client";

import { useEffect, useRef } from "react";

const vertex = `
uniform float uTime; uniform float uSize; uniform float uBurst;
attribute float aSeed;
varying float vLift;
void main() {
  vec3 n = normalize(position);
  float voice = sin(n.y * 9.0 - uTime * 2.4) * 0.5
    + sin(n.x * 7.0 + uTime * 1.7) * 0.3
    + sin((n.z + n.y) * 13.0 + uTime * 3.1) * 0.2;
  float speak = 0.55 + 0.45 * sin(uTime * 0.9);
  float lift = voice * (0.13 * speak + 0.22 * uBurst);
  vLift = lift;
  vec4 mv = modelViewMatrix * vec4(n * (1.0 + lift + aSeed * 0.03), 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (1.0 + aSeed) * (3.4 / -mv.z);
}`;

const fragment = `
varying float vLift;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  vec3 quiet = vec3(0.20, 0.36, 0.52);
  vec3 loud = vec3(1.0, 0.796, 0.18);
  float t = smoothstep(-0.04, 0.09, vLift);
  gl_FragColor = vec4(mix(quiet, loud, t), 0.35 + 0.65 * t);
}`;

/** A 3D sphere of points that ripples like speech. Loads after the page is idle. */
export function VoiceSphere({ className = "" }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = false;
    let cleanup = () => {};

    const start = async () => {
      const T = await import("three");
      if (stop) return;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try {
        renderer = new T.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
      } catch {
        return; // No WebGL: the orbit rings still show.
      }
      const phone = innerWidth < 640;
      const dpr = Math.min(devicePixelRatio, phone ? 1.5 : 2);
      renderer.setPixelRatio(dpr);
      renderer.domElement.style.cssText = "width:100%;height:100%;opacity:0;transition:opacity 1.2s";
      el.appendChild(renderer.domElement);

      const count = phone ? 2200 : 5200;
      const pos = new Float32Array(count * 3);
      const seed = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const a = i * 2.399963;
        pos.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3);
        seed[i] = (i * 0.61803) % 1;
      }
      const geometry = new T.BufferGeometry();
      geometry.setAttribute("position", new T.BufferAttribute(pos, 3));
      geometry.setAttribute("aSeed", new T.BufferAttribute(seed, 1));
      const uniforms = { uTime: { value: 0 }, uSize: { value: 2.1 * dpr }, uBurst: { value: 0 } };
      const material = new T.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, transparent: true, depthWrite: false });
      const points = new T.Points(geometry, material);
      const scene = new T.Scene();
      scene.add(points);
      const camera = new T.PerspectiveCamera(40, 1, 0.1, 10);
      camera.position.z = 3.7;

      const resize = () => renderer.setSize(el.clientWidth, el.clientHeight, false);
      resize();
      const sized = new ResizeObserver(resize);
      sized.observe(el);

      let tx = 0;
      let ty = 0;
      const onMove = (e: PointerEvent) => {
        tx = (e.clientX / innerWidth - 0.5) * 0.9;
        ty = (e.clientY / innerHeight - 0.5) * 0.6;
      };
      const onDown = () => { uniforms.uBurst.value = 1; };
      addEventListener("pointermove", onMove, { passive: true });
      addEventListener("pointerdown", onDown, { passive: true });

      let last = 0;
      let spin = 0;
      const frame = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        spin += dt * 0.16;
        uniforms.uTime.value += dt;
        uniforms.uBurst.value *= Math.exp(-dt * 2.2);
        points.rotation.y += (spin + tx + scrollY * 0.0016 - points.rotation.y) * 0.08;
        points.rotation.x += (ty + 0.2 - points.rotation.x) * 0.08;
        renderer.render(scene, camera);
      };
      // Draw only while the sphere is on screen.
      const seen = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? frame : null));
      seen.observe(el);
      requestAnimationFrame(() => { renderer.domElement.style.opacity = "1"; });

      cleanup = () => {
        seen.disconnect();
        sized.disconnect();
        removeEventListener("pointermove", onMove);
        removeEventListener("pointerdown", onDown);
        renderer.setAnimationLoop(null);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    const timer = setTimeout(start, 900);
    return () => {
      stop = true;
      clearTimeout(timer);
      cleanup();
    };
  }, []);

  return <div ref={box} className={className} aria-hidden />;
}
