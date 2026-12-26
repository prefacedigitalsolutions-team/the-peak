"use client";

import { useEffect, useRef, useState } from "react";
import MagButton from "../ui/MagButton";
import "./H-offer.css";

const offers = [
  {
    name: "Scientific Solutions",
    line: "Research-grade instruments from our technology partners.",
    points: ["FLIM solutions", "Multiphoton microscopy", "Optical tweezers", "Nano flow cytometry", "3D bioprinting and automation"],
    img: "products/mpx-system.jpg",
    href: "/scientific",
  },
  {
    name: "Industrial Solutions",
    line: "One-stop solutions for every industrial need.",
    points: ["Process chillers", "Cooling towers", "UPS systems", "Rapiscan X-ray screening"],
    img: "",
    href: "/industrial",
  },
  {
    name: "iLAB Analytical Services",
    line: "Laboratory facilities for scientific and industrial research.",
    points: ["FESEM, SPM and optical microscopy", "XRD and XRF", "Raman, PL and UV-Vis", "ICP-OES, DLS, TGA/DSC", "VSM"],
    img: "pages/lab.jpg",
    href: "/ilab",
  },
  {
    name: "Technical Consultancy",
    line: "Training, lab setup and procurement guidance.",
    points: ["One-on-one and group training", "Workshops for teams", "New lab setup", "Instrument procurement", "Application support"],
    img: "",
    href: "/consultancy",
  },
];

const stats = [
  { value: 20, suffix: "+", label: "Years of experience in research and industry" },
  { value: 5, suffix: "", label: "Global technology partners" },
  { value: 13, suffix: "", label: "Analytical techniques through iLAB" },
  { value: 3, suffix: "", label: "Regions served" },
];

/* line drawings for services that have no photo */
function Art({ type }: { type: number }) {
  return (
    <svg viewBox="0 0 200 140" className="of-art" aria-hidden="true">
      {type === 1 ? (
        <>
          <rect x="30" y="20" width="140" height="100" />
          <circle cx="75" cy="70" r="30" />
          <g className="of-fan">
            <path d="M75 70V44M75 70l23 13M75 70L52 83" />
          </g>
          <path d="M120 45h35M120 60h35M120 75h35M120 90h35M45 120v12M155 120v12" />
        </>
      ) : (
        <>
          <circle cx="100" cy="70" r="16" />
          <circle cx="40" cy="30" r="10" />
          <circle cx="164" cy="34" r="10" />
          <circle cx="46" cy="115" r="10" />
          <circle cx="158" cy="110" r="10" />
          <path className="of-flow" d="M49 36l38 25M155 40l-42 22M54 109l33-29M149 104l-36-24" />
        </>
      )}
    </svg>
  );
}

export default function HOffer() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const frames: number[] = [];

    const countUp = (node: HTMLElement) => {
      const end = Number(node.dataset.count);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1400, 1);
        node.textContent = String(Math.round(end * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frames.push(requestAnimationFrame(tick));
      };
      frames.push(requestAnimationFrame(tick));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          entry.target.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    el.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));

    return () => {
      observer.disconnect();
      frames.forEach(cancelAnimationFrame);
    };
  }, []);

  return (
    <section ref={root} className="of">
      <div className="of-wrap">
        <header className="of-head" data-reveal>
          <p className="of-tag">What we do</p>
          <h2>
            <span><i>Explore what</i></span>
            <span><i>we <b>offer.</b></i></span>
          </h2>
          <p className="of-intro">Tools, techniques and people for your next breakthrough.</p>
        </header>

        <div className="of-panels" data-reveal>
          {offers.map((o, i) => (
            <article
              key={o.name}
              className={`of-panel ${active === i ? "is-active" : ""}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
              onMouseEnter={() => setActive(i)}
            >
              <button className="of-title" onClick={() => setActive(i)} aria-expanded={active === i}>
                <em>0{i + 1}</em>
                <span>{o.name}</span>
              </button>

              <div className="of-body">
                <div className="of-info">
                  <p>{o.line}</p>
                  <ul>
                    {o.points.map((p, n) => (
                      <li key={p} style={{ transitionDelay: active === i ? `${0.25 + n * 0.07}s` : "0s" }}>{p}</li>
                    ))}
                  </ul>
                  <MagButton href={o.href} label="Explore" />
                </div>
                <div className="of-media">
                  {o.img ? <img src={`/peak-img/${o.img}`} alt={o.name} loading="lazy" /> : <Art type={i} />}
                </div>
              </div>
            </article>
          ))}
        </div>

        <dl className="of-stats" data-reveal>
          {stats.map((s, i) => (
            <div key={s.label} style={{ transitionDelay: `${i * 0.12}s` }}>
              <dt>
                <span data-count={s.value}>0</span>
                {s.suffix}
              </dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}