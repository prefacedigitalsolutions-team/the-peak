"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./C-training.css";

const formats = [
  { title: "One-on-one", text: "Focused sessions for a single user, at your pace and around your own samples.", best: "New users and research scholars" },
  { title: "Group training", text: "Shared sessions that bring your lab to the same level on one or multiple techniques.", best: "Lab teams" },
  { title: "Workshops", text: "Structured programmes for departments and teams, covering theory and practice.", best: "Institutes and departments" },
];

const outcomes = ["How the instrument works", "How to get good data", "Single or multiple techniques"];

export default function CTraining() {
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
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="training" ref={root} className={`consulttrain ${shown ? "is-shown" : ""}`}>
      <div className="consulttrain-container">
        <header className="consulttrain-head">
          <div>
            <p className="consulttrain-label">Training</p>
            <h2 className="consulttrain-title">Training that upgrades your knowledge bank</h2>
          </div>
          <p className="consulttrain-text">
            Good instruments give good results only when people know how to use them. Choose the format that fits your team.
          </p>
        </header>

        <ul className="consulttrain-cards">
          {formats.map((item, i) => (
            <li key={item.title} style={{ transitionDelay: `${i * 0.12}s` }}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <dl>
                <dt>Best for</dt>
                <dd>{item.best}</dd>
              </dl>
              <Link href="/contact">Enquire now</Link>
            </li>
          ))}
        </ul>

        <ul className="consulttrain-outcomes">
          {outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}