"use client";

import { useEffect, useRef } from "react";
import MagButton from "../ui/MagButton";
import "./I-process.css";

const steps = [
  { title: "Tell us your requirement", text: "Share your sample type and the technique or result you need." },
  { title: "Receive charges", text: "We send you the charges for the analysis you asked for." },
  { title: "Send your samples", text: "Once you confirm, send your samples to us." },
  { title: "Get your data", text: "Your samples are analysed and the data is shared with you." },
];

export default function IProcess() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll("li"));
    let frame = 0;

    /* line fills and steps light up with scroll */
    const loop = () => {
      const mark = window.innerHeight * 0.65;
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((mark - r.top) / r.height, 0), 1);
      el.style.setProperty("--fill", String(p));
      items.forEach((item) => item.classList.toggle("is-on", item.getBoundingClientRect().top < mark));
      frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    observer.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="ilab-process" className="ilabstep">
      <div className="ilabstep-container">
        <header className="ilabstep-header">
          <p className="ilabstep-label">How it works</p>
          <h2 className="ilabstep-title">
            From sample to data in <b>four steps.</b>
          </h2>
          <p className="ilabstep-text">Have samples to characterise? Start with your requirement.</p>
          <MagButton href="/contact?interest=iLAB%20analysis" label="Start your request" />
        </header>

        <ol ref={list} className="ilabstep-list">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="ilabstep-number">0{i + 1}</span>
              <div className="ilabstep-card">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}