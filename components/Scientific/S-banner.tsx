"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import MagButton from "../ui/MagButton";
import "./S-banner.css";

const SWave = dynamic(() => import("./S-wave"), { ssr: false });

const areas = [
  { id: "flim", name: "FLIM", text: "Lifetime-based imaging contrast with timing electronics and calibration standards.", img: "flimlabs-cfd.png", product: "Constant Fraction Discriminator" },
  { id: "multiphoton", name: "Multiphoton microscopy", text: "Turnkey multiphoton imaging with femtosecond lasers.", img: "mpx-system.jpg", product: "MPX multiphoton microscope" },
  { id: "optical-tweezers", name: "Optical tweezers", text: "Calibration-free force measurement inside living cells.", img: "sensocell.jpg", product: "SENSOCELL optical tweezers" },
  { id: "nano-fcm", name: "Nano flow cytometry", text: "Single-particle analysis of nanoparticles from 7 to 1000 nm.", img: "nanoanalyzer-hero.jpg", product: "Flow NanoAnalyzer" },
  { id: "bioprinting", name: "3D bioprinting", text: "Bioprinters, liquid handling and biomaterials.", img: "mito-plus.webp", product: "Mito Plus bioprinter" },
];

export default function SBanner() {
  const [active, setActive] = useState(0);
  const area = areas[active];

  return (
    <section className="scibanner">
      <SWave mode={active} />

      <div className="scibanner-container scibanner-main">
        <div className="scibanner-copy">
          <p className="scibanner-label">Scientific solutions</p>
          <h1 className="scibanner-title">
            <span><i>Research-grade</i></span>
            <span><i>instruments for</i></span>
            <span><i><b>discovery.</b></i></span>
          </h1>
          <p className="scibanner-text">Consult, specify, install, train and support: handled by one team.</p>
          <div className="scibanner-actions">
            <MagButton href="/contact" label="Talk to a specialist" />
            <MagButton href="/products" label="View catalogue" tone="line" />
          </div>
        </div>

        <div className="scibanner-showcase" key={area.id}>
          <div className="scibanner-image">
            <img src={`/peak-img/products/${area.img}`} alt={area.product} />
          </div>
          <div className="scibanner-info">
            <h2>{area.name}</h2>
            <p>{area.text}</p>
            <a href={`#${area.id}`}>Explore section ↓</a>
          </div>
        </div>
      </div>

      <div className="scibanner-container scibanner-tabs">
        {areas.map((item, i) => (
          <button key={item.id} className={active === i ? "is-active" : ""} onClick={() => setActive(i)}>
            <em>0{i + 1}</em>
            <span>{item.name}</span>
            {active === i && <u onAnimationEnd={() => setActive((i + 1) % areas.length)} />}
          </button>
        ))}
      </div>
    </section>
  );
}