"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import MagButton from "../ui/MagButton";
import { products, type Product } from "./catalogue-data";
import "./Catalogue.css";

const CatalogueScene = dynamic(() => import("./CatalogueScene"), { ssr: false });

const groups = [
  { id: "imaging", title: "Imaging and FLIM", text: "Microscopy, lasers and lifetime imaging components.", categories: ["Multiphoton microscopy", "Femtosecond lasers", "FLIM components"] },
  { id: "analysis", title: "Nano and force analysis", text: "Single-particle analysis and optical tweezers.", categories: ["Nano flow cytometry", "Optical tweezers"] },
  { id: "bioprinting", title: "Bioprinting and lab", text: "Bioprinters, liquid handling and specialty printers.", categories: ["3D bioprinters", "Lab automation", "Specialty 3D printers"] },
  { id: "materials", title: "Biomaterials", text: "Materials for bioprinting work.", categories: ["Biomaterials"] },
  { id: "industrial", title: "Industrial", text: "Cooling, power and security screening.", categories: ["Industrial cooling", "Power solutions", "Security screening"] },
];

const toSlug = (value: string) => value.toLowerCase().replaceAll(" ", "-");

function Picture({ product }: { product: Product }) {
  return product.img ? (
    <img src={`/peak-img/products/${product.img}`} alt={product.name} loading="lazy" />
  ) : (
    <span className="catalogue-noimage">{product.category}</span>
  );
}

export default function Catalogue({ brandSlug }: { brandSlug?: string }) {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [brand, setBrand] = useState(() => products.find((p) => toSlug(p.brand) === brandSlug)?.brand ?? "");
  const [view, setView] = useState<Product | null>(null);

  useEffect(() => {
    if (!view) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setView(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [view]);

  const found = products.filter(
    (p) =>
      (!brand || p.brand === brand) &&
      `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(search.trim().toLowerCase())
  );

  const sections = groups
    .filter((g) => tab === "all" || g.id === tab)
    .map((g) => ({ ...g, items: found.filter((p) => g.categories.includes(p.category)) }))
    .filter((g) => g.items.length > 0);

  const count = (categories: string[]) => found.filter((p) => categories.includes(p.category)).length;

  return (
    <div className="catalogue-root">
      <header className="catalogue-hero">
        <CatalogueScene />
        <div className="catalogue-container catalogue-hero-copy">
          <p className="catalogue-label">Product catalogue</p>
          <h1 className="catalogue-title">
            Find the right <b>instrument.</b>
          </h1>
          <p className="catalogue-intro">Choose a category or search by name. Every product comes with installation and support.</p>
          <input
            className="catalogue-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search microscope, laser, bioprinter..."
            aria-label="Search products"
          />
        </div>
      </header>

      <nav className="catalogue-tabs" aria-label="Product categories">
        <div className="catalogue-container catalogue-tabs-row">
          <button className={tab === "all" ? "is-active" : ""} onClick={() => setTab("all")}>
            All products <em>{found.length}</em>
          </button>
          {groups.map((g) => (
            <button key={g.id} className={tab === g.id ? "is-active" : ""} onClick={() => setTab(g.id)}>
              {g.title} <em>{count(g.categories)}</em>
            </button>
          ))}
        </div>
      </nav>

      <div className="catalogue-container catalogue-body">
        {brand && (
          <button className="catalogue-brand-chip" onClick={() => setBrand("")}>
            Brand: {brand} ✕
          </button>
        )}

        {sections.map((section) => (
          <section key={`${tab}-${section.id}`} className="catalogue-group">
            <div className="catalogue-group-head">
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </div>

            <div className="catalogue-grid">
              {section.items.map((p, i) => (
                <article key={p.slug} className="catalogue-card" style={{ animationDelay: `${i * 0.07}s` }}>
                  <button className="catalogue-card-media" onClick={() => setView(p)} aria-label={`View ${p.name}`}>
                    <Picture product={p} />
                  </button>
                  <div className="catalogue-card-body">
                    <p className="catalogue-card-brand">{p.brand}</p>
                    <h3>{p.name}</h3>
                    <p className="catalogue-card-text">{p.text}</p>
                    <div className="catalogue-card-actions">
                      <MagButton href={`/contact?product=${p.slug}`} label="Get quotation" />
                      <button className="catalogue-details" onClick={() => setView(p)}>Details</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        {sections.length === 0 && (
          <div className="catalogue-empty">
            <p>No product found.</p>
            <button
              className="catalogue-details"
              onClick={() => {
                setSearch("");
                setBrand("");
                setTab("all");
              }}
            >
              Show all products
            </button>
          </div>
        )}
      </div>

      {view && (
        <div className="catalogue-overlay" onClick={() => setView(null)}>
          <aside className="catalogue-drawer" role="dialog" aria-modal="true" aria-label={view.name} onClick={(e) => e.stopPropagation()}>
            <button className="catalogue-close" onClick={() => setView(null)} aria-label="Close">✕</button>
            <div className="catalogue-drawer-media">
              <Picture product={view} />
            </div>
            <p className="catalogue-card-brand">{view.brand}</p>
            <h3>{view.name}</h3>
            <p className="catalogue-card-text">{view.text}</p>
            <dl>
              {view.specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <MagButton href={`/contact?product=${view.slug}`} label="Get quotation" />
          </aside>
        </div>
      )}
    </div>
  );
}