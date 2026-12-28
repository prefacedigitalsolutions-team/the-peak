"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import MagButton from "../ui/MagButton";
import "./In-banner.css";

const InFan = dynamic(() => import("./In-fan"), { ssr: false });

const solutions = [
  { id: "chillers", name: "Process chillers", text: "Temperature control for process and lab cooling." },
  { id: "cooling-towers", name: "Cooling towers", text: "Cooling solutions for industrial sites." },
  { id: "ups", name: "UPS systems", text: "Power backup for labs and industry." },
  { id: "xray", name: "Rapiscan X-ray", text: "X-ray screening systems." },
];

export default function InBanner() {
  const [boost, setBoost] = useState(false);

  return (
    <section className="indbanner">
      <div className="indbanner-split">
        <div className="indbanner-copy">
          <p className="indbanner-label">Industrial solutions</p>
          <h1 className="indbanner-title">
            <span><i>One-stop solutions</i></span>
            <span><i>for every <b>industrial</b></i></span>
            <span><i><b>need.</b></i></span>
          </h1>
          <p className="indbanner-text">Application-led selection, supply, installation and after-sales service from a single partner.</p>
          <div className="indbanner-actions">
            <MagButton href="/contact?interest=Industrial" label="Tell us your load" />
            <MagButton href="/products" label="View catalogue" tone="line" />
          </div>
        </div>

        <div className="indbanner-viewer">
          <InFan boost={boost} />
          <p className="indbanner-note">Hover a solution to speed up · Illustration</p>
        </div>
      </div>

      <div className="indbanner-tiles">
        {solutions.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="indbanner-tile"
            style={{ animationDelay: `${0.4 + i * 0.1}s` }}
            onPointerEnter={() => setBoost(true)}
            onPointerLeave={() => setBoost(false)}
          >
            <em>0{i + 1}</em>
            <h2>{item.name}</h2>
            <p>{item.text}</p>
          </a>
        ))}
      </div>
    </section>
  );
}