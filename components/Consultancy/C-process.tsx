"use client";

import { useEffect, useRef, useState } from "react";
import MagButton from "../ui/MagButton";
import "./C-process.css";

const steps = [
  { title: "Consult", text: "We understand your research question, samples and requirement." },
  { title: "Specify", text: "We help you choose the right instrument and configuration." },
  { title: "Install", text: "The system is set up in your laboratory and checked." },
  { title: "Train", text: "Your users learn to run it and get good data." },
  { title: "Support", text: "We stay available for applications and troubleshooting." },
];

export default function CProcess() {
  const root = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" ref={root} className={`consultstep ${shown ? "is-shown" : ""}`}>
      <div className="consultstep-container">
        <header className="consultstep-head">
          <p className="consultstep-label">How we work</p>
          <h2 className="consultstep-title">From first question to long-term support</h2>
        </header>

        <ol className="consultstep-list">
          {steps.map((step, i) => (
            <li key={step.title} style={{ "--i": i } as React.CSSProperties}>
              <em>{i + 1}</em>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="consultstep-cta">
          <div>
            <h3>Build capability in your lab.</h3>
            <p>Tell us what you need and our team will get back to you.</p>
          </div>
          <MagButton href="/contact" label="Start a conversation" />
        </div>
      </div>
    </section>
  );
}