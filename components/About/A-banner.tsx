import Link from "next/link";
import MagButton from "../ui/MagButton";
import "./A-banner.css";

const facts = [
  ["20+", "Years in research and industry"],
  ["5", "Global technology partners"],
  ["13", "Analytical techniques"],
  ["3", "Regions served"],
];

export default function ABanner() {
  return (
    <section className="aboutbanner">
      <div className="aboutbanner-container">
        <nav className="aboutbanner-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <b>About us</b>
        </nav>

        <div className="aboutbanner-grid">
          <div className="aboutbanner-copy">
            <h1 className="aboutbanner-title">
              Advanced instrumentation, supported by <b>experienced people.</b>
            </h1>
            <p className="aboutbanner-lead">
              The PEAK analytical is the scientific unit of PEAK Synergy Corporation.
            </p>
            <p className="aboutbanner-text">
              Entrepreneurs and engineers with over two decades in scientific research and industry, bringing advanced instrumentation to laboratories and standing behind every installation.
            </p>
            <div className="aboutbanner-actions">
              <MagButton href="/contact" label="Contact our team" />
              <Link href="/products" className="aboutbanner-link">View catalogue</Link>
            </div>
          </div>

          <figure className="aboutbanner-media">
            <img src="/peak-img/pages/lab.jpg" alt="Laboratory at The PEAK analytical" />
            <figcaption>
              <b>Head office</b>
              <span>C-43, Sector 10, Noida, India</span>
            </figcaption>
          </figure>
        </div>

        <ul className="aboutbanner-facts">
          {facts.map(([value, label]) => (
            <li key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}