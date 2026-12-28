"use client";

import { useEffect, useRef } from "react";
import MagButton from "../ui/MagButton";
import "./S-areas.css";

const areas = [
  {
    id: "multiphoton",
    title: ["Multiphoton", "microscopy."],
    text: "Turnkey multiphoton imaging with widefield epi-fluorescence and fluorescence lifetime imaging in one compact system.",
    product: "MPX multiphoton microscope",
    slug: "mpx-multiphoton-microscope",
    img: "mpx-system.jpg",
    specs: [["Modalities", "2P, SHG, THG, FLIM"], ["Configuration", "Upright and inverted"], ["Lasers", "FSX femtosecond series"]],
  },
  {
    id: "optical-tweezers",
    title: ["Optical", "tweezers."],
    text: "Calibration-free, direct force measurement on inverted microscopes, inside living cells and tissues.",
    product: "SENSOCELL optical tweezers",
    slug: "sensocell-optical-tweezers",
    img: "sensocell.jpg",
    specs: [["Optical traps", "Up to 256"], ["Sampling rate", "25 kHz"], ["Force sensor", "Calibration-free"]],
  },
  {
    id: "nano-fcm",
    title: ["Nano flow", "cytometry."],
    text: "Multiparameter analysis of single nanoparticles with high sensitivity in scatter and fluorescence.",
    product: "Flow NanoAnalyzer",
    slug: "flow-nanoanalyzer",
    img: "nanoanalyzer-hero.jpg",
    specs: [["Size range", "7 to 1000 nm"], ["Detection", "Scatter and fluorescence"], ["Resolution", "Single particle"]],
  },
  {
    id: "bioprinting",
    title: ["3D", "bioprinting."],
    text: "Pneumatic extrusion bioprinters, liquid handling and biomaterials for demanding bioinks and scaffolds.",
    product: "Mito Plus bioprinter",
    slug: "mito-plus",
    img: "mito-plus.webp",
    specs: [["Layer resolution", "50 µm"], ["Mechanism", "Pneumatic extrusion"], ["Pressure", "0.1 to 8 bar"]],
  },
];

export default function SAreas() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-shown");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    el.querySelectorAll(".sciarea").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root}>
      {areas.map((area, i) => (
        <section key={area.id} id={area.id} className={`sciarea ${i % 2 === 0 ? "is-dark" : "is-reverse"}`}>
          <div className="sciarea-container">
            <div className="sciarea-media">
              <img src={`/peak-img/products/${area.img}`} alt={area.product} loading="lazy" />
              <p>{area.product}</p>
            </div>

            <div className="sciarea-copy">
              <span className="sciarea-number">0{i + 2}</span>
              <h2 className="sciarea-title">
                {area.title[0]} <b>{area.title[1]}</b>
              </h2>
              <p className="sciarea-text">{area.text}</p>
              <dl>
                {area.specs.map(([label, value], n) => (
                  <div key={label} style={{ transitionDelay: `${0.3 + n * 0.1}s` }}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="sciarea-actions">
                <MagButton href={`/contact?product=${area.slug}`} label="Get quotation" />
                <MagButton href="/products" label="All products" tone="line" />
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}