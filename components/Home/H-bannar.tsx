"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import MagButton from "../ui/MagButton";
import "./H-bannar.css";

const PeakScene = dynamic(() => import("./peak-three"), { ssr: false });

const slides = [
  {
    tab: "Multiphoton Microscopy",
    title: ["See deeper into", "living tissue"],
    text: "Turnkey multiphoton microscopy, from single cells to living animals.",
    product: "MPX multiphoton microscope",
    img: "mpx-system.jpg",
    specs: [["Modalities", "2P, SHG, THG, FLIM"], ["Configuration", "Upright and inverted"], ["Brand", "Prospective Instruments"]],
  },
  {
    tab: "Nano Flow Cytometry",
    title: ["Measure every", "single particle"],
    text: "Multiparameter nanoparticle analysis with scatter and fluorescence detection.",
    product: "Flow NanoAnalyzer",
    img: "nanoanalyzer-hero.jpg",
    specs: [["Size range", "7 to 1000 nm"], ["Detection", "Scatter and fluorescence"], ["Brand", "NanoFCM"]],
  },
  {
    tab: "Optical Tweezers",
    title: ["Hold and measure", "with laser light"],
    text: "Calibration-free force measurement inside living cells and tissues.",
    product: "SENSOCELL optical tweezers",
    img: "sensocell.jpg",
    specs: [["Optical traps", "Up to 256"], ["Sampling rate", "25 kHz"], ["Brand", "Impetux"]],
  },
  {
    tab: "3D Bioprinting",
    title: ["Build biology", "layer by layer"],
    text: "Pneumatic extrusion bioprinting for demanding bioinks and scaffolds.",
    product: "Mito Plus bioprinter",
    img: "mito-plus.webp",
    specs: [["Layer resolution", "50 µm"], ["Pressure", "0.1 to 8 bar"], ["Brand", "Avay Biosciences"]],
  },
];

export default function HBanner() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const marks = useRef<(HTMLSpanElement | null)[]>([]);
  const progress = useRef(0);
  const [index, setIndex] = useState(0);

  /* pins the banner with JS, so it works even if CSS sticky is blocked */
  useEffect(() => {
    let frame = 0;
    let before = -1;
    const loop = () => {
      const el = section.current;
      const box = pin.current;
      if (el && box) {
        const r = el.getBoundingClientRect();
        const view = box.offsetHeight;
        const p = Math.min(Math.max(-r.top / (r.height - view), 0), 1);
        if (p !== before) {
          before = p;
          const raw = p * (slides.length - 1);
          const base = Math.floor(raw);
          const f = Math.min(Math.max((raw - base - 0.2) / 0.6, 0), 1);
          progress.current = base + f * f * (3 - 2 * f);
          setIndex(Math.round(progress.current));
          el.style.setProperty("--p", String(p));
        }
        box.dataset.pin = r.top > 0 ? "before" : r.bottom <= view ? "after" : "fixed";
      }
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(frame);
  }, []);

  const s = slides[index];

  return (
    <section ref={section} className="bx">
      {slides.map((x, i) => (
        <span
          key={x.tab}
          ref={(node) => {
            marks.current[i] = node;
          }}
          className="bx-mark"
          style={{ top: `${i * 100}vh` }}
        />
      ))}

      <div ref={pin} className="bx-pin">
        <div className="bx-main">
          <div className="bx-copy" key={index}>
            <p className="bx-tag">
              <span>0{index + 1}</span> {s.tab}
            </p>
            <h1>
              {s.title.map((line, i) => (
                <span key={line} className="bx-line">
                  <span style={{ animationDelay: `${i * 0.12}s` }}>{line}</span>
                </span>
              ))}
            </h1>
            <p className="bx-text">{s.text}</p>
            <dl>
              {s.specs.map(([k, v], i) => (
                <div key={k} style={{ animationDelay: `${0.25 + i * 0.1}s` }}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="bx-actions">
              <MagButton href="/contact" label="Request quotation" />
              <MagButton href="/products" label="View catalogue" tone="line" />
            </div>
          </div>

          <div className="bx-stage">
            <PeakScene progress={progress} />
            <p className="bx-name">{s.tab} <b>0{index + 1} / 0{slides.length}</b></p>
            <figure key={index}>
              <img src={`/peak-img/products/${s.img}`} alt={s.product} />
              <figcaption>{s.product}</figcaption>
            </figure>
          </div>
        </div>

        <div className="bx-tabs">
          {slides.map((x, i) => (
            <button
              key={x.tab}
              className={i === index ? "is-active" : ""}
              onClick={() => marks.current[i]?.scrollIntoView({ behavior: "smooth" })}
            >
              <em>0{i + 1}</em>
              <span>{x.tab}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}