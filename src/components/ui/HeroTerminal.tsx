"use client";

import { useEffect, useState } from "react";

const COMMANDS = [
  { cmd: 'dss27 init --campus "BIT Mesra" --dates "Jan 22-24"', out: "[OK] 3 days · 10+ tracks · ₹1L+ prize pool", color: "#d8ff00" },
  { cmd: "hackforge qualify --questions 50 --mode open-source", out: "[READY] 24h flagship build · ₹50K pool", color: "#3b5bd9" },
  { cmd: "coderscup seed --groups 4x10 --finals 1v1", out: "[LIVE] Top 8 bracket active", color: "#f5c518" },
  { cmd: "render-replicas prompt --limit 1h && relay --squad 3-5", out: "[OPEN] Registration slots active", color: "#e0492a" },
];

export default function HeroTerminal() {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    if (visibleCount >= COMMANDS.length) return;
    const id = window.setTimeout(() => setVisibleCount((c) => c + 1), 650);
    return () => window.clearTimeout(id);
  }, [visibleCount]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "#141412",
        border: "1px solid var(--line)",
        fontFamily: "var(--mono)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          background: "#242424",
          borderBottom: "1px solid var(--line)",
          fontSize: "11px",
          letterSpacing: "0.12em",
          color: "var(--muted)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <span style={{ width: "7px", height: "7px", background: "#e0492a", display: "inline-block" }} />
          <span style={{ width: "7px", height: "7px", background: "#f5c518", display: "inline-block" }} />
          <span style={{ width: "7px", height: "7px", background: "#d8ff00", display: "inline-block" }} />
          <span style={{ marginLeft: "8px" }}>DSS27 // LIVE PIPELINE</span>
        </div>
        <span style={{ color: "var(--lime)" }}>sds@bitmesra</span>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          padding: "20px",
          fontSize: "12px",
          lineHeight: 1.5,
        }}
      >
        {COMMANDS.slice(0, visibleCount).map((item) => (
          <div key={item.cmd} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <div style={{ color: "var(--ink)" }}>
              <span style={{ color: "var(--orange)", marginRight: "8px" }}>$</span>
              <span>{item.cmd}</span>
            </div>
            <div style={{ color: item.color, paddingLeft: "16px" }}>{item.out}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
