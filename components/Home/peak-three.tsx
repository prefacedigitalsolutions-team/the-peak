"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

type Vec = [number, number, number];
const CYAN = 0x00e5ff;
const RED = 0xff2a3d;

export default function PeakScene({ progress }: { progress: MutableRefObject<number> }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      el.textContent = "3D load nahi hua: browser mein hardware acceleration / WebGL on karein.";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    camera.position.set(0, 1.4, 10);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x0a1a20, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 5);
    const rim = new THREE.PointLight(CYAN, 40);
    rim.position.set(-3, 1, 2);
    scene.add(key, rim);

    const grid = new THREE.GridHelper(14, 28, CYAN, 0x17333a);
    grid.position.y = -2.1;
    scene.add(grid);

    /* materials */
    const metal = new THREE.MeshStandardMaterial({ color: 0x2b333b, metalness: 0.55, roughness: 0.35 });
    const white = new THREE.MeshStandardMaterial({ color: 0xe9f1f3, metalness: 0.2, roughness: 0.4 });
    const glass = new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
    const glow = new THREE.MeshBasicMaterial({ color: CYAN });
    const laser = new THREE.MeshBasicMaterial({ color: RED });
    const beam = new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
    const edge = new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.75 });

    /* shapes */
    const box = (x: number, y: number, z: number) => new THREE.BoxGeometry(x, y, z);
    const cyl = (top: number, bottom: number, h: number, open = false) => new THREE.CylinderGeometry(top, bottom, h, 32, 1, open);
    const ball = (r: number) => new THREE.SphereGeometry(r, 24, 24);
    const ring = (r: number, t = 0.03) => new THREE.TorusGeometry(r, t, 8, 48);

    const models = [0, 1, 2, 3].map(() => {
      const group = new THREE.Group();
      scene.add(group);
      return group;
    });

    /* adds one part; parts fly in from outside and assemble */
    const add = (model: number, geo: THREE.BufferGeometry, mat: THREE.Material, pos: Vec, rot: Vec = [0, 0, 0]) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.rotation.set(...rot);
      if (mat === metal || mat === white) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edge));
      const n = models[model].children.length;
      mesh.userData = {
        home: mesh.position.clone(),
        away: new THREE.Vector3(Math.sin(n * 2.4) * 2.5, Math.cos(n * 1.7) * 2, Math.sin(n * 3.1) * 2),
      };
      models[model].add(mesh);
      return mesh;
    };

    /* 1. Multiphoton microscope */
    add(0, box(2.6, 0.32, 1.7), metal, [0, -1.85, 0]);
    add(0, box(0.45, 2.9, 0.6), white, [-0.85, -0.3, 0]);
    add(0, box(1.75, 0.5, 0.7), white, [-0.2, 1.35, 0]);
    add(0, cyl(0.2, 0.2, 0.75), metal, [-0.65, 1.9, 0], [0, 0, 0.5]);
    add(0, cyl(0.26, 0.26, 0.14), white, [-0.85, 2.27, 0], [0, 0, 0.5]);
    add(0, cyl(0.34, 0.34, 0.2), metal, [0.35, 1.0, 0]);
    add(0, cyl(0.18, 0.09, 0.6), white, [0.35, 0.62, 0]);
    add(0, box(1.7, 0.14, 1.3), metal, [0.3, -0.35, 0]);
    add(0, box(0.6, 0.05, 0.4), glow, [0.35, -0.25, 0]);
    add(0, cyl(0.3, 0.4, 0.45), metal, [0.35, -0.85, 0]);
    add(0, ring(0.24, 0.09), white, [-0.85, -1.05, 0.38]);
    add(0, cyl(0.035, 0.035, 0.55), laser, [0.35, 0.05, 0]);

    /* 2. Nano flow cytometer */
    add(1, cyl(0.5, 0.5, 3, true), glass, [0, 0, 0]);
    [-1.5, -0.75, 0.75, 1.5].forEach((y) => add(1, ring(0.52), white, [0, y, 0], [Math.PI / 2, 0, 0]));
    add(1, cyl(0.85, 0.5, 0.5), metal, [0, 1.8, 0]);
    add(1, cyl(0.5, 0.25, 0.5), metal, [0, -1.8, 0]);
    add(1, box(0.7, 0.55, 0.7), metal, [-2, 0, 0]);
    add(1, box(0.55, 0.9, 0.7), white, [2, 0, 0]);
    add(1, cyl(0.03, 0.03, 3.4), laser, [0, 0, 0], [0, 0, Math.PI / 2]);
    add(1, ring(0.2), glow, [1.65, 0, 0], [0, Math.PI / 2, 0]);
    const particles = Array.from({ length: 34 }, (_, i) =>
      add(1, ball(0.04 + (i % 4) * 0.018), i % 6 === 0 ? white : glow, [Math.sin(i * 5) * 0.28, 0, Math.cos(i * 7) * 0.28])
    );

    /* 3. Optical tweezers */
    add(2, cyl(0.55, 0.95, 0.9), metal, [0, -1.5, 0]);
    add(2, cyl(0.42, 0.55, 0.3), white, [0, -0.9, 0]);
    add(2, ring(0.97, 0.05), glow, [0, -1.92, 0], [Math.PI / 2, 0, 0]);
    add(2, cyl(0.02, 0.45, 1.1, true), beam, [0, -0.2, 0]);
    add(2, cyl(0.75, 0.02, 1.2, true), beam, [0, 0.95, 0]);
    add(2, box(2.6, 0.06, 1.6), glass, [0, 0.35, 0]);
    const bead = add(2, ball(0.2), white, [0, 0.38, 0]);
    const cell = add(2, new THREE.IcosahedronGeometry(0.85, 1), new THREE.MeshBasicMaterial({ color: CYAN, wireframe: true }), [0, 0.38, 0]);
    add(2, cyl(0.05, 0.05, 0.5), laser, [0, -2.0, 0]);

    /* 4. 3D bioprinter */
    add(3, box(3, 0.3, 2.2), metal, [0, -1.85, 0]);
    [[-1.3, -0.9], [1.3, -0.9], [-1.3, 0.9], [1.3, 0.9]].forEach(([x, z]) => add(3, box(0.14, 3.1, 0.14), white, [x, -0.15, z]));
    [-0.9, 0.9].forEach((z) => add(3, box(2.75, 0.14, 0.14), metal, [0, 1.4, z]));
    add(3, cyl(0.95, 0.95, 0.12), glass, [0, -1.6, 0]);
    add(3, ring(0.95), white, [0, -1.55, 0], [Math.PI / 2, 0, 0]);
    const rail = add(3, box(0.16, 0.16, 1.9), metal, [0, 1.4, 0]);
    const carriage = add(3, box(0.55, 0.6, 0.45), white, [0, 1.05, 0]);
    const syringe = add(3, cyl(0.17, 0.17, 0.7), glass, [0, 0.45, 0]);
    const nozzle = add(3, cyl(0.12, 0.015, 0.35), laser, [0, -0.05, 0]);
    const layers = Array.from({ length: 24 }, (_, i) => {
      const level = Math.floor(i / 4);
      const offset = ((i % 4) - 1.5) * 0.3;
      const turn = level % 2 === 0;
      return add(3, box(turn ? 1.1 : 0.08, 0.08, turn ? 0.08 : 1.1), glow, [turn ? 0 : offset, -1.45 + level * 0.11, turn ? offset : 0]);
    });

    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.zoom = Math.min(camera.aspect / 0.95, 1);
      camera.updateProjectionMatrix();
    });
    resize.observe(el);

    let stage = 0;
    let time = 0;
    let last = performance.now();
    let frame = 0;

    const render = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      stage += (progress.current - stage) * Math.min(dt * 6, 1);

      /* moving parts */
      particles.forEach((p, i) => (p.userData.home.y = 1.45 - ((time * 0.7 + i * 0.087) % 2.9)));
      bead.userData.home.x = Math.sin(time * 5) * 0.05;
      cell.rotation.set(time * 0.3, time * 0.4, 0);
      const x = Math.sin(time * 2.4) * 0.5;
      [rail, carriage, syringe, nozzle].forEach((part) => (part.userData.home.x = x));
      const printed = Math.floor((time * 5) % (layers.length + 8));

      models.forEach((group, i) => {
        const raw = Math.max(0, 1 - Math.abs(stage - i) * 1.5);
        const w = raw * raw * (3 - 2 * raw);
        group.visible = w > 0.01;
        if (!group.visible) return;
        group.rotation.y = Math.sin(time * 0.5) * 0.45 + (stage - i) * 2 + mouse.x * 0.8;
        group.rotation.x = mouse.y * 0.2;
        group.children.forEach((part) => {
          const { home, away } = part.userData;
          part.position.copy(home).addScaledVector(away, 1 - w);
          part.scale.setScalar(w);
        });
      });
      layers.forEach((l, i) => (l.visible = i < printed));

      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (m.material as THREE.Material | undefined)?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={mount} className="bx-canvas" />;
}