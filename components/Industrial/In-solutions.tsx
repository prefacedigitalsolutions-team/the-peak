"use client";

import { useEffect, useRef } from "react";
import MagButton from "../ui/MagButton";
import "./In-solutions.css";

const solutions = [
  {
    id: "chillers",
    slug: "process-chillers",
    name: "Process chillers",
    text: "Precise and reliable temperature control for industrial processes and laboratory equipment.",
    uses: ["Process cooling", "Lab equipment cooling"],
    body: "M30 40h180v90H30zM130 60h60M130 75h60M130 90h60M130 105h60M55 130v16M185 130v16",
    flow: "M75 40V18h90v22",
    spin: true,
  },
  {
    id: "cooling-towers",
    slug: "cooling-towers",
    name: "Cooling towers",
    text: "Cooling solutions for industrial sites, selected to suit your process and load.",
    uses: ["Industrial cooling", "Site heat removal"],
    body: "M75 40h90l-14 45 24 60H65l24-60zM70 40h100M65 145h110",
    flow: "M100 34c-12-10 12-14 0-26M120 34c-12-10 12-14 0-26M140 34c-12-10 12-14 0-26",
    spin: false,
  },
  {
    id: "ups",
    slug: "ups-systems",
    name: "UPS systems",
    text: "Power backup solutions that keep laboratory and industrial equipment supplied.",
    uses: ["Power backup", "Equipment protection"],
    body: "M70 25h100v120H70zM85 40h70v30H85zM90 90h10M115 90h10M140 90h10M85 120h70",
    flow: "M10 90h60M170 90h60",
    spin: false,
  },
  {
    id: "xray",
    slug: "rapiscan-x-ray-systems",
    name: "Rapiscan X-ray screening",
    text: "X-ray screening systems for security inspection.",
    uses: ["Security screening", "Baggage inspection"],
    body: "M60 35h120v95H60zM20 110h200M20 122h200M100 85h40v25h-40zM110 85V75h20v10",
    flow: "M120 35v50M95 35l15 50M145 35l-15 50",
    spin: false,
  },
];

export default function InSolutions() {
  const root = useRef<HTMLElement>(null);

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
    el.querySelectorAll(".indsolution-card").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} className="indsolution">
      <div className="indsolution-container">
        <header className="indsolution-header">
          <p className="indsolution-label">Our solutions</p>
          <h2 className="indsolution-title">
            Built around your <b>site and load.</b>
          </h2>
        </header>

        <div className="indsolution-grid">
          {solutions.map((item, i) => (
            <article key={item.id} id={item.id} className="indsolution-card">
              <div className="indsolution-art">
                <span>0{i + 1}</span>
                <svg viewBox="0 0 240 160" aria-hidden="true">
                  <path className="indsolution-body" pathLength={1} d={item.body} />
                  <path className="indsolution-flow" d={item.flow} />
                  {item.spin && (
                    <g className="indsolution-fan">
                      <circle cx="78" cy="85" r="28" />
                      <path d="M78 85V60M78 85l22 13M78 85l-22 13" />
                    </g>
                  )}
                </svg>
              </div>
              <div className="indsolution-content">
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <ul>
                  {item.uses.map((use) => (
                    <li key={use}>{use}</li>
                  ))}
                </ul>
                <MagButton href={`/contact?interest=Industrial&product=${item.slug}`} label="Get quotation" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}