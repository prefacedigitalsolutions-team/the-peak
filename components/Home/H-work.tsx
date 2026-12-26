"use client";

import { useEffect, useRef } from "react";
import MagButton from "../ui/MagButton";
import "./H-work.css";

const steps = [
  {
    title: "Consult",
    text: "We begin with your research goals, samples, planning and budget.",
    icon: "M14 18h52v34H38L24 64V52H14zM26 30h28M26 40h18",
  },
  {
    title: "Specify",
    text: "We help you pick suitable specifications, without over or under buying.",
    icon: "M20 12h40v56H20zM29 28l5 5 9-10M29 48l5 5 9-10M48 30h6M48 50h6",
  },
  {
    title: "Install",
    text: "Trained engineers handle delivery, installation and commissioning.",
    icon: "M16 40l24-14 24 14v24L40 76 16 64zM16 40l24 14 24-14M40 54v22M40 4v16M33 13l7 7 7-7",
  },
  {
    title: "Train",
    text: "Instrument and application training for every user, one-on-one or in groups.",
    icon: "M6 30l34-16 34 16-34 16zM20 38v18c12 10 28 10 40 0V38M74 30v22",
  },
  {
    title: "Support",
    text: "Ongoing service and application support for the life of the instrument.",
    icon: "M16 46v-6a24 24 0 0148 0v6M16 44h10v18H16zM54 44h10v18H54zM60 62c0 8-8 10-18 10",
  },
];

export default function HWork() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = section.current;
    const box = pin.current;
    const win = view.current;
    const list = track.current;
    if (!el || !box || !win || !list) return;

    const cards = Array.from(list.children) as HTMLElement[];
    let frame = 0;
    let smooth = 0;

    const loop = () => {
      const r = el.getBoundingClientRect();

      if (window.innerWidth > 900) {
        const height = box.offsetHeight;
        const p = Math.min(Math.max(-r.top / (r.height - height), 0), 1);
        smooth += (p - smooth) * 0.1;
        box.dataset.pin = r.top > 0 ? "before" : r.bottom <= height ? "after" : "fixed";
        list.style.transform = `translate3d(${-smooth * Math.max(list.scrollWidth - win.clientWidth, 0)}px, 0, 0)`;
        el.style.setProperty("--w", String(smooth));
        cards.forEach((card, i) => card.classList.toggle("is-on", r.top < height * 0.5 && i <= smooth * (cards.length - 1) + 0.3));
      } else {
        list.style.transform = "";
        cards.forEach((card) => card.classList.toggle("is-on", card.getBoundingClientRect().top < window.innerHeight * 0.75));
      }

      el.classList.toggle("is-in", r.top < window.innerHeight * 0.7);
      frame = requestAnimationFrame(loop);
    };

    /* runs only while the section is near the screen */
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(loop);
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={section} className="hw">
      <div ref={pin} className="hw-pin">
        <header className="hw-head">
          <div>
            <p className="hw-tag">How we work</p>
            <h2>
              One partner, from <b>selection to support.</b>
            </h2>
          </div>
          <p className="hw-intro">A research partner backed by expertise across institutions, industry and independent consultants.</p>
        </header>

        <div className="hw-line">
          <span />
          <i />
        </div>

        <div ref={view} className="hw-view">
          <ol ref={track} className="hw-track">
            {steps.map((s, i) => (
              <li key={s.title} className="hw-card" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="hw-top">
                  <em>0{i + 1}</em>
                  <svg viewBox="0 0 80 80" aria-hidden="true">
                    <path d={s.icon} pathLength={1} />
                  </svg>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
            <li className="hw-card hw-cta">
              <h3>Ready to start?</h3>
              <p>Tell us what you are working on. An application specialist will get back to you.</p>
              <MagButton href="/contact" label="Talk to us" />
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}