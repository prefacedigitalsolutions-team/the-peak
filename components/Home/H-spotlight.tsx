"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import MagButton from "../ui/MagButton";
import "./H-spotlight.css";

const features = [
  "Two-photon excitation",
  "Second-harmonic generation",
  "Third-harmonic generation",
  "Widefield epi-fluorescence",
  "Fluorescence lifetime imaging",
  "Upright and inverted",
];

const links = [
  { title: "MPX microscope", text: "Turnkey, compact, fully integrated multiphoton microscopy.", href: "/multiphoton" },
  { title: "FSX femtosecond lasers", text: "Ultra-low-noise, wavelength-tunable sources.", href: "/multiphoton#lasers" },
  { title: "Contract imaging service", text: "Multiphoton imaging of your samples, run by specialists.", href: "/multiphoton#imaging-service" },
];

export default function HSpotlight() {
  const section = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = section.current;
    const box = screen.current;
    const clip = video.current;
    if (!el || !box || !clip) return;

    let frame = 0;

    /* video frame opens up as you scroll */
    const loop = () => {
      const view = window.innerHeight;
      const top = box.getBoundingClientRect().top;
      const p = Math.min(Math.max((view - top) / (view * 0.8), 0), 1);
      box.style.clipPath = `inset(0 ${(1 - p) * 12}% round 1px)`;
      clip.style.transform = `scale(${1.25 - p * 0.25})`;
      frame = requestAnimationFrame(loop);
    };

    /* video loads and plays only when visible */
    const watcher = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) {
          frame = requestAnimationFrame(loop);
          if (!pausedByUser.current) clip.play().catch(() => {});
        } else {
          clip.pause();
        }
      },
      { threshold: 0.05 }
    );
    watcher.observe(box);

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-shown");
          reveal.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    el.querySelectorAll("[data-reveal]").forEach((node) => reveal.observe(node));

    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      reveal.disconnect();
    };
  }, []);

  const toggle = () => {
    const clip = video.current;
    if (!clip) return;
    pausedByUser.current = !clip.paused;
    if (clip.paused) clip.play().catch(() => {});
    else clip.pause();
  };

  return (
    <section ref={section} className="spotlight-section">
      <div className="spotlight-wrap">
        <header className="spotlight-header" data-reveal>
          <div>
            <p className="spotlight-label">Spotlight · Prospective Instruments</p>
            <h2 className="spotlight-title">
              Multiphoton imaging, <b>from single cells to living animals.</b>
            </h2>
          </div>
          <p className="spotlight-intro">
            MPX combines multiphoton, widefield epi-fluorescence and lifetime imaging in one compact turnkey system.
          </p>
        </header>

        <div ref={screen} className="spotlight-screen">
          <video
            ref={video}
            className="spotlight-video"
            src="/peak-img/pages/live-cells-video.mp4"
            muted
            loop
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <span className="spotlight-crosshair" aria-hidden="true" />
          <p className="spotlight-live">
            <i /> Live · time-lapse
          </p>
          <p className="spotlight-caption">Live-cell multiphoton imaging</p>
          <button className="spotlight-toggle" onClick={toggle}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>

        <ul className="spotlight-features" data-reveal>
          {features.map((feature, i) => (
            <li key={feature} style={{ transitionDelay: `${i * 0.08}s` }}>
              <span>0{i + 1}</span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="spotlight-cards">
          {links.map((card, i) => (
            <div key={card.title} className="spotlight-card-holder" data-reveal style={{ transitionDelay: `${i * 0.12}s` }}>
              <Link href={card.href} className="spotlight-card">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span className="spotlight-card-more">Learn more</span>
              </Link>
            </div>
          ))}
        </div>

        <div className="spotlight-actions">
          <MagButton href="/contact?interest=Multiphoton" label="Request a demonstration" />
          <MagButton href="/multiphoton#imaging-service" label="Imaging service" tone="line" />
        </div>
      </div>
    </section>
  );
}