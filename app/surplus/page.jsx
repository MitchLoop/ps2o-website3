"use client";

import { useState } from "react";
import Link from "next/link";

const DEMO_URL = "https://surplusas-api-dev.fly.dev/demo";

const AGENTS = [
  { name: "Listing agent", desc: "Camera to marketplace-ready listing in under 2 seconds. Runs on-device with cloud fallback for low-confidence items." },
  { name: "Discovery agent", desc: "Semantic matching across 140+ languages. Interprets dietary constraints, proximity, and expiry urgency as first-class filters." },
  { name: "Commerce Bridge", desc: "Cross-language listing translation and content moderation. Preserves food-domain terminology and regulatory compliance." },
];

const PRICING_TIERS = [
  { tier: "Pilot", scale: "Under $10K monthly recovered GMV", rate: "5.0%" },
  { tier: "Growing", scale: "$10K to $100K monthly", rate: "4.0%" },
  { tier: "Scale", scale: "Over $100K monthly", rate: "3.0%" },
];

export default function SurplusASPage() {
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
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 72, paddingBottom: 16, borderBottom: "0.5px solid var(--ps2o-border-primary)" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <Link
            href="/"
            onMouseEnter={() => setHoveredLink("breadcrumb")}
            onMouseLeave={() => setHoveredLink(null)}
            style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 14, letterSpacing: "-0.01em", color: hoveredLink === "breadcrumb" ? "var(--ps2o-cyan)" : "var(--ps2o-text-subtle)", textDecoration: "none", cursor: "pointer", transition: "color 0.15s" }}
          >
            ← PS2O
          </Link>
          <span style={{ color: "var(--ps2o-text-whisper)" }}>/</span>
          <span style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 20, letterSpacing: "-0.02em" }}>SurplusAS</span>
        </div>
        <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, letterSpacing: "0.08em", color: "var(--ps2o-text-subtle)", textTransform: "uppercase" }}>
          SurplusAS Inc., PBC · 01 / 07
        </span>
      </header>

      <section style={{ maxWidth: 780, marginBottom: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--ps2o-green)" }} />
          <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ps2o-text-subtle)" }}>
            Live · Tampa Bay pilot · April 2026
          </span>
        </div>
        <h1 style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 300, fontSize: 52, lineHeight: 1.08, letterSpacing: "-0.025em", margin: "0 0 32px", color: "var(--ps2o-ink)" }}>
          Autonomous AI agents that recover revenue from food that would otherwise go to waste.
        </h1>
        <p style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 300, fontSize: 19, lineHeight: 1.65, color: "var(--ps2o-text-secondary)", margin: 0, maxWidth: 620, fontStyle: "italic" }}>
          SurplusAS is the first venture in the PS2O portfolio. It writes its own listings, prices its own inventory, and answers its own queries in any language the merchant prefers. It earns only when food is saved.
        </p>
      </section>

      <div style={{ display: "flex", gap: 24, marginBottom: 56, fontFamily: "var(--ps2o-font-mono)", fontSize: 11, color: "var(--ps2o-text-subtle)", letterSpacing: "0.04em" }}>
        <span>SDG 2 · Zero hunger</span>
        <span style={{ color: "var(--ps2o-text-whisper)" }}>·</span>
        <span>SDG 12 · Responsible consumption</span>
        <span style={{ color: "var(--ps2o-text-whisper)" }}>·</span>
        <span>SDG 13 · Climate action</span>
      </div>

      {/* Demo section */}
      <section style={{ marginBottom: 72 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20, paddingBottom: 12, borderBottom: "0.5px solid var(--ps2o-border-primary)" }}>
          <h2 style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 24, margin: 0, letterSpacing: "-0.015em" }}>
            Try the live merchant agent
          </h2>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredLink("demo-open")}
            onMouseLeave={() => setHoveredLink(null)}
            style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 12, fontWeight: 500, color: hoveredLink === "demo-open" ? "var(--ps2o-cyan)" : "var(--ps2o-text-muted)", textDecoration: "none", cursor: "pointer", transition: "color 0.15s" }}
          >
            Open demo in new window ↗
          </a>
        </div>

        <div style={{ display: "flex", gap: 48, alignItems: "flex-start", padding: "32px 0" }}>
          <div style={{ flexShrink: 0, position: "relative" }}>
            <div style={{ width: 280, height: 605, background: "#FAFAF8", borderRadius: 32, position: "relative", overflow: "hidden", boxShadow: "0 0 0 2px #333, 0 0 0 4px #1A1A1A, 0 20px 40px rgba(0,0,0,0.18)" }}>
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 110, height: 22, background: "#1A1A1A", borderRadius: "0 0 14px 14px", zIndex: 10 }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 22px 0", fontSize: 11, fontWeight: 600, color: "#1A1A1A", height: 36 }}>
                <span>9:41</span>
                <div style={{ display: "flex", gap: 4, alignItems: "center", fontSize: 9 }}>
                  <span>●●●</span><span>📶</span><span>100%</span>
                </div>
              </div>

              <div style={{ padding: "0 14px 14px", height: "calc(100% - 36px)", overflow: "hidden" }}>
                <div style={{ padding: "10px 0 14px" }}>
                  <p style={{ fontSize: 17, fontWeight: 700, color: "#1A1A1A", margin: 0, letterSpacing: "-0.3px" }}>SurplusAS</p>
                  <p style={{ fontSize: 10, color: "#6B6B6B", margin: "2px 0 0" }}>Merchant demo</p>
                </div>

                <div style={{ display: "flex", gap: 4, marginBottom: 14, background: "#F1EFE8", borderRadius: 8, padding: 3 }}>
                  <div style={{ flex: 1, padding: "5px 6px", background: "#FFFFFF", borderRadius: 6, fontSize: 9, fontWeight: 600, color: "#1A1A1A", textAlign: "center" }}>Listing</div>
                  <div style={{ flex: 1, padding: "5px 6px", fontSize: 9, color: "#6B6B6B", textAlign: "center" }}>Search</div>
                  <div style={{ flex: 1, padding: "5px 6px", fontSize: 9, color: "#6B6B6B", textAlign: "center" }}>Moderate</div>
                  <div style={{ flex: 1, padding: "5px 6px", fontSize: 9, color: "#6B6B6B", textAlign: "center" }}>Price</div>
                </div>

                <div style={{ marginBottom: 10 }}>
                  <p style={{ fontSize: 9, fontWeight: 600, color: "#1A1A1A", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.3px" }}>Food image</p>
                  <div style={{ border: "1.5px dashed #E8E8E4", borderRadius: 8, padding: "18px 12px", textAlign: "center", background: "#FFFFFF" }}>
                    <div style={{ fontSize: 22, marginBottom: 4 }}>📷</div>
                    <p style={{ fontSize: 10, color: "#6B6B6B", margin: 0 }}>Tap to upload</p>
                  </div>
                </div>

                <div style={{ marginBottom: 10 }}>
                  <p style={{ fontSize: 9, fontWeight: 600, color: "#1A1A1A", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.3px" }}>Merchant note</p>
                  <div style={{ background: "#FFFFFF", border: "1px solid #E8E8E4", borderRadius: 8, padding: "10px 12px", fontSize: 10, color: "#9C9C9C", lineHeight: 1.5, minHeight: 48 }}>
                    Closing in 30 mins, 20 croissants left...
                  </div>
                </div>

                <button style={{ width: "100%", padding: "12px", background: "#1B6B3A", color: "#FFFFFF", border: "none", borderRadius: 10, fontSize: 12, fontWeight: 600, letterSpacing: "0.2px", cursor: "pointer" }}>
                  Generate listing
                </button>

                <p style={{ fontSize: 9, color: "#9C9C9C", textAlign: "center", margin: "10px 0 0" }}>
                  Powered by Gemma 4 · on-device
                </p>
              </div>
            </div>

            <p style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ps2o-text-faint)", textAlign: "center", marginTop: 16, marginBottom: 0 }}>
              Preview mockup · surplusas-api-dev.fly.dev/demo
            </p>
          </div>

          <div style={{ flex: 1, paddingTop: 8 }}>
            <p style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 20, lineHeight: 1.5, color: "var(--ps2o-ink)", margin: "0 0 20px", letterSpacing: "-0.01em" }}>
              The agent reads a food photo and a short merchant note, and returns a complete, marketplace-ready listing.
            </p>
            <p style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 14, lineHeight: 1.7, color: "var(--ps2o-text-secondary)", margin: "0 0 20px" }}>
              Title, description, dietary tags, dynamic pricing, pickup window, food safety notes. All in under two seconds. All on the merchant&apos;s device. No dashboards, no training, no per-seat license.
            </p>
            <p style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 13, lineHeight: 1.65, color: "var(--ps2o-text-subtle)", margin: "0 0 24px", fontStyle: "italic" }}>
              Try any food photo. Add a merchant note if you have one. The agent handles the rest.
            </p>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredLink("demo-cta")}
              onMouseLeave={() => setHoveredLink(null)}
              style={{
                display: "inline-block",
                fontFamily: "var(--ps2o-font-body)",
                fontSize: 14,
                fontWeight: 500,
                color: hoveredLink === "demo-cta" ? "var(--ps2o-cyan)" : "var(--ps2o-ink)",
                textDecoration: "none",
                borderBottom: `1px solid ${hoveredLink === "demo-cta" ? "var(--ps2o-cyan)" : "var(--ps2o-ink)"}`,
                paddingBottom: 2,
                cursor: "pointer",
                transition: "color 0.15s, border-color 0.15s",
              }}
            >
              Try the live demo ↗
            </a>
          </div>
        </div>
      </section>

      {/* Three agents */}
      <section style={{ marginBottom: 64 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20, paddingBottom: 12, borderBottom: "0.5px solid var(--ps2o-border-primary)" }}>
          <h3 style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 22, margin: 0, letterSpacing: "-0.015em" }}>Three agents, one architecture</h3>
          <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ps2o-text-subtle)" }}>
            Shared food-domain intelligence
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0 }}>
          {AGENTS.map((a, i) => (
            <div key={a.name} style={{ padding: "24px 28px 24px 0", paddingLeft: i === 0 ? 0 : 28, borderRight: i < 2 ? "0.5px solid var(--ps2o-border-subtle)" : "none" }}>
              <p style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, color: "var(--ps2o-text-faint)", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 10px" }}>
                {`0${i + 1}`}
              </p>
              <h4 style={{ fontFamily: "var(--ps2o-font-display)", fontSize: 19, fontWeight: 400, letterSpacing: "-0.015em", margin: "0 0 10px", color: "var(--ps2o-ink)" }}>
                {a.name}
              </h4>
              <p style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 13, lineHeight: 1.65, color: "var(--ps2o-text-muted)", margin: 0 }}>
                {a.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it earns */}
      <section style={{ marginBottom: 64 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20, paddingBottom: 12, borderBottom: "0.5px solid var(--ps2o-border-primary)" }}>
          <h3 style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 22, margin: 0, letterSpacing: "-0.015em" }}>How it earns</h3>
          <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ps2o-text-subtle)" }}>
            Recovery fee only · no subscriptions
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 40, marginBottom: 36, alignItems: "start" }}>
          <div>
            <p style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ps2o-text-subtle)", margin: "0 0 8px" }}>
              Recovery fee
            </p>
            <p style={{ fontFamily: "var(--ps2o-font-display)", fontSize: 52, fontWeight: 300, letterSpacing: "-0.03em", margin: 0, lineHeight: 1, color: "var(--ps2o-ink)" }}>
              3 – 5<span style={{ fontSize: 34, marginLeft: 2, color: "var(--ps2o-text-subtle)" }}>%</span>
            </p>
            <p style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 12, color: "var(--ps2o-text-subtle)", margin: "10px 0 0" }}>
              of recovered sale value
            </p>
          </div>
          <p style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 300, fontSize: 18, lineHeight: 1.65, fontStyle: "italic", color: "var(--ps2o-text-secondary)", margin: 0 }}>
            SurplusAS earns a single percentage of every sale the agent recovers. Zero upfront cost. Zero subscriptions. The rate declines as partnership volume grows, rewarding scale on both sides.
          </p>
        </div>

        <div>
          {PRICING_TIERS.map((p, i) => (
            <div key={p.tier} style={{ display: "grid", gridTemplateColumns: "140px 1fr 120px", alignItems: "baseline", padding: "16px 0", borderBottom: i < PRICING_TIERS.length - 1 ? "0.5px dotted var(--ps2o-border-muted)" : "none" }}>
              <span style={{ fontFamily: "var(--ps2o-font-display)", fontSize: 17, fontWeight: 400, color: "var(--ps2o-ink)", letterSpacing: "-0.01em" }}>{p.tier}</span>
              <span style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 13, color: "var(--ps2o-text-muted)" }}>{p.scale}</span>
              <span style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 15, color: "var(--ps2o-ink)", fontWeight: 500, textAlign: "right" }}>{p.rate}</span>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: "var(--ps2o-font-body)", fontStyle: "italic", fontSize: 12, color: "var(--ps2o-text-subtle)", margin: "20px 0 0", lineHeight: 1.6 }}>
          Tier recomputed quarterly based on trailing recovered GMV. Partners graduate automatically, no renegotiation required.
        </p>
      </section>

      {/* Partners CTA */}
      <section style={{ marginBottom: 48 }}>
        <div style={{ border: "0.5px solid var(--ps2o-border-primary)", borderLeft: "2px solid var(--ps2o-amber)", background: "var(--ps2o-surface-accent)", padding: "28px 36px" }}>
          <p style={{ fontFamily: "var(--ps2o-font-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ps2o-amber)", margin: "0 0 12px", fontWeight: 500 }}>
            For deployment partners
          </p>
          <h3 style={{ fontFamily: "var(--ps2o-font-display)", fontWeight: 400, fontSize: 24, letterSpacing: "-0.015em", margin: "0 0 12px", color: "var(--ps2o-ink)" }}>
            Deploy SurplusAS at your site.
          </h3>
          <p style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 14, lineHeight: 1.65, color: "var(--ps2o-text-secondary)", margin: "0 0 18px", maxWidth: 560 }}>
            Pilot programs run 30 to 60 days. You provide access to inventory and marketplace integration. We deploy the agent. You pay only when it recovers food value.
          </p>
          <a
            onMouseEnter={() => setHoveredLink("pilot")}
            onMouseLeave={() => setHoveredLink(null)}
            href="mailto:pilots@ps2o.com"
            style={{ fontFamily: "var(--ps2o-font-body)", fontSize: 14, fontWeight: 500, color: hoveredLink === "pilot" ? "var(--ps2o-amber)" : "var(--ps2o-ink)", textDecoration: "none", borderBottom: `1px solid ${hoveredLink === "pilot" ? "var(--ps2o-amber)" : "var(--ps2o-ink)"}`, paddingBottom: 2, cursor: "pointer", transition: "color 0.15s, border-color 0.15s" }}
          >
            Request a pilot → pilots@ps2o.com
          </a>
        </div>
      </section>

      <footer style={{ paddingTop: 20, borderTop: "0.5px solid var(--ps2o-border-primary)" }}>
        <p style={{ fontFamily: "var(--ps2o-font-display)", fontStyle: "italic", fontSize: 14, color: "var(--ps2o-text-muted)", margin: "0 0 18px", maxWidth: 640, lineHeight: 1.6 }}>
          SurplusAS Inc., PBC is a subsidiary of PS2O Holdings LLC. Governed by the{" "}
          <a
            onMouseEnter={() => setHoveredLink("constitution-inline")}
            onMouseLeave={() => setHoveredLink(null)}
            style={{ color: hoveredLink === "constitution-inline" ? "var(--ps2o-cyan)" : "var(--ps2o-ink)", textDecoration: "none", borderBottom: "0.5px solid var(--ps2o-text-whisper)", paddingBottom: 1, cursor: "pointer", transition: "color 0.15s, border-color 0.15s", fontStyle: "italic" }}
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
            ps2o.com/surplus
          </span>
        </div>
      </footer>
    </main>
  );
}
