"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const R = 2;
const HOME: [number, number] = [28.5, 77.4]; // Noida
const PLACES: [number, number][] = [
  [53.3, -6.3], // Ireland
  [25.2, 55.3], // Middle East
  [1.35, 103.8], // South-East Asia
  [48.2, 16.4], // Austria
  [41.4, 2.2], // Spain
  [41.9, 12.5], // Italy
  [31.2, 121.5], // China
];

function toPoint(lat: number, lon: number, radius = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export default function ContactGlobe() {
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
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 30);
    camera.position.z = 7;

    const tilt = new THREE.Group();
    tilt.rotation.x = 0.4;
    const globe = new THREE.Group();
    tilt.add(globe);
    scene.add(tilt);

    /* dark core hides the back side */
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.98, 48, 48), new THREE.MeshBasicMaterial({ color: 0x071216 })));

    /* dots */
    const dots: THREE.Vector3[] = [];
    for (let i = 0; i < 2200; i++) {
      const y = 1 - (i / 2199) * 2;
      const ring = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      dots.push(new THREE.Vector3(Math.cos(a) * ring, y, Math.sin(a) * ring).multiplyScalar(R));
    }
    globe.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(dots), new THREE.PointsMaterial({ color: 0x2f8f9c, size: 0.028 })));

    /* latitude and longitude lines */
    const lineMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.16 });
    const addLine = (points: THREE.Vector3[]) =>
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), lineMat));
    for (let lat = -60; lat <= 60; lat += 30) addLine(Array.from({ length: 91 }, (_, i) => toPoint(lat, i * 4 - 180)));
    for (let lon = 0; lon < 360; lon += 30) addLine(Array.from({ length: 46 }, (_, i) => toPoint(i * 4 - 90, lon)));

    /* pins, arcs and moving signals */
    const pin = (position: THREE.Vector3, color: number, size: number) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 16, 16), new THREE.MeshBasicMaterial({ color }));
      mesh.position.copy(position);
      globe.add(mesh);
      return mesh;
    };

    const home = toPoint(...HOME);
    pin(home, 0xff2a3d, 0.07);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xff2a3d, transparent: true, side: THREE.DoubleSide });
    const pulse = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.125, 32), pulseMat);
    pulse.position.copy(home).multiplyScalar(1.01);
    pulse.lookAt(home.clone().multiplyScalar(2));
    globe.add(pulse);

    const routes = PLACES.map(([lat, lon]) => {
      const end = toPoint(lat, lon);
      pin(end, 0xffffff, 0.04);
      const middle = home.clone().add(end).normalize().multiplyScalar(R + home.distanceTo(end) * 0.35);
      const curve = new THREE.QuadraticBezierCurve3(home, middle, end);
      globe.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(curve, 48, 0.008, 6, false),
          new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.65 })
        )
      );
      return { curve, signal: pin(home, 0x00e5ff, 0.038) };
    });

    let drag = 0;
    let lastX: number | null = null;
    const down = (e: PointerEvent) => (lastX = e.clientX);
    const move = (e: PointerEvent) => {
      if (lastX === null) return;
      drag += (e.clientX - lastX) * 0.006;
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

    let frame = 0;
    const render = (now: number) => {
      const t = now / 1000;
      globe.rotation.y = THREE.MathUtils.degToRad(-145) + Math.sin(t * 0.25) * 0.4 + drag;
      routes.forEach(({ curve, signal }, i) => curve.getPoint((t * 0.28 + i * 0.14) % 1, signal.position));
      const beat = (t % 1.6) / 1.6;
      pulse.scale.setScalar(1 + beat * 2);
      pulseMat.opacity = 1 - beat;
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
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (m.material as THREE.Material | undefined)?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className="contact-globe" aria-hidden="true" />;
}