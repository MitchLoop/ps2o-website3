import { useState } from "react";

const PORTFOLIO = [
  { n: "01", name: "SurplusAS", domain: "Surplus food recovery", sdgs: "2 · 12 · 13", status: "live", statusLabel: "Live", linkable: true },
  { n: "02", name: "MaterialsAS", domain: "Construction materials", sdgs: "9 · 11 · 12", status: "dev", statusLabel: "In development" },
  { n: "03", name: "YieldAS", domain: "Smallholder harvest", sdgs: "1 · 2 · 13", status: "dev", statusLabel: "In development" },
  { n: "04", name: "GridEdgeAS", domain: "Distributed energy", sdgs: "7 · 9 · 13", status: "dev", statusLabel: "In development" },
  { n: "05", name: "MedRecoverAS", domain: "Medication surplus", sdgs: "3 · 10", status: "scoping", statusLabel: "In scoping" },
  { n: "06", name: "TextileAS", domain: "Garment recovery", sdgs: "5 · 8 · 12", status: "scoping", statusLabel: "In scoping" },
  { n: "07", name: "AquaAS", domain: "Water quality", sdgs: "3 · 6 · 11", status: "scoping", statusLabel: "In scoping" },
];

const STATUS_COLORS = {
  live: "#3B6D11",
  dev: "#BA7517",
  scoping: "rgba(26,26,24,0.3)",
};

// ═══════════════════════════════════════════════════
// FINAL CHARTER
// ═══════════════════════════════════════════════════
export default function PS2OCharter() {
  const [hoveredLink, setHoveredLink] = useState(null);

  const linkStyle = (key) => ({
    fontFamily: "'Inter', sans-serif",
    fontSize: 12,
    fontWeight: 500,
    color: hoveredLink === key ? "#136db7" : "rgba(26,26,24,0.65)",
    textDecoration: "none",
    cursor: "pointer",
    transition: "color 0.15s ease",
    borderBottom: hoveredLink === key ? "0.5px solid #136db7" : "0.5px solid transparent",
    paddingBottom: 1,
  });

  return (
    <div style={{ background: "#0F0F0E", minHeight: "100vh", padding: 24, fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", background: "#FAF8F3", borderRadius: 10, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}>
        <div style={{ background: "#FAF8F3", color: "#1A1A18", fontFamily: "'Inter', sans-serif", padding: "48px 80px 44px" }}>
          <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

          {/* Header */}
          <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 80, paddingBottom: 16, borderBottom: "0.5px solid rgba(26,26,24,0.15)" }}>
            <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 400, fontSize: 20, letterSpacing: "-0.02em" }}>PS2O</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.08em", color: "rgba(26,26,24,0.5)", textTransform: "uppercase" }}>
              Delaware Public Benefit Corporation
            </span>
          </header>

          {/* Hero */}
          <section style={{ maxWidth: 780, marginBottom: 72 }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(26,26,24,0.55)", margin: "0 0 28px" }}>
              Founded April 2026
            </p>
            <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 300, fontSize: 56, lineHeight: 1.08, letterSpacing: "-0.025em", margin: "0 0 32px", color: "#1A1A18" }}>
              Autonomous agent services for the world's hardest problems.
            </h1>
            <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300, fontSize: 19, lineHeight: 1.65, color: "rgba(26,26,24,0.78)", margin: 0, maxWidth: 620, fontStyle: "italic" }}>
              PS2O is a portfolio of autonomous AI agent services, each mapped to one or more UN Sustainable Development Goals. Every venture is outcome-aligned, mission-locked, and built to compound across decades.
            </p>
          </section>

          {/* Featured: SurplusAS */}
          <section style={{ maxWidth: 780, marginBottom: 64 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: STATUS_COLORS.live }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(26,26,24,0.55)" }}>
                Currently deploying
              </span>
            </div>
            <div style={{ border: "0.5px solid rgba(26,26,24,0.15)", borderLeft: "2px solid #136db7", background: "rgba(255,255,255,0.55)", padding: "32px 36px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 400, fontSize: 32, margin: 0, letterSpacing: "-0.02em" }}>SurplusAS</h2>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(26,26,24,0.45)" }}>01 / 07</span>
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(26,26,24,0.55)", margin: "0 0 18px" }}>
                Surplus food recovery · SDG 2 · 12 · 13
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.65, color: "rgba(26,26,24,0.82)", margin: "0 0 22px", maxWidth: 540 }}>
                Autonomous AI agents that recover revenue from food that would otherwise go to waste. Deployed across merchant partners, marketplaces, and grocery retailers.
              </p>
              <a style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, color: "#136db7", textDecoration: "none", borderBottom: "1px solid #136db7", paddingBottom: 2, cursor: "pointer" }}>
                Interact with the live agent →
              </a>
            </div>
          </section>

          {/* Portfolio register */}
          <section style={{ maxWidth: 780, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20, paddingBottom: 12, borderBottom: "0.5px solid rgba(26,26,24,0.15)" }}>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 400, fontSize: 22, margin: 0, letterSpacing: "-0.015em" }}>The portfolio</h3>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(26,26,24,0.5)" }}>
                Seven agent services · one architecture
              </span>
            </div>

            <div>
              {PORTFOLIO.map((v, i) => (
                <div
                  key={v.name}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "44px 180px 1fr 100px 140px",
                    alignItems: "center",
                    padding: "14px 0",
                    borderBottom: i < PORTFOLIO.length - 1 ? "0.5px dotted rgba(26,26,24,0.2)" : "none",
                    cursor: v.linkable ? "pointer" : "default",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={v.linkable ? (e) => e.currentTarget.style.background = "rgba(19,109,183,0.04)" : null}
                  onMouseLeave={v.linkable ? (e) => e.currentTarget.style.background = "transparent" : null}
                >
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(26,26,24,0.4)" }}>{v.n}</span>
                  <span style={{ fontFamily: "'Fraunces', serif", fontSize: 17, fontWeight: 400, color: v.linkable ? "#1A1A18" : "rgba(26,26,24,0.8)", letterSpacing: "-0.01em" }}>
                    {v.name}
                    {v.linkable && <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#136db7", marginLeft: 10 }}>↗</span>}
                  </span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(26,26,24,0.6)" }}>{v.domain}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(26,26,24,0.45)" }}>SDG {v.sdgs}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-end" }}>
                    <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: STATUS_COLORS[v.status] }} />
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.04em", textTransform: "uppercase", color: v.status === "scoping" ? "rgba(26,26,24,0.45)" : "rgba(26,26,24,0.7)" }}>
                      {v.statusLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ─── Governance footer (refined with 3 subtle links) ─── */}
          <footer style={{ paddingTop: 20, borderTop: "0.5px solid rgba(26,26,24,0.15)" }}>
            {/* Governance statement */}
            <p style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: 14, color: "rgba(26,26,24,0.68)", margin: "0 0 18px", maxWidth: 640, lineHeight: 1.6 }}>
              Governed by the{" "}
              <a
                onMouseEnter={() => setHoveredLink("constitution-inline")}
                onMouseLeave={() => setHoveredLink(null)}
                style={{
                  color: hoveredLink === "constitution-inline" ? "#136db7" : "#1A1A18",
                  textDecoration: "none",
                  borderBottom: "0.5px solid rgba(26,26,24,0.3)",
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

            {/* Utility link row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <a
                  onMouseEnter={() => setHoveredLink("constitution")}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={linkStyle("constitution")}
                >
                  Read the Constitution
                </a>
                <span style={{ fontSize: 10, color: "rgba(26,26,24,0.3)" }}>·</span>
                <a
                  onMouseEnter={() => setHoveredLink("charter")}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={linkStyle("charter")}
                >
                  Public benefit charter
                </a>
                <span style={{ fontSize: 10, color: "rgba(26,26,24,0.3)" }}>·</span>
                <a
                  onMouseEnter={() => setHoveredLink("contact")}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={linkStyle("contact")}
                  href="mailto:mitch@ps2o.com"
                >
                  mitch@ps2o.com
                </a>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "rgba(26,26,24,0.4)", letterSpacing: "0.08em" }}>
                ps2o.com
              </span>
            </div>
          </footer>
        </div>
      </div>

      <div style={{ maxWidth: 1080, margin: "16px auto 0", textAlign: "center" }}>
        <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", margin: 0, fontFamily: "'Inter', sans-serif" }}>
          Final Charter · hover the footer links to see treatment
        </p>
      </div>
    </div>
  );
}
