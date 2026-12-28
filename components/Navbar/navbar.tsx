"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import MagButton from "../ui/MagButton";
import "./navbar.css";

const links = [
  { label: "Scientific", href: "/scientific", note: "Imaging and biophysics", img: "products/mpx-system.jpg" },
  { label: "Catalogue", href: "/products", note: "All instruments", img: "products/nanoanalyzer-hero.jpg" },
  { label: "iLAB Services", href: "/ilab", note: "Sample analysis", img: "pages/lab.jpg" },
  { label: "Industrial", href: "/industrial", note: "Industry solutions", img: "products/liquidcraft.jpg" },
  { label: "About", href: "/about", note: "Company and mission", img: "products/mpx-system.jpg" },
  { label: "Consultancy", href: "/consultancy", note: "Training and advice", img: "products/sensocell.jpg" },
  { label: "Contact", href: "/contact", note: "Talk to a specialist", img: "products/mito-plus.webp" },
];

const quickLabels = ["Scientific", "Catalogue", "iLAB Services", "Industrial", "About"];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [small, setSmall] = useState(false);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const toggle = () => {
    if (!open) setActive(Math.max(links.findIndex((l) => isCurrent(l.href)), 0));
    setOpen(!open);
  };

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setSmall(window.scrollY > 40);
      document.documentElement.style.setProperty("--read", String(max > 0 ? window.scrollY / max : 0));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className={`nx ${open ? "is-open" : ""} ${small ? "is-small" : ""}`}>
      <div className="nx-veil" onClick={() => setOpen(false)} />

      <div className="nx-island">
        <div className="nx-head">
          <Link href="/" className="nx-logo" onClick={() => setOpen(false)}>
            <img src="/peak-img/brand/peak-mark.jpg" alt="" />
            <span>
              <b>The PEAK</b>
              <small>analytical</small>
            </span>
          </Link>

          <nav className="nx-quick">
            {links
              .filter((l) => quickLabels.includes(l.label))
              .map((l) => (
                <Link key={l.label} href={l.href} data-t={l.label} aria-current={isCurrent(l.href) ? "page" : undefined}>
                  <span>{l.label}</span>
                </Link>
              ))}
          </nav>

          <div className="nx-right">
            <MagButton href="/contact" label="Get a quote" className="nx-cta" />
            <button className="nx-toggle" onClick={toggle} aria-expanded={open} aria-label="Menu">
              <span className="nx-ring" />
              <i /><i />
            </button>
          </div>
        </div>

        <div className="nx-body" inert={!open}>
          <div className="nx-inner">
            <ul>
              {links.map((l, i) => (
                <li key={l.label} style={{ transitionDelay: open ? `${0.15 + i * 0.05}s` : "0s" }}>
                  <Link
                    href={l.href}
                    className={active === i ? "is-active" : ""}
                    aria-current={isCurrent(l.href) ? "page" : undefined}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setOpen(false)}
                  >
                    <em>{String(i + 1).padStart(2, "0")}</em>
                    <b>{l.label}</b>
                    <small>{l.note}</small>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="nx-view">
              {links.map((l, i) => (
                <img key={l.label} src={`/peak-img/${l.img}`} alt="" loading="lazy" className={active === i ? "is-active" : ""} />
              ))}
              <p>
                <a href="tel:+917217887217">+91 7217 88 7217</a>
                <a href="mailto:thepeakanalytical@outlook.com">thepeakanalytical@outlook.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}