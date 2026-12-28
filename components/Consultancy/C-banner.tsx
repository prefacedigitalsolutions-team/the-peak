"use client";

import { useState } from "react";
import MagButton from "../ui/MagButton";
import "./C-banner.css";

const services = [
  { name: "Training", img: "pages/lab.jpg", text: "Single or multiple techniques, one-on-one or in groups, with workshops for departments and teams." },
  { name: "New lab setup", img: "products/mpx-system.jpg", text: "Planning support for a new laboratory, from requirement to a working setup." },
  { name: "Instrument procurement", img: "products/nanoanalyzer-hero.jpg", text: "Clear advice to help you choose the right instrument before you buy." },
  { name: "Application support", img: "products/sensocell.jpg", text: "Help with methods and data, so your system delivers for your research." },
];

export default function CBanner() {
  const [active, setActive] = useState(0);

  return (
    <section className="consultbanner">
      <div className="consultbanner-container consultbanner-grid">
        <div className="consultbanner-copy">
          <p className="consultbanner-label">Technical Consultancy</p>
          <h1 className="consultbanner-title">
            Skills for your people. <b>Clarity for your next purchase.</b>
          </h1>
          <p className="consultbanner-text">
            Training, lab setup and procurement advice from a team with over two decades in scientific research and industry.
          </p>
          <div className="consultbanner-actions">
            <MagButton href="/contact" label="Talk to a consultant" />
            <MagButton href="/products" label="View catalogue" tone="line" />
          </div>
        </div>

        <div className="consultbanner-panel">
          <div className="consultbanner-media">
            {services.map((s, i) => (
              <img key={s.name} src={`/peak-img/${s.img}`} alt={s.name} className={i === active ? "is-active" : ""} />
            ))}
            <p key={active}>{services[active].text}</p>
          </div>

          <ul className="consultbanner-tabs">
            {services.map((s, i) => (
              <li key={s.name}>
                <button type="button" className={i === active ? "is-active" : ""} aria-pressed={i === active} onClick={() => setActive(i)}>
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  <span>{s.name}</span>
                  {i === active && <i onAnimationEnd={() => setActive((i + 1) % services.length)} />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}