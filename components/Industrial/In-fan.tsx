"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function InFan({ boost }: { boost: boolean }) {
  const mount = useRef<HTMLDivElement>(null);
  const fast = useRef(boost);

  useEffect(() => {
    fast.current = boost;
  }, [boost]);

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
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.z = 9;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x0a1a20, 1.8));
    const key = new THREE.DirectionalLight(0xffffff, 2);
    key.position.set(3, 4, 6);
    scene.add(key);

    const unit = new THREE.Group();
    scene.add(unit);

    const metal = new THREE.MeshStandardMaterial({ color: 0x3a464f, metalness: 0.6, roughness: 0.35, side: THREE.DoubleSide });
    const cyan = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    const red = new THREE.MeshBasicMaterial({ color: 0xff2a3d });

    const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material) => {
      const mesh = new THREE.Mesh(geo, mat);
      parent.add(mesh);
      return mesh;
    };

    /* housing rings */
    add(unit, new THREE.TorusGeometry(2.35, 0.14, 16, 90), metal);
    add(unit, new THREE.TorusGeometry(2.62, 0.025, 8, 90), cyan);

    /* rotor */
    const rotor = new THREE.Group();
    unit.add(rotor);
    const hub = add(rotor, new THREE.CylinderGeometry(0.55, 0.55, 0.5, 40), metal);
    hub.rotation.x = Math.PI / 2;
    add(rotor, new THREE.SphereGeometry(0.2, 20, 20), red).position.z = 0.3;

    const shape = new THREE.Shape();
    shape.moveTo(0.45, -0.2);
    shape.quadraticCurveTo(1.6, -0.75, 2.1, -0.2);
    shape.quadraticCurveTo(2.2, 0.4, 1.7, 0.6);
    shape.quadraticCurveTo(1, 0.45, 0.45, 0.2);
    const blade = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false });
    for (let i = 0; i < 7; i++) {
      const arm = new THREE.Group();
      arm.rotation.z = (i / 7) * Math.PI * 2;
      add(arm, blade, metal).rotation.x = 0.35;
      rotor.add(arm);
    }

    /* air flow */
    const count = 420;
    const air = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996;
      const r = 0.3 + (i % 23) * 0.09;
      air.set([Math.cos(a) * r, Math.sin(a) * r, ((i * 0.37) % 6) - 3], i * 3);
    }
    const airGeo = new THREE.BufferGeometry();
    airGeo.setAttribute("position", new THREE.BufferAttribute(air, 3));
    const airMat = new THREE.PointsMaterial({ color: 0x00e5ff, size: 0.045, transparent: true, opacity: 0.7 });
    unit.add(new THREE.Points(airGeo, airMat));

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX / window.innerWidth - 0.5;
      mouseY = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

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

    let frame = 0;
    let speed = 1.5;
    let last = performance.now();
    const render = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      speed += ((fast.current ? 8 : 1.5) - speed) * 0.04;
      rotor.rotation.z -= speed * dt;
      for (let i = 0; i < count; i++) {
        let z = air[i * 3 + 2] + speed * dt * 0.7;
        if (z > 3) z -= 6;
        air[i * 3 + 2] = z;
      }
      airGeo.attributes.position.needsUpdate = true;
      unit.rotation.y += (-0.45 + mouseX * 0.8 - unit.rotation.y) * 0.05;
      unit.rotation.x += (mouseY * 0.4 - unit.rotation.x) * 0.05;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(render);
      }
    });
    observer.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
      [metal, cyan, red, airMat].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className="indbanner-canvas" aria-hidden="true" />;
}