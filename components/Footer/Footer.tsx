"use client";

import Link from "next/link";
import { useEffect, useRef, type PointerEvent } from "react";
import MagButton from "../ui/MagButton";
import "./Footer.css";

const columns = [
  {
    title: "Solutions",
    links: [
      ["Product catalogue", "/products"],
      ["Multiphoton microscopy", "/multiphoton"],
      ["Nano flow cytometry", "/nano-flow-cytometry"],
      ["Optical tweezers", "/optical-tweezers"],
      ["3D bioprinting", "/bioprinting"],
    ],
  },
  {
    title: "Services",
    links: [
      ["iLAB analysis", "/ilab"],
      ["Industrial solutions", "/industrial"],
      ["Training", "/consultancy#training"],
      ["Consultancy", "/consultancy"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/#about"],
      ["Scientific", "/scientific"],
      ["Contact", "/contact"],
    ],
  },
];

export default function Footer() {
  const footer = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = footer.current;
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
    el.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  /* cyan light follows the mouse */
  const glow = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--glow-x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--glow-y", `${e.clientY - r.top}px`);
  };

  return (
    <footer ref={footer} className="footer-section">
      <div className="footer-wrap">
        <div className="footer-contact" data-reveal onPointerMove={glow}>
          <div>
            <p className="footer-contact-label">Contact us</p>
            <h2 className="footer-contact-title">
              Tell us what you are <b>working on.</b>
            </h2>
            <p className="footer-contact-text">
              New instrument, sample analysis or team training: go to our contact page and an application specialist will get back to you.
            </p>
          </div>
          <MagButton href="/contact" label="Go to contact page" />
        </div>

        <div className="footer-grid">
          <div className="footer-about" data-reveal>
            <Link href="/" className="footer-logo">
              <img src="/peak-img/brand/peak-mark.jpg" alt="" />
              <span>
                <b>The PEAK</b>
                <small>analytical</small>
              </span>
            </Link>
            <p>High-end, research-grade scientific and analytical instruments and services for education, research and industry.</p>
            <address>
              C-43, Sector-10, Noida 201301 (U.P.), NCR Delhi, India
              <a href="tel:+917217887217">+91 7217 88 7217</a>
              <a href="mailto:thepeakanalytical@outlook.com">thepeakanalytical@outlook.com</a>
            </address>
          </div>

          {columns.map((column, i) => (
            <nav key={column.title} className="footer-column" data-reveal style={{ transitionDelay: `${(i + 1) * 0.1}s` }}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="footer-link">
                      <span data-text={label}>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} PEAK Synergy Corporation. All rights reserved.</p>
          <p>India · Ireland · Middle East · South-East Asia</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}