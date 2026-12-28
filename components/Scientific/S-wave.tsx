"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function SWave({ mode }: { mode: number }) {
  const mount = useRef<HTMLDivElement>(null);
  const target = useRef(mode);

  useEffect(() => {
    target.current = mode;
  }, [mode]);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    } catch {
      return;
    }
    const ratio = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(ratio);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 60);
    camera.position.set(0, 3.2, 9);
    camera.lookAt(0, 0, 0);

    const positions: number[] = [];
    for (let x = 0; x < 150; x++) {
      for (let z = 0; z < 80; z++) positions.push((x / 149 - 0.5) * 26, 0, (z / 79 - 0.5) * 14);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uMode: { value: 0 }, uRatio: { value: ratio } },
      vertexShader: `
        uniform float uTime;
        uniform float uMode;
        uniform float uRatio;
        varying float vHeight;
        void main() {
          vec3 p = position;
          float freq = 0.55 + uMode * 0.18;
          float wave = sin(p.x * freq + uTime) * cos(p.z * freq * 1.4 + uTime * 0.7);
          float ripple = sin(length(p.xz - vec2(4.0, 0.0)) * (1.5 + uMode * 0.35) - uTime * 2.0);
          p.y = wave * 0.55 + ripple * 0.25 - 1.6;
          vHeight = wave + ripple * 0.5;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = 2.4 * uRatio * (9.0 / -mv.z);
        }
      `,
      fragmentShader: `
        varying float vHeight;
        void main() {
          if (length(gl_PointCoord - 0.5) > 0.5) discard;
          vec3 color = mix(vec3(0.0, 0.45, 0.55), vec3(0.0, 0.9, 1.0), smoothstep(-0.5, 0.8, vHeight));
          color = mix(color, vec3(1.0, 0.16, 0.24), smoothstep(1.05, 1.4, vHeight));
          gl_FragColor = vec4(color, 0.75);
        }
      `,
    });
    scene.add(new THREE.Points(geo, mat));

    let mouse = 0;
    const onMove = (e: PointerEvent) => (mouse = e.clientX / window.innerWidth - 0.5);
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    resize.observe(el);

    let frame = 0;
    const render = (now: number) => {
      mat.uniforms.uTime.value = now / 1000;
      mat.uniforms.uMode.value += (target.current - mat.uniforms.uMode.value) * 0.04;
      camera.position.x += (mouse * 2 - camera.position.x) * 0.04;
      camera.lookAt(0, -0.5, 0);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(render);
    });
    observer.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className="scibanner-wave" aria-hidden="true" />;
}