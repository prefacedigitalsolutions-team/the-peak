"use client";

import { useEffect, useRef, useState } from "react";
import MagButton from "../ui/MagButton";
import "./H-partners.css";

const IMG = "/peak-img";

const partners = [
  {
    name: "Prospective Instruments",
    slug: "prospective-instruments",
    country: "Austria",
    logo: "brands/prospective.png",
    darkLogo: true,
    text: "Compact turnkey multiphoton microscopy and ultra-low-noise tunable femtosecond lasers.",
    tags: ["Multiphoton microscopy", "Femtosecond lasers", "FLIM"],
    products: [
      { name: "MPX microscope", img: "products/mpx-system.jpg" },
      { name: "FSX lasers", img: "products/fsx.jpg" },
    ],
  },
  {
    name: "NanoFCM",
    slug: "nanofcm",
    country: "China",
    logo: "brands/nanofcm.png",
    text: "Single-particle analysis of nanoparticles with scatter and fluorescence detection.",
    tags: ["Nano flow cytometry", "7 to 1000 nm"],
    products: [
      { name: "Flow NanoAnalyzer", img: "products/nanoanalyzer-hero.jpg" },
      { name: "Single-Molecule NanoAnalyzer", img: "products/nanoanalyzer.jpg" },
    ],
  },
  {
    name: "Impetux",
    slug: "impetux",
    country: "Spain",
    logo: "brands/impetux.jpg",
    text: "Calibration-free optical tweezers for direct force measurement inside cells and tissues.",
    tags: ["Optical tweezers", "Force spectroscopy"],
    products: [{ name: "SENSOCELL", img: "products/sensocell.jpg" }],
  },
  {
    name: "Avay Biosciences",
    slug: "avay-biosciences",
    country: "India",
    logo: "brands/avay.png",
    text: "Bioprinters, liquid handling, specialty 3D printers and biomaterials.",
    tags: ["3D bioprinting", "Lab automation", "Biomaterials"],
    products: [
      { name: "Mito Plus", img: "products/mito-plus.webp" },
      { name: "LiquidXpert Lite", img: "products/liquidxpert.webp" },
    ],
  },
  {
    name: "FLIM LABS",
    slug: "flim-labs",
    country: "Italy",
    logo: "brands/flimlabs.png",
    text: "Components for fluorescence lifetime imaging and precise photon timing.",
    tags: ["FLIM", "Timing electronics"],
    products: [
      { name: "Constant Fraction Discriminator", img: "products/flimlabs-cfd.png" },
      { name: "Active Splitter", img: "products/flimlabs-splitter.png" },
    ],
  },
];

export default function HPartners() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setShown(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const partner = partners[active];

  return (
    <section
      ref={section}
      className={`partners-section ${shown ? "is-shown" : ""} ${visible ? "is-running" : ""}`}
    >
      <div className="partners-wrap">
        <header className="partners-header">
          <div>
            <p className="partners-label">Strategic alliances</p>
            <h2 className="partners-title">
              Global scientific <b>leaders.</b>
            </h2>
          </div>
          <p className="partners-intro">
            Five specialist instrument makers, brought to your laboratory with installation, training and support from one team.
          </p>
        </header>

        <div className="partners-layout">
          <ul className="partners-list">
            {partners.map((p, i) => (
              <li key={p.slug} style={{ transitionDelay: `${i * 0.1}s` }}>
                <button
                  className={`partners-item ${active === i ? "is-active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                >
                  <span className="partners-item-number">0{i + 1}</span>
                  <span className="partners-item-name">{p.name}</span>
                  <span className="partners-item-country">{p.country}</span>
                  {active === i && (
                    <span
                      className="partners-progress"
                      onAnimationEnd={() => setActive((i + 1) % partners.length)}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="partners-detail" key={partner.slug}>
            <div className="partners-logo-box" style={partner.darkLogo ? { background: "#2b3a41" } : undefined}>
              <img src={`${IMG}/${partner.logo}`} alt={partner.name} />
            </div>
            <p className="partners-description">{partner.text}</p>
            <ul className="partners-tags">
              {partner.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="partners-products">
              {partner.products.map((product, i) => (
                <figure key={product.name} className="partners-product" style={{ animationDelay: `${0.2 + i * 0.12}s` }}>
                  <img src={`${IMG}/${product.img}`} alt={product.name} loading="lazy" />
                  <figcaption>{product.name}</figcaption>
                </figure>
              ))}
            </div>
            <MagButton href={`/products?brand=${partner.slug}`} label="View products" />
          </div>
        </div>
      </div>

      <div className="partners-marquee" aria-hidden="true">
        <div className="partners-marquee-track">
          {[...partners, ...partners, ...partners, ...partners].map((p, i) => (
            <span key={i} className="partners-marquee-logo">
              <img src={`${IMG}/${p.logo}`} alt="" loading="lazy" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}