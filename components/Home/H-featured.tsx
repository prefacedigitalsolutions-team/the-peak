"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import MagButton from "../ui/MagButton";
import "./H-featured.css";

const products = [
  {
    name: "MPX multiphoton microscope",
    slug: "mpx-multiphoton-microscope",
    brand: "Prospective Instruments",
    img: "mpx-system.jpg",
    text: "Turnkey, compact and fully integrated multiphoton microscope in one portable instrument.",
    specs: [["Modalities", "2P, SHG, THG, FLIM"], ["Configuration", "Upright and inverted"], ["Samples", "Single cells to living animals"]],
  },
  {
    name: "Flow NanoAnalyzer",
    slug: "flow-nanoanalyzer",
    brand: "NanoFCM",
    img: "nanoanalyzer-hero.jpg",
    text: "Multiparameter analysis of nanoparticles with high sensitivity in scatter and fluorescence.",
    specs: [["Size range", "7 to 1000 nm"], ["Detection", "Scatter and fluorescence"], ["Resolution", "Single particle"]],
  },
  {
    name: "SENSOCELL optical tweezers",
    slug: "sensocell-optical-tweezers",
    brand: "Impetux",
    img: "sensocell.jpg",
    text: "Direct, calibration-free force measurement on inverted microscopes, inside living cells.",
    specs: [["Optical traps", "Up to 256"], ["Sampling rate", "25 kHz"], ["Force sensor", "Calibration-free"]],
  },
  {
    name: "Mito Plus bioprinter",
    slug: "mito-plus",
    brand: "Avay Biosciences",
    img: "mito-plus.webp",
    text: "Finer layers and a wider pressure range for demanding bioinks and scaffolds.",
    specs: [["Layer resolution", "50 µm"], ["Mechanism", "Pneumatic extrusion"], ["Pressure", "0.1 to 8 bar"]],
  },
  {
    name: "LiquidXpert Lite",
    slug: "liquidxpert-lite",
    brand: "Avay Biosciences",
    img: "liquidxpert.webp",
    text: "Compact automated liquid handling that is flexible, easy to use and affordable.",
    specs: [["Channels", "Single"], ["Channel volumes", "3 options"], ["Format", "Compact benchtop"]],
  },
  {
    name: "Char-Z PEEK printer",
    slug: "char-z-peek-printer",
    brand: "Avay Biosciences",
    img: "char-z.webp",
    text: "High-temperature PEEK printing for patient-specific orthopaedic implants.",
    specs: [["Material", "PEEK"], ["Chamber", "Enclosed, heated"], ["Process", "FDM"]],
  },
  {
    name: "Gelatin methacryloyl (GelMA)",
    slug: "gelma",
    brand: "Avay Biosciences",
    img: "biomaterials.png",
    text: "Strong print scaffolds capable of supporting liver and bone cells.",
    specs: [["Source", "Porcine or bovine"], ["Supports", "Liver and bone cells"], ["Type", "Biomaterial"]],
  },
];

const total = products.length;

export default function HFeatured() {
  const section = useRef<HTMLElement>(null);
  const startX = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);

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

  const move = (step: number) => setActive((current) => (current + step + total) % total);
  const product = products[active];

  return (
    <section ref={section} className={`featured-section ${shown ? "is-shown" : ""}`}>
      <div className="featured-wrap">
        <header className="featured-header">
          <p className="featured-label">Featured products</p>
          <h2 className="featured-title">
            Explore our top <b>lab solutions.</b>
          </h2>
        </header>

        <div
          className="featured-stage"
          tabIndex={0}
          aria-label="Product slider"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}
          onPointerDown={(e) => {
            startX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const distance = e.clientX - startX.current;
            if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
            startX.current = null;
          }}
        >
          {products.map((item, i) => {
            let offset = (i - active + total) % total;
            if (offset > total / 2) offset -= total;
            const style = { "--offset": offset, "--depth": Math.abs(offset) } as CSSProperties;
            return (
              <button
                key={item.slug}
                className={`featured-card ${offset === 0 ? "is-active" : ""} ${Math.abs(offset) > 2 ? "is-hidden" : ""}`}
                style={style}
                onClick={() => setActive(i)}
                tabIndex={offset === 0 ? 0 : -1}
              >
                <img src={`/peak-img/products/${item.img}`} alt={item.name} loading="lazy" draggable={false} />
                <span className="featured-card-name">{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="featured-controls">
          <button className="featured-arrow" onClick={() => move(-1)} aria-label="Previous product">←</button>
          <div className="featured-dots">
            {products.map((item, i) => (
              <button
                key={item.slug}
                className={`featured-dot ${i === active ? "is-active" : ""}`}
                onClick={() => setActive(i)}
                aria-label={item.name}
              />
            ))}
          </div>
          <button className="featured-arrow" onClick={() => move(1)} aria-label="Next product">→</button>
        </div>

        <div className="featured-info" key={product.slug}>
          <div>
            <p className="featured-brand">{product.brand}</p>
            <h3 className="featured-name">{product.name}</h3>
            <p className="featured-text">{product.text}</p>
            <MagButton href={`/contact?product=${product.slug}`} label="Get quotation" />
          </div>
          <dl className="featured-specs">
            {product.specs.map(([label, value], i) => (
              <div key={label} className="featured-spec" style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}