"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent, type PointerEvent } from "react";
import MagButton from "@/components/ui/MagButton";
import "./Contact.css";

const ContactGlobe = dynamic(() => import("./ContactGlobe"), { ssr: false });

const EMAIL = "thepeakanalytical@outlook.com";
const MAP = "C-43+Sector+10+Noida+201301";

const interests = [
  "FLIM",
  "Multiphoton",
  "Nano flow cytometry",
  "Optical tweezers",
  "Bioprinting",
  "iLAB analysis",
  "Industrial",
  "Rapiscan X-ray",
  "Training",
  "Consultancy",
];

const details = [
  { label: "Call us", value: "+91 7217 88 7217", href: "tel:+917217887217" },
  { label: "Write to us", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: "Head office",
    value: "C-43, Sector-10, Noida 201301 (U.P.), India",
    href: `https://www.google.com/maps/search/?api=1&query=${MAP}`,
  },
];

const steps = [
  { title: "Share your requirement", text: "Tell us about your research goals, samples, instrument or training need." },
  { title: "Talk to a specialist", text: "An application specialist gets back to you to understand the details." },
  { title: "Receive your quotation", text: "We suggest suitable specifications and send a quotation by email." },
];

const faqs = [
  { q: "Which regions do you serve?", a: "India, the Middle East and South-East Asia, with a presence in India and Ireland." },
  { q: "Do you provide installation and training?", a: "Yes. Trained engineers handle installation and commissioning, followed by instrument and application training." },
  { q: "Can I send samples for analysis?", a: "Yes, through iLAB. Share your requirement, receive the charges, send your samples and get your data." },
  { q: "Do you offer support after installation?", a: "Ongoing service and application support is available for the life of the instrument." },
];

const moveButton = (e: PointerEvent<HTMLButtonElement>) => {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);
  el.style.translate = `${(x - r.width / 2) * 0.22}px ${(y - r.height / 2) * 0.35}px`;
};

const resetButton = (e: PointerEvent<HTMLButtonElement>) => {
  e.currentTarget.style.translate = "0px 0px";
};

function MagLabel({ label }: { label: string }) {
  return (
    <>
      <span className="mag-ink" />
      <span className="mag-text" aria-hidden="true">
        {label.split("").map((c, i) => (
          <span key={i} data-c={c === " " ? "\u00a0" : c} style={{ transitionDelay: `${i * 0.018}s` }}>
            {c === " " ? "\u00a0" : c}
          </span>
        ))}
      </span>
      <span className="mag-dots" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
    </>
  );
}

function ContactContent() {
  const searchParams = useSearchParams();
  const product = searchParams.get("product");
  const interest = searchParams.get("interest");

  const [selected, setSelected] = useState<string[]>(() =>
    interest && interests.includes(interest) ? [interest] : []
  );
  const [message, setMessage] = useState<string>(() =>
    product ? `I would like a quotation for: ${product.replaceAll("-", " ")}` : ""
  );
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState(0);

  const toggle = (item: string) =>
    setSelected((list) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Organisation: ${data.get("organisation")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "-"}`,
      `Interested in: ${selected.join(", ") || "-"}`,
      "",
      message,
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="contact-root">
      <section className="contact-hero">
        <div className="contact-container contact-hero-grid">
          <div className="contact-hero-copy">
            <nav className="contact-breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <b>Contact</b>
            </nav>
            <h1 className="contact-title">
              Let us talk about your <b>research.</b>
            </h1>
            <p className="contact-intro">
              Instruments, sample analysis, training or lab setup. One team in Noida, serving India, the Middle East and South-East Asia.
            </p>
            <MagButton href="#enquiry" label="Send an enquiry" tone="solid" className="contact-jump" />
          </div>
          <div className="contact-globe-box">
            <ContactGlobe />
            <p className="contact-globe-legend">
              <span><i className="is-red" />Head office</span>
              <span><i />Regions and partners</span>
            </p>
          </div>
        </div>
      </section>

      <section id="enquiry" className="contact-main">
        <div className="contact-container contact-panel">
          <aside className="contact-info">
            <h2>Contact details</h2>
            <p>Reach us directly or use the form.</p>
            <ul>
              {details.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target={item.label === "Head office" ? "_blank" : undefined} rel="noreferrer">
                    <span>{item.label}</span>
                    <b>{item.value}</b>
                  </a>
                </li>
              ))}
            </ul>
            <div className="contact-careers">
              <h3>Careers</h3>
              <p>Science graduates (B.Sc. Hons. / M.Sc.) can share their CV.</p>
              <a href={`mailto:${EMAIL}?subject=Job%20application`}>Send your CV →</a>
            </div>
          </aside>

          <form className="contact-form" onSubmit={submit}>
            <h2>Send an enquiry</h2>
            <div className="contact-fields">
              <label className="contact-field">
                <span>Full name *</span>
                <input name="name" autoComplete="name" required />
              </label>
              <label className="contact-field">
                <span>Organisation *</span>
                <input name="organisation" autoComplete="organization" required />
              </label>
              <label className="contact-field">
                <span>Work email *</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label className="contact-field">
                <span>Phone</span>
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
            </div>

            <p className="contact-question">I am interested in</p>
            <div className="contact-chips">
              {interests.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`contact-chip ${selected.includes(item) ? "is-active" : ""}`}
                  aria-pressed={selected.includes(item)}
                  onClick={() => toggle(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <label className="contact-field">
              <span>Your requirement *</span>
              <textarea
                rows={5}
                maxLength={1000}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <small>{message.length} / 1000</small>
            </label>

            <div className="contact-form-footer">
              <p role="status">
                {sent
                  ? "Your email app should open. Press send there to deliver the enquiry."
                  : "Your details are used only to respond to this enquiry."}
              </p>
              <button
                type="submit"
                className="mag mag-cyan contact-submit"
                onPointerMove={moveButton}
                onPointerLeave={resetButton}
                aria-label="Send enquiry"
              >
                <MagLabel label="Send enquiry" />
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="contact-process">
        <div className="contact-container">
          <p className="contact-label">What happens next</p>
          <ol>
            {steps.map((step, i) => (
              <li key={step.title}>
                <em>0{i + 1}</em>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contact-help">
        <div className="contact-container contact-help-grid">
          <div>
            <p className="contact-label">Common questions</p>
            {faqs.map((faq, i) => (
              <div key={faq.q} className={`contact-faq ${open === i ? "is-open" : ""}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  {faq.q}
                  <i />
                </button>
                <div className="contact-faq-answer">
                  <div>
                    <p>{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <iframe
            className="contact-map"
            title="Office location"
            loading="lazy"
            src={`https://www.google.com/maps?q=${MAP}&output=embed`}
          />
        </div>
      </section>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={null}>
      <ContactContent />
    </Suspense>
  );
}