"use client";

import { useState } from "react";
import Link from "next/link";

const PORTFOLIO = [
  { n: "01", name: "SurplusAS", domain: "Surplus food recovery", sdgs: "2 · 12 · 13", status: "live", statusLabel: "Live", href: "/surplus" },
  { n: "02", name: "MaterialsAS", domain: "Construction materials", sdgs: "9 · 11 · 12", status: "dev", statusLabel: "In development" },
  { n: "03", name: "YieldAS", domain: "Smallholder harvest", sdgs: "1 · 2 · 13", status: "dev", statusLabel: "In development" },
  { n: "04", name: "GridEdgeAS", domain: "Distributed energy", sdgs: "7 · 9 · 13", status: "dev", statusLabel: "In development" },
  { n: "05", name: "MedRecoverAS", domain: "Medication surplus", sdgs: "3 · 10", status: "scoping", statusLabel: "In scoping" },
  { n: "06", name: "TextileAS", domain: "Garment recovery", sdgs: "5 · 8 · 12", status: "scoping", statusLabel: "In scoping" },
  { n: "07", name: "AquaAS", domain: "Water quality", sdgs: "3 · 6 · 11", status: "scoping", statusLabel: "In scoping" },
];

const STATUS_COLORS = {
  live: "var(--ps2o-green)",
  dev: "var(--ps2o-amber)",
  scoping: "var(--ps2o-text-whisper)",
};

export default function PS2OCharter() {
  const [hoveredLink, setHoveredLink] = useState(null);

  const utilityLinkStyle = (key) => ({
    fontFamily: "var(--ps2o-font-body)",
    fontSize: 12,
    fontWeight: 500,
    color: hoveredLink === key ? "var(--ps2o-cyan)" : "var(--ps2o-text-muted)",
    textDecoration: "none",
    cursor: "pointer",
    transition: "color 0.15s ease, border-color 0.15s ease",
    borderBottom: hoveredLink === key ? "0.5px solid var(--ps2o-cyan)" : "0.5px solid transparent",
    paddingBottom: 1,
  });

  return (
    <main
      style={{
        maxWidth: 1080,
        margin: "0 auto",
        padding: "48px 80px 44px",
        color: "var(--ps2o-ink)",
      }}
    >
      {/* Header */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 80, paddingBottom: 16, borderBottom: "0.5px solid var(--ps2o-border-primary)" }}>
        <span style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 20, letterSpacing: "-0.02em" }}>PS2O</span>
        <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, letterSpacing: "0.08em", color: "var(--ps2o-text-subtle)", textTransform: "uppercase" }}>
          Delaware Public Benefit Corporation
        </span>
      </header>

      {/* Hero */}
      <section style={{ maxWidth: 780, marginBottom: 72 }}>
        <p style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ps2o-text-subtle)", margin: "0 0 28px" }}>
          Founded April 2026
        </p>
        <h1 style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 300, fontSize: 56, lineHeight: 1.08, letterSpacing: "-0.025em", margin: "0 0 32px", color: "var(--ps2o-ink)" }}>
          Autonomous agent services for the world&apos;s hardest problems.
        </h1>
        <p style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 300, fontSize: 19, lineHeight: 1.65, color: "var(--ps2o-text-secondary)", margin: 0, maxWidth: 620, fontStyle: "italic" }}>
          PS2O is a portfolio of autonomous AI agent services, each mapped to one or more UN Sustainable Development Goals. Every venture is outcome-aligned, mission-locked, and built to compound across decades.
        </p>
      </section>

      {/* Featured: SurplusAS */}
      <section style={{ maxWidth: 780, marginBottom: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: STATUS_COLORS.live }} />
          <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ps2o-text-subtle)" }}>
            Currently deploying
          </span>
        </div>
        <div style={{ border: "0.5px solid var(--ps2o-border-primary)", borderLeft: "2px solid var(--ps2o-cyan)", background: "var(--ps2o-surface-accent)", padding: "32px 36px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
            <h2 style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 32, margin: 0, letterSpacing: "-0.02em" }}>SurplusAS</h2>
            <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 11, color: "var(--ps2o-text-faint)" }}>01 / 07</span>
          </div>
          <p style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 13, color: "var(--ps2o-text-subtle)", margin: "0 0 18px" }}>
            Surplus food recovery · SDG 2 · 12 · 13
          </p>
          <p style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 15, lineHeight: 1.65, color: "var(--ps2o-text-primary)", margin: "0 0 22px", maxWidth: 540 }}>
            Autonomous AI agents that recover revenue from food that would otherwise go to waste. Deployed across merchant partners, marketplaces, and grocery retailers.
          </p>
          <Link
            href="/surplus"
            style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 14, fontWeight: 500, color: "var(--ps2o-cyan)", textDecoration: "none", borderBottom: "1px solid var(--ps2o-cyan)", paddingBottom: 2, cursor: "pointer" }}
          >
            Interact with the live agent →
          </Link>
        </div>
      </section>

      {/* Portfolio register */}
      <section style={{ maxWidth: 780, marginBottom: 56 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20, paddingBottom: 12, borderBottom: "0.5px solid var(--ps2o-border-primary)" }}>
          <h3 style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 22, margin: 0, letterSpacing: "-0.015em" }}>The portfolio</h3>
          <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ps2o-text-subtle)" }}>
            Seven agent services · one architecture
          </span>
        </div>

        <div>
          {PORTFOLIO.map((v, i) => {
            const rowStyle = {
              display: "grid",
              gridTemplateColumns: "44px 180px 1fr 100px 140px",
              alignItems: "center",
              padding: "14px 0",
              borderBottom: i < PORTFOLIO.length - 1 ? "0.5px dotted var(--ps2o-border-muted)" : "none",
              cursor: v.href ? "pointer" : "default",
              transition: "background 0.15s",
              textDecoration: "none",
              color: "inherit",
            };

            const rowContent = (
              <>
                <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 11, color: "var(--ps2o-text-faint)" }}>{v.n}</span>
                <span style={{ fontFamily: "var(--ps2o-font-display)", fontSize: 17, fontWeight: 400, color: v.href ? "var(--ps2o-ink)" : "var(--ps2o-text-secondary)", letterSpacing: "-0.01em" }}>
                  {v.name}
                  {v.href && <span style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 12, color: "var(--ps2o-cyan)", marginLeft: 10 }}>↗</span>}
                </span>
                <span style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 13, color: "var(--ps2o-text-muted)" }}>{v.domain}</span>
                <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 11, color: "var(--ps2o-text-faint)" }}>SDG {v.sdgs}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-end" }}>
                  <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: STATUS_COLORS[v.status] }} />
                  <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, letterSpacing: "0.04em", textTransform: "uppercase", color: v.status === "scoping" ? "var(--ps2o-text-faint)" : "var(--ps2o-text-muted)" }}>
                    {v.statusLabel}
                  </span>
                </div>
              </>
            );

            if (v.href) {
              return (
                <Link
                  key={v.name}
                  href={v.href}
                  style={rowStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(19,109,183,0.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  {rowContent}
                </Link>
              );
            }

            return (
              <div key={v.name} style={rowStyle}>
                {rowContent}
              </div>
            );
          })}
        </div>
      </section>

      {/* Governance footer */}
      <footer style={{ paddingTop: 20, borderTop: "0.5px solid var(--ps2o-border-primary)" }}>
        <p style={{ fontFamily: "var(--ps2o-font-display)", fontStyle: "italic", fontSize: 14, color: "var(--ps2o-text-muted)", margin: "0 0 18px", maxWidth: 640, lineHeight: 1.6 }}>
          Governed by the{" "}
          <a
            onMouseEnter={() => setHoveredLink("constitution-inline")}
            onMouseLeave={() => setHoveredLink(null)}
            style={{
              color: hoveredLink === "constitution-inline" ? "var(--ps2o-cyan)" : "var(--ps2o-ink)",
              textDecoration: "none",
              borderBottom: "0.5px solid var(--ps2o-text-whisper)",
              paddingBottom: 1,
              cursor: "pointer",
              transition: "color 0.15s, border-color 0.15s",
              fontStyle: "italic",
            }}
          >
            PS2O Constitution
          </a>
          . Profits recycled on a 40 / 40 / 20 rule. Never distributed.
        </p>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <a onMouseEnter={() => setHoveredLink("constitution")} onMouseLeave={() => setHoveredLink(null)} style={utilityLinkStyle("constitution")}>
              Read the Constitution
            </a>
            <span style={{ fontSize: 10, color: "var(--ps2o-text-whisper)" }}>·</span>
            <a onMouseEnter={() => setHoveredLink("charter")} onMouseLeave={() => setHoveredLink(null)} style={utilityLinkStyle("charter")}>
              Public benefit charter
            </a>
            <span style={{ fontSize: 10, color: "var(--ps2o-text-whisper)" }}>·</span>
            <a
              onMouseEnter={() => setHoveredLink("contact")}
              onMouseLeave={() => setHoveredLink(null)}
              style={utilityLinkStyle("contact")}
              href="mailto:mitch@ps2o.com"
            >
              mitch@ps2o.com
            </a>
          </div>
          <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, color: "var(--ps2o-text-faint)", letterSpacing: "0.08em" }}>
            ps2o.com
          </span>
        </div>
      </footer>
    </main>
  );
}
