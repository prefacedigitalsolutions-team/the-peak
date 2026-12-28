"use client";

import dynamic from "next/dynamic";
import MagButton from "../ui/MagButton";
import "./I-banner.css";

const ICrystal = dynamic(() => import("./I-crystal"), { ssr: false });

const techniques = ["FESEM", "SPM", "Optical microscopy", "XRD", "XRF", "VSM", "Raman and PL", "ICP-OES", "UV-Vis", "DLS", "TGA/DSC"];

export default function IBanner() {
  return (
    <section className="ilabbanner">
      <div className="ilabbanner-container ilabbanner-main">
        <div className="ilabbanner-copy">
          <p className="ilabbanner-label">iLAB analytical services</p>
          <h1 className="ilabbanner-title">
            <span><i>Laboratory facilities</i></span>
            <span><i>for <b>scientific</b> and</i></span>
            <span><i>industrial research.</i></span>
          </h1>
          <p className="ilabbanner-text">Send your samples and get your data: microscopy, spectroscopy, structural and thermal analysis.</p>
          <div className="ilabbanner-actions">
            <MagButton href="/contact?interest=iLAB%20analysis" label="Send your samples" />
            <MagButton href="#ilab-process" label="How it works" tone="line" />
          </div>
        </div>

        <div className="ilabbanner-viewer">
          <ICrystal />
          <p className="ilabbanner-status"><i /> Sample scan</p>
          <p className="ilabbanner-note">Drag to rotate · Illustration</p>
        </div>
      </div>

      <div className="ilabbanner-marquee" aria-label="Techniques">
        <div>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {techniques.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}