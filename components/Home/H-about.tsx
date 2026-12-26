"use client";

import { useEffect, useRef } from "react";
import MagButton from "../ui/MagButton";
import "./H-about.css";

const statement =
  "Entrepreneurs and engineers with over two decades in scientific research and industry, bringing advanced instrumentation to laboratories and standing behind every installation.";

const fields = ["Bioscience", "Physics", "Chemistry", "Biotechnology", "Engineering", "Allied research"];

const points = [
  { title: "Research grade", text: "High-end scientific and analytical instruments for education, research and industry." },
  { title: "Precision first", text: "Our team is dedicated to accuracy, so your results stay reliable and reproducible." },
  { title: "Full support", text: "Services around every instrument, from selection to training and application help." },
];

export default function HAbout() {
  const section = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = section.current;
    const para = text.current;
    const img = photo.current;
    if (!el || !para || !img) return;

    const words = Array.from(para.children) as HTMLElement[];
    let frame = 0;

    /* words light up and photo moves as you scroll */
    const loop = () => {
      const view = window.innerHeight;
      const t = para.getBoundingClientRect();
      const read = Math.min(Math.max((view * 0.85 - t.top) / (t.height + view * 0.3), 0), 1);
      words.forEach((word, i) => word.classList.toggle("is-lit", i < read * words.length));

      const frameBox = img.parentElement!.getBoundingClientRect();
      const shift = (frameBox.top + frameBox.height / 2 - view / 2) / view;
      img.style.transform = `translate3d(0, ${shift * -40}px, 0) scale(1.15)`;

      frame = requestAnimationFrame(loop);
    };

    const running = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    running.observe(el);

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-shown");
          reveal.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );
    el.querySelectorAll("[data-reveal]").forEach((node) => reveal.observe(node));

    return () => {
      cancelAnimationFrame(frame);
      running.disconnect();
      reveal.disconnect();
    };
  }, []);

  return (
    <section ref={section} id="about" className="about-section">
      <div className="about-wrap">
        <p className="about-label">About The PEAK analytical</p>

        <p ref={text} className="about-statement">
          {statement.split(" ").map((word, i) => (
            <span key={i} className="about-word">
              {word}{" "}
            </span>
          ))}
        </p>

        <div className="about-layout">
          <figure className="about-figure" data-reveal>
            <div className="about-photo">
              <img ref={photo} src="/peak-img/pages/lab.jpg" alt="Optical tweezers platform in a research laboratory" loading="lazy" />
              <span className="about-scan" />
            </div>
            <figcaption className="about-caption">Optical tweezers platform in a research laboratory</figcaption>
          </figure>

          <div className="about-content">
            <p className="about-description">
              The PEAK analytical is the scientific unit of PEAK Synergy Corporation. We specialise in scientific and analytical
              instruments, and the services that go with them.
            </p>

            <ul className="about-points">
              {points.map((point, i) => (
                <li key={point.title} className="about-point" data-reveal>
                  <span className="about-point-number">0{i + 1}</span>
                  <div>
                    <h3 className="about-point-title">{point.title}</h3>
                    <p className="about-point-text">{point.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <MagButton href="/contact" label="Contact our team" />
          </div>
        </div>

        <ul className="about-fields" data-reveal>
          {fields.map((field, i) => (
            <li key={field} style={{ transitionDelay: `${i * 0.08}s` }}>
              {field}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}