"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function CatalogueScene() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 30);
    camera.position.z = 7;

    const group = new THREE.Group();
    scene.add(group);

    const solid = (radius: number, color: number, opacity: number) => {
      const base = new THREE.IcosahedronGeometry(radius, 1);
      const mesh = new THREE.LineSegments(new THREE.EdgesGeometry(base), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
      base.dispose();
      group.add(mesh);
      return mesh;
    };
    const outer = solid(2.1, 0x00e5ff, 0.7);
    const inner = solid(1, 0xff2a3d, 0.9);

    const points = Array.from({ length: 500 }, (_, i) => {
      const a = i * 2.39996;
      const r = 2.6 + (i % 17) * 0.05;
      return new THREE.Vector3(Math.cos(a) * r, Math.sin(i * 7) * 0.15, Math.sin(a) * r);
    });
    const ring = new THREE.Points(new THREE.BufferGeometry().setFromPoints(points), new THREE.PointsMaterial({ color: 0xffffff, size: 0.025 }));
    ring.rotation.x = 0.45;
    group.add(ring);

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
      const t = now / 1000;
      outer.rotation.set(t * 0.15, t * 0.22, 0);
      inner.rotation.set(-t * 0.4, -t * 0.3, 0);
      ring.rotation.y = t * 0.12;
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
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (m.material as THREE.Material | undefined)?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className="catalogue-scene" aria-hidden="true" />;
}