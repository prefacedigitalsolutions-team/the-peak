"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ICrystal() {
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
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
    camera.position.z = 10;

    const crystal = new THREE.Group();
    scene.add(crystal);

    const atomGeo = new THREE.SphereGeometry(0.13, 20, 20);
    const atoms: { mesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>; base: THREE.Color }[] = [];
    const bonds: number[] = [];
    const size = 4;
    const gap = 1.1;
    const at = (n: number) => (n - (size - 1) / 2) * gap;

    for (let x = 0; x < size; x++) {
      for (let y = 0; y < size; y++) {
        for (let z = 0; z < size; z++) {
          const base = new THREE.Color((x + y + z) % 2 ? 0xffffff : 0x0097aa);
          const mesh = new THREE.Mesh(atomGeo, new THREE.MeshBasicMaterial({ color: base }));
          mesh.position.set(at(x), at(y), at(z));
          crystal.add(mesh);
          atoms.push({ mesh, base });
          if (x < size - 1) bonds.push(at(x), at(y), at(z), at(x + 1), at(y), at(z));
          if (y < size - 1) bonds.push(at(x), at(y), at(z), at(x), at(y + 1), at(z));
          if (z < size - 1) bonds.push(at(x), at(y), at(z), at(x), at(y), at(z + 1));
        }
      }
    }
    const bondGeo = new THREE.BufferGeometry();
    bondGeo.setAttribute("position", new THREE.Float32BufferAttribute(bonds, 3));
    const bondMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.22 });
    crystal.add(new THREE.LineSegments(bondGeo, bondMat));

    /* red scanning plane */
    const planeGeo = new THREE.PlaneGeometry(5, 5);
    const planeMat = new THREE.MeshBasicMaterial({ color: 0xff2a3d, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.rotation.x = Math.PI / 2;
    scene.add(plane);

    let drag = 0;
    let lastX: number | null = null;
    const down = (e: PointerEvent) => (lastX = e.clientX);
    const move = (e: PointerEvent) => {
      if (lastX === null) return;
      drag += (e.clientX - lastX) * 0.008;
      lastX = e.clientX;
    };
    const up = () => (lastX = null);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    const resize = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.zoom = Math.min(camera.aspect, 1);
      camera.updateProjectionMatrix();
    });
    resize.observe(el);

    const red = new THREE.Color(0xff2a3d);
    let frame = 0;
    const render = (now: number) => {
      const t = now / 1000;
      crystal.rotation.set(0.35, t * 0.2 + drag, 0);
      plane.position.y = Math.sin(t * 0.9) * 2.4;
      crystal.updateMatrixWorld();
      const world = new THREE.Vector3();
      atoms.forEach(({ mesh, base }) => {
        mesh.getWorldPosition(world);
        const near = Math.max(0, 1 - Math.abs(world.y - plane.position.y) * 2.2);
        mesh.material.color.copy(base).lerp(red, near);
        mesh.scale.setScalar(1 + near * 0.7);
      });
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
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      atoms.forEach(({ mesh }) => mesh.material.dispose());
      [atomGeo, bondGeo, planeGeo].forEach((g) => g.dispose());
      bondMat.dispose();
      planeMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className="ilabbanner-canvas" aria-hidden="true" />;
}