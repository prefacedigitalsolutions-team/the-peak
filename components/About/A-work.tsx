"use client";

import { useEffect, useRef, useState } from "react";
import "./A-work.css";

const points = [
  { title: "Advanced instrumentation", text: "We bring imaging, biophysics and analytical systems from global technology partners to Indian laboratories." },
  { title: "Installation we stand behind", text: "Our responsibility does not end at delivery. We set up the system and stay with it." },
  { title: "Training that builds skill", text: "Users learn how the instrument works and how to get good data from it." },
  { title: "Application support", text: "Help with methods and samples, so your research keeps moving." },
];

const fields = ["Bioscience", "Physics", "Chemistry", "Biotechnology", "Engineering", "Allied research"];

export default function AWork() {
  const list = useRef<HTMLOListElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      const line = window.innerHeight * 0.7;
      const box = el.getBoundingClientRect();
      const done = Math.min(Math.max((line - box.top) / box.height, 0), 1);
      el.style.setProperty("--fill", String(done));
      setCount(Array.from(el.children).filter((item) => item.getBoundingClientRect().top < line).length);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="aboutwork">
      <div className="aboutwork-container aboutwork-grid">
        <header className="aboutwork-head">
          <p className="aboutwork-label">What we stand for</p>
          <h2 className="aboutwork-title">A partner for the full life of your instrument</h2>
          <p className="aboutwork-text">
            Buying an instrument is the beginning. What matters is how well it works for your research, year after year.
          </p>
        </header>

        <ol className="aboutwork-list" ref={list}>
          {points.map((point, i) => (
            <li key={point.title} className={i < count ? "is-on" : ""}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="aboutwork-container aboutwork-fields">
        <b>Fields we serve</b>
        <ul>
          {fields.map((field) => (
            <li key={field}>{field}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}