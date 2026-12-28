"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AHelix() {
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
    camera.position.z = 12;

    const helix = new THREE.Group();
    helix.rotation.z = -0.12;
    scene.add(helix);

    const ball = new THREE.SphereGeometry(0.11, 14, 14);
    const cyan = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    const white = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const red = new THREE.MeshBasicMaterial({ color: 0xff2a3d });
    const links: number[] = [];

    for (let i = 0; i < 90; i++) {
      const x = (i - 44.5) * 0.3;
      const a = i * 0.28;
      const y = Math.cos(a) * 1.7;
      const z = Math.sin(a) * 1.7;
      const top = new THREE.Mesh(ball, i % 11 === 0 ? red : cyan);
      top.position.set(x, y, z);
      const bottom = new THREE.Mesh(ball, white);
      bottom.position.set(x, -y, -z);
      helix.add(top, bottom);
      if (i % 3 === 0) links.push(x, y, z, x, -y, -z);
    }
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute("position", new THREE.Float32BufferAttribute(links, 3));
    const linkMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.35 });
    helix.add(new THREE.LineSegments(linkGeo, linkMat));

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
      helix.rotation.x = now / 2200 + window.scrollY * 0.004;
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
      [ball, linkGeo].forEach((g) => g.dispose());
      [cyan, white, red, linkMat].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className="aboutbanner-helix" aria-hidden="true" />;
}