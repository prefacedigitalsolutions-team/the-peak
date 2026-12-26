"use client";

import Link from "next/link";
import { type PointerEvent } from "react";
import "./MagButton.css";

type Props = { href: string; label: string; tone?: "solid" | "line"; className?: string };

export default function MagButton({ href, label, tone = "solid", className = "" }: Props) {
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    el.style.translate = `${(x - r.width / 2) * 0.22}px ${(y - r.height / 2) * 0.35}px`;
  };

  return (
    <Link
      href={href}
      className={`mag mag-${tone} ${className}`}
      onPointerMove={move}
      onPointerLeave={(e) => {
        e.currentTarget.style.translate = "0px 0px";
      }}
      aria-label={label}
    >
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
    </Link>
  );
}