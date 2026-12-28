"use client";

import { useEffect, useRef, useState } from "react";
import MagButton from "../ui/MagButton";
import "./S-flim.css";

const parts = [
  {
    name: "Constant Fraction Discriminator",
    slug: "constant-fraction-discriminator",
    img: "flimlabs-cfd.png",
    text: "Turns fast detector pulses into precise digital timing signals for TCSPC and FLIM.",
    specs: [["Timing jitter", "< 15 ps"], ["Time walk", "± 100 ps"], ["Input threshold", "≥ 100 mV"]],
  },
  {
    name: "Active Splitter",
    slug: "active-splitter",
    img: "flimlabs-splitter.png",
    text: "USB-powered splitter giving two copies of one detector signal.",
    specs: [["Timing jitter", "< 1 ps"], ["Signal loss", "0 dB"], ["Impedance", "50 Ω"]],
  },
  {
    name: "DigiBuffer",
    slug: "digibuffer-falling-edge",
    img: "flimlabs-digibuffer.png",
    text: "Falling edge signal component for fluorescence lifetime imaging setups.",
    specs: [],
  },
  {
    name: "FLIM-Phasors Calibration Kit",
    slug: "flim-phasors-calibration-kit",
    img: "flimlabs-calibration-kit.jpg",
    text: "Calibration kit for FLIM phasor measurements.",
    specs: [],
  },
];

export default function SFlim() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const part = parts[active];

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} id="flim" className={`sciflim ${shown ? "is-shown" : ""}`}>
      <div className="sciflim-container">
        <div className="sciflim-intro">
          <div className="sciflim-copy">
            <p className="sciflim-label">01 · FLIM</p>
            <h2 className="sciflim-title">
              Fluorescence lifetime <b>imaging.</b>
            </h2>
            <p className="sciflim-text">
              Contrast based on fluorescence lifetime, with FLIM LABS timing electronics and calibration standards.
            </p>
          </div>

          <div className="sciflim-graph">
            <svg viewBox="0 0 500 240" role="img" aria-label="Illustration of fluorescence decay curves">
              <path className="sciflim-grid" d="M40 20V210H480M40 162H480M40 115H480M40 67H480" />
              <path className="sciflim-curve" pathLength={1} d="M40 210L70 35C130 150 220 196 480 205" />
              <path className="sciflim-curve is-second" pathLength={1} d="M40 210L70 60C190 110 300 170 480 190" />
            </svg>
            <p className="sciflim-legend">
              <span>Short lifetime</span>
              <span>Long lifetime</span>
              <small>Illustration</small>
            </p>
          </div>
        </div>

        <div className="sciflim-picker">
          {parts.map((item, i) => (
            <button key={item.slug} className={active === i ? "is-active" : ""} onClick={() => setActive(i)}>
              {item.name}
            </button>
          ))}
        </div>

        <div className="sciflim-product" key={part.slug}>
          <div className="sciflim-image">
            <img src={`/peak-img/products/${part.img}`} alt={part.name} loading="lazy" />
          </div>
          <div className="sciflim-detail">
            <h3>{part.name}</h3>
            <p>{part.text}</p>
            {part.specs.length > 0 && (
              <dl>
                {part.specs.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <MagButton href={`/contact?product=${part.slug}`} label="Get quotation" />
          </div>
        </div>
      </div>
    </section>
  );
}