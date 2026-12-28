"use client";

import { useState, type PointerEvent } from "react";
import MagButton from "../ui/MagButton";
import "./I-techniques.css";

const groups = [
  {
    name: "Microscopy",
    items: [
      { code: "FESEM", name: "Field-emission scanning electron microscopy", text: "SE and BSE imaging, elemental analysis, EBSD, TKD and STEM." },
      { code: "SPM", name: "Scanning probe microscopy", text: "2D and 3D surface topography with AFM, MFM, KPFM and STM modes." },
      { code: "OM", name: "Optical microscopy", text: "Microstructure imaging and surface inspection." },
    ],
  },
  {
    name: "Structure and particles",
    items: [
      { code: "XRD", name: "X-ray diffraction", text: "Phase identification and crystal structure of materials." },
      { code: "XRF", name: "X-ray fluorescence", text: "Non-destructive elemental composition analysis." },
      { code: "DLS", name: "Dynamic light scattering", text: "Particle size distribution in liquid suspensions." },
    ],
  },
  {
    name: "Spectroscopy",
    items: [
      { code: "Raman & PL", name: "Raman and photoluminescence", text: "Molecular vibrations and optical emission of materials." },
      { code: "ICP-OES", name: "Optical emission spectrometry", text: "Trace and major element concentration in solutions." },
      { code: "UV-Vis", name: "Ultraviolet-visible spectroscopy", text: "Absorption and transmission across UV and visible light." },
    ],
  },
  {
    name: "Magnetic and thermal",
    items: [
      { code: "VSM", name: "Vibrating sample magnetometry", text: "Magnetic properties and hysteresis behaviour." },
      { code: "TGA / DSC", name: "Thermal analysis", text: "Mass change and heat flow with temperature." },
    ],
  },
];

export default function ITechniques() {
  const [active, setActive] = useState(0);

  const spot = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  };

  return (
    <section id="ilab-techniques" className="ilabtech">
      <div className="ilabtech-container">
        <header className="ilabtech-header">
          <p className="ilabtech-label">Techniques</p>
          <h2 className="ilabtech-title">
            Choose your <b>analysis.</b>
          </h2>
        </header>

        <div className="ilabtech-tabs">
          {groups.map((group, i) => (
            <button key={group.name} className={active === i ? "is-active" : ""} onClick={() => setActive(i)}>
              {group.name}
              <em>{group.items.length}</em>
            </button>
          ))}
        </div>

        <div className="ilabtech-grid" key={active}>
          {groups[active].items.map((item, i) => (
            <article key={item.code} className="ilabtech-card" style={{ animationDelay: `${i * 0.1}s` }} onPointerMove={spot}>
              <h3>{item.code}</h3>
              <h4>{item.name}</h4>
              <p>{item.text}</p>
              <MagButton href="/contact?interest=iLAB%20analysis" label="Enquire" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}