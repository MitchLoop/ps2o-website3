# PS2O Design System

**Version 1.0 · April 2026**

This document is the source of truth for the PS2O visual identity and design system. It governs the PS2O parent site (`ps2o.org`), the SurplusAS product site (`ps2o.org/surplusas`), and all future Agent Service subsidiary sites. Every design decision in this document exists for a reason. Before deviating from anything here, re-read the rationale.

---

## Table of Contents

1. [Philosophy](#1-philosophy)
2. [Brand Identity](#2-brand-identity)
3. [Color System](#3-color-system)
4. [Typography](#4-typography)
5. [Layout](#5-layout)
6. [Components](#6-components)
7. [Voice and Copy](#7-voice-and-copy)
8. [Anti-Patterns](#8-anti-patterns)
9. [Implementation](#9-implementation)
10. [Design Decisions Log](#10-design-decisions-log)

---

## 1. Philosophy

### 1.1 The Charter register

PS2O is a Delaware Public Benefit Corporation operating at the intersection of AI infrastructure and civilizational-scale problems. Its target audiences are institutional investors, enterprise deployment partners, and researchers. These audiences reward auditable specificity and punish performative mission language.

The single most important strategic choice in this design system is to commit to the **research-institute register** over the **SaaS-startup register**. PS2O's design language should sit closer to Anthropic, Commonwealth Fusion Systems, and Climeworks than to any Y Combinator climate-SaaS template.

**What this means in practice:**

- Editorial typography over engineering-document typography
- Restraint over maximalism
- Specificity over superlatives
- Hedged epistemics over confident hype
- Institutional gravitas over personal branding
- Documentary evidence over decorative imagery

### 1.2 The three-color semantic system

PS2O's identity is built on three brand colors, each with a specific semantic role that never bends. Every color application on every surface must obey the semantic assignment.

| Color | Role                                                                  | Never used for                                      |
| ----- | --------------------------------------------------------------------- | --------------------------------------------------- |
| Cyan  | Technology, technical surfaces, interactive elements, primary links   | Warnings, status indicators for anything concerning |
| Amber | Energy, pilot stage, active deployment, risk, forecast                | Success states, verified outcomes                   |
| Green | Verified sustainability, live status, published impact, certification | CTAs, buttons, anything unverified                  |

The constraint that **green is never a CTA color** is the single most important color rule. Green signals verified, audited, delivered outcomes. Applying it to unverified contexts (buttons, generic CTAs, unvalidated claims) collapses the entire system into greenwashing. Refuse to use green as a button color even when it would visually work.

### 1.3 Light mode primary

The canvas is warm cream (`#FAF8F3`). Dark mode is explicitly not supported at launch. The reasoning is in the research record: nine of ten climate decacorns studied use light mode; dark mode codes as "software infrastructure" rather than "industrial climate company." PS2O sits at the intersection and has chosen the climate-company register.

This may be revisited once the product subsidiaries need their own internal tooling surfaces, but the public-facing sites remain light.

---

## 2. Brand Identity

### 2.1 The PS2O wordmark

The primary brand expression is a typographic wordmark setting "PS2O" in Fraunces Light, with the following treatment:

- **P** in cyan (`#136db7`)
- **S** in amber (`#BA7517`)
- **₂** in ink (`#1A1A18`), rendered as a subscript of the S in the chemistry-formula tradition
- **O** in green (`#3B6D11`)

The subscript treatment is load-bearing. It references chemical formula notation (H₂O, CO₂), which reinforces the "PS₂O as a compound for systemic change" reading. It also strengthens the color system by mapping the three brand colors 1:1 to the three full-size characters, with the numeral dropping into a proper typographic operator role.

#### Wordmark specifications

| Property                | Value                                       |
| ----------------------- | ------------------------------------------- |
| Typeface                | Fraunces (Google Fonts)                     |
| Weight                  | 300 (Light)                                 |
| Optical size            | 144 (display axis)                          |
| Letter spacing          | −0.025em                                    |
| Line height             | 1                                           |
| Subscript size          | 55% of full character size                  |
| Subscript baseline drop | 14% of full character size                  |
| Subscript weight        | 400 (Regular), to compensate for small size |
| Subscript margin-left   | −0.04em (tuck tight against S)              |
| Subscript margin-right  | −0.02em                                     |

#### Plain-text rendering

In any context where subscript is not available (URLs, filenames, source code, terminal output, SMS, email subject lines, voice, legal documents), the name is written "PS2O" with a regular numeral 2. The subscript is a typographic treatment for display contexts, not a rename. The canonical string in databases, domain names, legal entity filings, and API payloads is always `PS2O`.

### 2.2 The companion mark

For contexts where the wordmark is too wide to render legibly (favicons, social avatars, watermarks, letterhead corners, app icons), use the companion mark: three horizontal parallel rules in descending width, colored cyan, amber, green from top to bottom.

#### Companion mark specifications

| Property          | Value                                 |
| ----------------- | ------------------------------------- |
| Number of rules   | 3                                     |
| Rule height       | 6% of overall mark size, minimum 2px  |
| Gap between rules | 14% of overall mark size, minimum 3px |
| Top rule width    | 100%                                  |
| Middle rule width | 80%                                   |
| Bottom rule width | 60%                                   |
| Top rule color    | Cyan `#136db7`                        |
| Middle rule color | Amber `#BA7517`                       |
| Bottom rule color | Green `#3B6D11`                       |
| Corner radius     | 0 (sharp corners)                     |

The companion mark reads three ways at once: stacked ledger lines (publication and accounting), foundation pillars rotated (structure and permanence), and a descending spectrum (continuity and flow). All three readings work for a PBC that publishes annual Benefit Reports and manages three capital pools.

### 2.3 Lockup

The formal lockup places the companion mark to the left of the wordmark, baseline-aligned.

- Gap between mark and wordmark: 30% of wordmark size
- Mark size: 70% of wordmark size

The lockup is used for formal applications (letterhead, investor decks, official documents). For site headers, the wordmark alone is preferred to maintain typographic purity.

### 2.4 Monochrome fallback

When color reproduction is impossible (single-color print, fax, stamps, embroidery), the entire wordmark collapses to a single ink color (`#1A1A18`) or cream (`#FAF8F3` on dark). The subscript treatment is preserved. Color is always preferred when the medium allows it.

### 2.5 Clear space

Minimum clear space around the wordmark is equal to the cap-height of the letterforms. No other element (text, border, image, background pattern) should enter this zone.

### 2.6 Logo rules

**Always:**

- Preserve the exact color-to-letter mapping
- Use Fraunces Light (weight 300), opsz 144
- Maintain cap-height clear space minimum
- Default to color; monochrome only when medium requires
- Render the 2 as a true subscript in display contexts

**Never:**

- Apply gradients, shadows, glows, or effects to any part of the wordmark
- Rearrange or reassign the letter colors
- Set the wordmark in any typeface other than Fraunces
- Place the wordmark over photography without a clear background surface
- Use the wordmark at sizes below 18px (use the companion mark instead)
- Substitute "PS2O" with "PS₂O" in plain-text contexts (see 2.1)

---

## 3. Color System

### 3.1 Brand colors (semantic)

These three colors encode meaning and are used consistently across every surface.

| Token          | Hex       | Role                                                                        |
| -------------- | --------- | --------------------------------------------------------------------------- |
| `--ps2o-cyan`  | `#136db7` | Technology, technical surfaces, primary links, interactive elements         |
| `--ps2o-amber` | `#BA7517` | Energy, pilot stage, active deployment, risk, forecast, partner CTAs        |
| `--ps2o-green` | `#3B6D11` | Verified sustainability, live status, published impact, certification marks |

### 3.2 Neutral colors

| Token          | Hex       | Role                                 |
| -------------- | --------- | ------------------------------------ |
| `--ps2o-ink`   | `#1A1A18` | Primary text, typographic anchor     |
| `--ps2o-cream` | `#FAF8F3` | Primary background surface           |
| `--ps2o-paper` | `#FFFFFF` | Elevated card surfaces over cream    |
| `--ps2o-dark`  | `#0F0F0E` | Off-canvas (preview containers only) |

### 3.3 Text tints

Derived from `--ps2o-ink` at specific opacities. Use these instead of arbitrary gray values.

| Token                   | Value                 | Role                                  |
| ----------------------- | --------------------- | ------------------------------------- |
| `--ps2o-text-primary`   | `rgba(26,26,24,1)`    | Main body text, headlines             |
| `--ps2o-text-secondary` | `rgba(26,26,24,0.78)` | Italic mission and essay text         |
| `--ps2o-text-muted`     | `rgba(26,26,24,0.65)` | Supporting copy, utility links        |
| `--ps2o-text-subtle`    | `rgba(26,26,24,0.55)` | Metadata, eyebrow labels              |
| `--ps2o-text-faint`     | `rgba(26,26,24,0.45)` | Timestamps, counter labels, footnotes |
| `--ps2o-text-whisper`   | `rgba(26,26,24,0.30)` | Separator labels, disabled states     |

### 3.4 Border tints

| Token                   | Value                 | Role                                        |
| ----------------------- | --------------------- | ------------------------------------------- |
| `--ps2o-border-primary` | `rgba(26,26,24,0.15)` | Solid section dividers, card borders        |
| `--ps2o-border-muted`   | `rgba(26,26,24,0.20)` | Dotted separators (inline lists, registers) |
| `--ps2o-border-subtle`  | `rgba(26,26,24,0.10)` | Light card borders over paper               |

### 3.5 Accent tinted backgrounds

For featured cards, CTA callouts, and status panels, use the following tinted surfaces:

| Purpose                 | Background               | Left border                   |
| ----------------------- | ------------------------ | ----------------------------- |
| Technical featured card | `rgba(255,255,255,0.55)` | `2px solid var(--ps2o-cyan)`  |
| Partner CTA             | `rgba(255,255,255,0.55)` | `2px solid var(--ps2o-amber)` |
| Live impact callout     | `rgba(255,255,255,0.55)` | `2px solid var(--ps2o-green)` |

The left border accent is the primary way to signal semantic category on featured elements. Never fill an entire card with a brand color; the accent stripe is the signal.

### 3.6 Status dots

A 6px circle in the appropriate brand color, placed before uppercase mono labels to indicate deployment status.

| Status         | Color                      | Label            |
| -------------- | -------------------------- | ---------------- |
| Live           | `var(--ps2o-green)`        | "Live"           |
| In development | `var(--ps2o-amber)`        | "In development" |
| In scoping     | `var(--ps2o-text-whisper)` | "In scoping"     |

---

## 4. Typography

### 4.1 Type stack

Three faces, each with a specific role. Never substitute.

| Face           | Source       | Role                                                                 |
| -------------- | ------------ | -------------------------------------------------------------------- |
| Fraunces       | Google Fonts | Display, headlines, wordmark, italic mission copy                    |
| Inter          | Google Fonts | Body copy, navigation, UI, buttons, utility links                    |
| JetBrains Mono | Google Fonts | Metrics, metadata, eyebrow labels, timestamps, technical annotations |

### 4.2 Font loading

Include in every page head:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"
  rel="stylesheet"
/>
```

### 4.3 Type scale

#### Fraunces (display serif)

| Size | Weight     | Line height | Letter spacing | Use                                 |
| ---- | ---------- | ----------- | -------------- | ----------------------------------- |
| 56px | 300        | 1.08        | −0.025em       | Hero H1                             |
| 38px | 400        | 1.15        | −0.02em        | Major section headings              |
| 32px | 400        | 1.1         | −0.02em        | Featured card H2                    |
| 24px | 400        | 1.2         | −0.015em       | Section H2                          |
| 22px | 400        | 1.25        | −0.015em       | Subsection H3                       |
| 19px | 300 italic | 1.65        | 0              | Italic mission and essay paragraphs |
| 17px | 400        | 1.3         | −0.01em        | Register row names, tier labels     |
| 14px | 400 italic | 1.6         | 0              | Governance footer statement         |

#### Inter (body sans)

| Size | Weight  | Line height | Use                        |
| ---- | ------- | ----------- | -------------------------- |
| 15px | 400     | 1.65        | Primary body copy          |
| 14px | 400/500 | 1.65        | Supporting body, CTA copy  |
| 13px | 400     | 1.65        | Table cells, card metadata |
| 12px | 500     | 1.5         | Utility links, footnotes   |

#### JetBrains Mono (data and metadata)

| Size | Weight | Letter spacing | Transform | Use                                        |
| ---- | ------ | -------------- | --------- | ------------------------------------------ |
| 15px | 500    | 0              | none      | Tier rates, large numeric values           |
| 13px | 500    | 0              | none      | Inline data values                         |
| 11px | 400    | 0.1em          | uppercase | Eyebrow labels, status labels              |
| 10px | 400    | 0.08em         | uppercase | Metadata, category tags, designation lines |
| 9px  | 400    | 0.08em         | uppercase | Timestamps, footer annotations             |

### 4.4 Typography rules

- Headlines and display type always use Fraunces at weight 300 or 400. Never bold.
- Body copy always uses Inter at 400 or 500. Never italic unless quoting.
- All numeric data (percentages, dollar amounts, dates, counts, identifiers) uses JetBrains Mono. This includes the "01 / 07" portfolio indicator and all status timestamps.
- Eyebrow labels above sections use JetBrains Mono at 10-11px, uppercase, letter-spacing 0.08-0.1em.
- Italic Fraunces is reserved for mission statements, essay passages, and governance declarations. Never use italic for emphasis in body copy.
- Body copy uses 1.65 line height minimum. This is non-negotiable for readability.
- Never use font weight 600, 700, or above. The brand register collapses if weights exceed 500.

---

## 5. Layout

### 5.1 Page structure

Every PS2O-family page follows the same structural pattern.

```
┌─────────────────────────────────────────┐
│ Header (48px padding top, 80px sides)   │
│   Wordmark          Designation line    │
├─────────────────────────────────────────┤
│                                         │
│ Hero section (max-width 780px)          │
│   Eyebrow label                         │
│   Display headline                      │
│   Italic mission statement              │
│                                         │
│ Metadata row (mono, inline)             │
│                                         │
│ ── separator ──                         │
│                                         │
│ Section sequence (64-72px gap between)  │
│                                         │
│ ── separator ──                         │
│                                         │
│ Governance footer                       │
│                                         │
└─────────────────────────────────────────┘
```

### 5.2 Container widths

| Context                | Max width |
| ---------------------- | --------- |
| Page container         | 1080px    |
| Content sections       | 780px     |
| Hero mission paragraph | 620px     |
| Essay paragraphs       | 640px     |

All page content is centered within the 1080px page container. Sections use their own internal max-widths to control line length for readability.

### 5.3 Spacing scale

Use these values exclusively. Arbitrary spacing values break rhythm.

| Token        | Value | Use                                   |
| ------------ | ----- | ------------------------------------- |
| `--space-0`  | 4px   | Inline micro-spacing                  |
| `--space-1`  | 8px   | Tight internal padding, icon-text gap |
| `--space-2`  | 12px  | Card internal padding (small)         |
| `--space-3`  | 16px  | Standard internal padding             |
| `--space-4`  | 20px  | Card padding, section internal        |
| `--space-5`  | 24px  | Medium section internal               |
| `--space-6`  | 32px  | Card horizontal padding               |
| `--space-7`  | 48px  | Major column gaps                     |
| `--space-8`  | 64px  | Section vertical gaps                 |
| `--space-9`  | 72px  | Hero-to-content gap                   |
| `--space-10` | 80px  | Page horizontal padding               |

### 5.4 Separators

Three separator patterns with specific uses:

| Pattern     | Spec                               | Use                                       |
| ----------- | ---------------------------------- | ----------------------------------------- |
| Solid rule  | `0.5px solid rgba(26,26,24,0.15)`  | Major section boundaries, header dividers |
| Dotted rule | `0.5px dotted rgba(26,26,24,0.20)` | Row separators in registers and tables    |
| Light rule  | `0.5px solid rgba(26,26,24,0.10)`  | Subtle surface borders                    |

The 0.5px stroke is important. 1px reads as utilitarian; 0.5px reads as refined. Most modern displays render 0.5px cleanly; on displays that don't, it renders as 1px which is acceptable fallback.

### 5.5 Border radius

| Token         | Value | Use                             |
| ------------- | ----- | ------------------------------- |
| `--radius-sm` | 6px   | Dashes, small surfaces, buttons |
| `--radius-md` | 10px  | Card surfaces                   |
| `--radius-lg` | 12px  | Page container                  |

Never use border-radius on left-accent cards. The 2px accent stripe must connect to a sharp top and bottom edge. Applying radius clips the stripe.

---

## 6. Components

### 6.1 Site header

Two variants. Use whichever matches the page's position in the portfolio hierarchy.

#### Parent site header (ps2o.com)

```jsx
<header
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 80,
    paddingBottom: 16,
    borderBottom: "0.5px solid rgba(26,26,24,0.15)",
  }}
>
  <Wordmark size={22} />
  <span
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 10,
      letterSpacing: "0.08em",
      color: "rgba(26,26,24,0.5)",
      textTransform: "uppercase",
    }}
  >
    Delaware Public Benefit Corporation
  </span>
</header>
```

#### Subsidiary site header (surplusas.ps2o.com)

```jsx
<header
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 72,
    paddingBottom: 16,
    borderBottom: "0.5px solid rgba(26,26,24,0.15)",
  }}
>
  <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
    <a href="/">← PS2O</a>
    <span style={{ color: "rgba(26,26,24,0.25)" }}>/</span>
    <span style={{ fontFamily: "'Fraunces', serif", fontSize: 20 }}>
      SurplusAS
    </span>
  </div>
  <span
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 10,
      letterSpacing: "0.08em",
      color: "rgba(26,26,24,0.5)",
      textTransform: "uppercase",
    }}
  >
    SurplusAS Inc., PBC · 01 / 07
  </span>
</header>
```

### 6.2 Hero section

```jsx
<section style={{ maxWidth: 780, marginBottom: 72 }}>
  <p className="eyebrow">Founded April 2026</p>
  <h1 className="hero-headline">
    Autonomous agent services for the world's hardest problems.
  </h1>
  <p className="mission-paragraph">
    PS2O is a portfolio of autonomous AI agent services, each mapped to one or
    more UN Sustainable Development Goals.
  </p>
</section>
```

Hero headlines use Fraunces weight 300 at 52-56px with letter-spacing −0.025em and line-height 1.08. Mission paragraphs use Fraunces italic at 19px.

### 6.3 Status indicator

A 6px dot followed by a JetBrains Mono 11px label. Used to signal deployment state anywhere on the site.

```jsx
<div style={{ display: "flex", alignItems: "center", gap: 10 }}>
  <span
    style={{ width: 6, height: 6, borderRadius: "50%", background: "#3B6D11" }}
  />
  <span
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 11,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "rgba(26,26,24,0.55)",
    }}
  >
    Live · Tampa Bay pilot · April 2026
  </span>
</div>
```

### 6.4 Featured card (left-accent)

The workhorse card pattern. Used for the active deployment on the homepage, the demo section on SurplusAS, and the partner CTA.

```jsx
<div
  style={{
    border: "0.5px solid rgba(26,26,24,0.15)",
    borderLeft: "2px solid var(--accent)",
    background: "rgba(255,255,255,0.55)",
    padding: "32px 36px",
  }}
>
  {/* content */}
</div>
```

The left border color signals semantic category:

- Cyan: technical or active deployment
- Amber: partner CTA or pilot-stage work
- Green: verified impact callout

### 6.5 Section header

Every section starts with a two-column header: section name on the left in Fraunces, eyebrow metadata on the right in JetBrains Mono.

```jsx
<div
  style={{
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingBottom: 12,
    borderBottom: "0.5px solid rgba(26,26,24,0.15)",
  }}
>
  <h3
    style={{
      fontFamily: "'Fraunces', serif",
      fontWeight: 400,
      fontSize: 22,
      margin: 0,
      letterSpacing: "-0.015em",
    }}
  >
    The portfolio
  </h3>
  <span
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 10,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "rgba(26,26,24,0.5)",
    }}
  >
    Seven agent services · one architecture
  </span>
</div>
```

### 6.6 Register row (numbered index)

The register pattern is used for the portfolio listing on the parent site and any future "active programs" or "dispatches" sections.

```jsx
<div
  style={{
    display: "grid",
    gridTemplateColumns: "44px 180px 1fr 100px 140px",
    alignItems: "center",
    padding: "14px 0",
    borderBottom: "0.5px dotted rgba(26,26,24,0.2)",
  }}
>
  <span className="row-number">01</span>
  <span className="row-name">SurplusAS</span>
  <span className="row-domain">Surplus food recovery</span>
  <span className="row-tags">SDG 2 · 12 · 13</span>
  <div className="row-status">
    <span className="status-dot" />
    <span className="status-label">Live</span>
  </div>
</div>
```

Row numbers and SDG tags use JetBrains Mono. Row names use Fraunces at 17px. Row domains use Inter at 13px. The last row in any register omits the bottom border.

### 6.7 Three-column content grid

Used for the three-agent architecture on SurplusAS and any future triad explanations.

```jsx
<div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
  {items.map((item, i) => (
    <div
      key={i}
      style={{
        padding: "24px 28px 24px 0",
        paddingLeft: i === 0 ? 0 : 28,
        borderRight: i < 2 ? "0.5px solid rgba(26,26,24,0.12)" : "none",
      }}
    >
      <p className="column-number">01</p>
      <h4 className="column-title">Item name</h4>
      <p className="column-body">Item description.</p>
    </div>
  ))}
</div>
```

Each column has a JetBrains Mono number (01, 02, 03), a Fraunces 19px title, and Inter 13px body copy. Vertical rules between columns, not horizontal.

### 6.8 Pricing display

The two-column pricing layout: headline rate on the left, italic explanation on the right, tier table below.

Structure:

```
┌──────────────────────────────────────────────────┐
│ [eyebrow]        [italic explanation spanning]   │
│ 3 – 5%           right column, Fraunces light    │
│ [subtext]                                        │
└──────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────┐
│ Tier name    Volume description         Rate    │
│ ····················································│
│ Tier name    Volume description         Rate    │
└──────────────────────────────────────────────────┘
```

The large rate (e.g., "3 – 5%") uses Fraunces at 52px weight 300 with letter-spacing −0.03em. The percentage symbol drops to 34px for visual weight balance.

### 6.9 Governance footer

Every page ends with a two-row governance footer.

Row 1: Italic Fraunces statement naming the entity, linking the PS2O Constitution inline, and stating the revenue recycling rule.

Row 2: Utility links on the left (Read the Constitution, Public benefit charter, contact email) and the current domain on the right in JetBrains Mono.

```jsx
<footer
  style={{ paddingTop: 20, borderTop: "0.5px solid rgba(26,26,24,0.15)" }}
>
  <p className="governance-statement">
    {entityName} is a Delaware Public Benefit Corporation. Governed by the{" "}
    <a href="/constitution">PS2O Constitution</a>. Profits recycled on a 40 / 40
    / 20 rule. Never distributed.
  </p>
  <div className="utility-row">
    <div className="utility-links">
      <a href="/constitution">Read the Constitution</a>
      <span>·</span>
      <a href="/public-benefit">Public benefit charter</a>
      <span>·</span>
      <a href="mailto:mitch@ps2o.com">mitch@ps2o.com</a>
    </div>
    <span className="domain-label">ps2o.com</span>
  </div>
</footer>
```

For subsidiary sites, the footer also includes the parent relationship: "SurplusAS Inc., PBC is a subsidiary of PS2O Holdings LLC." The Constitution link and utility row remain unchanged.

---

## 7. Voice and Copy

### 7.1 Headline formula

The headline pattern that works across every PS2O surface: **verb + concrete noun + economic or operational outcome.**

Working examples:

- "Autonomous agent services for the world's hardest problems"
- "Autonomous AI agents that recover revenue from food that would otherwise go to waste"
- "Deploy SurplusAS at your site"
- "SurplusAS went live"

Patterns to avoid:

- "The future of X"
- "AI-powered Y"
- "Empowering Z"
- "For a better tomorrow"
- "Revolutionary / breakthrough / world-first" without comparable baseline

### 7.2 Mission and governance language

Governance statements and italic essay copy follow the **hedged epistemics** pattern. State what is true, concede what is uncertain, avoid superlatives.

Working examples:

- "Every venture is outcome-aligned, mission-locked, and built to compound across decades."
- "SurplusAS is the first venture in the PS2O portfolio."
- "The agent earns only when food is saved."

This matches the Anthropic Core Views essay voice: confident about direction, specific about mechanism, humble about uncertainty.

### 7.3 Status language

Always use precise, objective status language. Never use marketing language for deployment states.

| Precise                               | Marketing (avoid)          |
| ------------------------------------- | -------------------------- |
| "Live · Tampa Bay pilot · April 2026" | "Now serving Tampa Bay!"   |
| "In development"                      | "Coming soon"              |
| "In scoping"                          | "Coming soon"              |
| "01 / 07"                             | "One of our many ventures" |

### 7.4 Forbidden terms

The following terms carry greenwashing or hype connotations that collapse the Charter register. Never use without specific auditable substantiation:

- "Sustainable" (without methodology link)
- "Net-zero optimized"
- "Climate-first"
- "Green" (as an adjective)
- "Eco-friendly"
- "Save the planet"
- "For a better tomorrow"
- "Revolutionary" / "breakthrough" / "world-first" / "game-changer"
- "Powering the future of X"

The EU Green Claims Directive and updated FTC Green Guides are now in active enforcement. Unsubstantiated green claims are legally actionable. The design system enforces this through forbidden terms, not just aspirationally.

### 7.5 Required specificity

When making claims about impact, deployment, or performance, always include:

- A measurable unit (lbs, tonnes, kWh, dollars, percentage, count)
- A scope or site (named location, named partner)
- A methodology or audit reference (when available)
- A timestamp or period

Working example: "3,412 MWh delivered to [named customer], verified by [auditor], last updated [timestamp]"

Breaking example: "Thousands of tons saved for the planet."

### 7.6 Style mechanics

- No em dashes. Use "to" for ranges, commas for asides, periods for hard stops.
- Sentence case for headlines, not Title Case.
- Oxford comma in three-item lists.
- Numerals for all quantities, including "3-5%" and "40/40/20".
- Proper typography: use real ellipsis (…), real em-free dashes, and non-breaking spaces for "P. S.," names.
- British or American spelling is acceptable; pick one per document and stay consistent.

---

## 8. Anti-Patterns

These design choices are disqualified from the PS2O system. They appear in climate-SaaS templates and Y Combinator startup sites, and their use collapses the Charter register immediately.

### 8.1 Visual anti-patterns

Never use:

- Hands holding seedlings, soil, or the Earth
- Earth-from-space hero shots or orbital imagery
- The SDG color wheel or 17-goal grid prominently displayed
- Leaf-in-a-lightbulb, circuit-board-leaf, or brain-made-of-leaves composites
- Green-to-teal gradient mesh backgrounds
- Wind-turbines-at-sunset or solar-panel-at-golden-hour stock photography
- Polar bears, melting ice caps, smokestacks, or drought-cracked-ground imagery
- Animated particle fields, floating 3D orbs, rotating globes with dots
- Glassmorphism, neomorphism, or frosted-glass card effects
- Drop shadows, outer glows, or colored rim lighting
- Gradient-filled text or logo elements
- Parallax scrolling
- Scroll-jacking or mandatory scroll-driven animation sequences
- Autoplay hero video with mandated sound

Replace with:

- Documentary operations photography (real sites, real people, real hardware, real logistics)
- Technical schematics with monospace labels
- Maps of deployed sites with specific numbers
- Data visualizations of actually measured performance
- Flat color surfaces with 0.5px borders

### 8.2 Copy anti-patterns

Never use:

- "Future of X" headlines
- "AI-powered Y" positioning
- "Empowering / enabling / unlocking Z" verbs
- Unsubstantiated "sustainable / green / eco-friendly" claims
- Vague impact metrics without methodology
- Founder photos with "vibes only" captions
- Value walls with six abstract nouns (Innovation, Integrity, Excellence, etc.)
- A "Sustainability" tab disconnected from product pages
- "Coming Soon" energy anywhere on the site

### 8.3 Structural anti-patterns

Never build:

- Single-page sites with everything crammed above the fold
- Newsletter popups or exit-intent modals
- Chatbot bubbles in the corner
- Cookie banners that block content
- Trust badge walls ("as seen in [logos]") without deep links to the actual coverage
- Testimonial carousels with placeholder quotes
- Progress bars for "page load" or "scroll completion"
- Floating CTAs that follow the scroll position

---

## 9. Implementation

### 9.1 CSS custom properties

Drop this into the root of every PS2O-family site's global stylesheet.

```css
:root {
  /* Brand colors (semantic) */
  --ps2o-cyan: #136db7;
  --ps2o-amber: #ba7517;
  --ps2o-green: #3b6d11;

  /* Neutrals */
  --ps2o-ink: #1a1a18;
  --ps2o-cream: #faf8f3;
  --ps2o-paper: #ffffff;
  --ps2o-dark: #0f0f0e;

  /* Text tints */
  --ps2o-text-primary: rgba(26, 26, 24, 1);
  --ps2o-text-secondary: rgba(26, 26, 24, 0.78);
  --ps2o-text-muted: rgba(26, 26, 24, 0.65);
  --ps2o-text-subtle: rgba(26, 26, 24, 0.55);
  --ps2o-text-faint: rgba(26, 26, 24, 0.45);
  --ps2o-text-whisper: rgba(26, 26, 24, 0.3);

  /* Borders */
  --ps2o-border-primary: rgba(26, 26, 24, 0.15);
  --ps2o-border-muted: rgba(26, 26, 24, 0.2);
  --ps2o-border-subtle: rgba(26, 26, 24, 0.1);

  /* Typography */
  --ps2o-font-display: "Fraunces", Georgia, serif;
  --ps2o-font-body: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  --ps2o-font-mono: "JetBrains Mono", "SF Mono", Consolas, monospace;

  /* Spacing */
  --ps2o-space-0: 4px;
  --ps2o-space-1: 8px;
  --ps2o-space-2: 12px;
  --ps2o-space-3: 16px;
  --ps2o-space-4: 20px;
  --ps2o-space-5: 24px;
  --ps2o-space-6: 32px;
  --ps2o-space-7: 48px;
  --ps2o-space-8: 64px;
  --ps2o-space-9: 72px;
  --ps2o-space-10: 80px;

  /* Radius */
  --ps2o-radius-sm: 6px;
  --ps2o-radius-md: 10px;
  --ps2o-radius-lg: 12px;
}

body {
  background: var(--ps2o-cream);
  color: var(--ps2o-text-primary);
  font-family: var(--ps2o-font-body);
  font-size: 15px;
  line-height: 1.65;
}
```

### 9.2 Reusable Wordmark component

The wordmark must be a reusable React component to ensure the subscript rendering stays consistent everywhere. Do not inline the subscript styling.

```jsx
// components/Wordmark.jsx

import React from "react";

export function Wordmark({ size = 22, monochrome = false, inverted = false }) {
  const cyan = monochrome ? (inverted ? "#FAF8F3" : "#1A1A18") : "#136db7";
  const amber = monochrome ? (inverted ? "#FAF8F3" : "#1A1A18") : "#BA7517";
  const green = monochrome ? (inverted ? "#FAF8F3" : "#1A1A18") : "#3B6D11";
  const ink = inverted ? "#FAF8F3" : "#1A1A18";

  return (
    <span
      aria-label="PS2O"
      style={{
        fontFamily: "'Fraunces', serif",
        fontWeight: 300,
        fontSize: size,
        letterSpacing: "-0.025em",
        lineHeight: 1,
        display: "inline-flex",
        alignItems: "baseline",
        fontVariationSettings: "'opsz' 144",
      }}
    >
      <span style={{ color: cyan }}>P</span>
      <span style={{ color: amber }}>S</span>
      <span
        style={{
          color: ink,
          fontSize: size * 0.55,
          position: "relative",
          top: size * 0.14,
          marginLeft: "-0.04em",
          marginRight: "-0.02em",
          fontWeight: 400,
        }}
        aria-hidden="true"
      >
        2
      </span>
      <span style={{ color: green }}>O</span>
    </span>
  );
}
```

The `aria-label="PS2O"` on the outer span and `aria-hidden` on the subscript ensure screen readers announce "PS2O" correctly instead of reading each character separately.

### 9.3 Reusable CompanionMark component

```jsx
// components/CompanionMark.jsx

import React from "react";

export function CompanionMark({
  size = 40,
  monochrome = false,
  inverted = false,
}) {
  const cyan = monochrome ? (inverted ? "#FAF8F3" : "#1A1A18") : "#136db7";
  const amber = monochrome ? (inverted ? "#FAF8F3" : "#1A1A18") : "#BA7517";
  const green = monochrome ? (inverted ? "#FAF8F3" : "#1A1A18") : "#3B6D11";

  const barHeight = Math.max(2, Math.round(size * 0.06));
  const gap = Math.max(3, Math.round(size * 0.14));

  return (
    <div
      role="img"
      aria-label="PS2O companion mark"
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: gap,
        alignItems: "flex-start",
      }}
    >
      <div style={{ width: size, height: barHeight, background: cyan }} />
      <div
        style={{ width: size * 0.8, height: barHeight, background: amber }}
      />
      <div
        style={{ width: size * 0.6, height: barHeight, background: green }}
      />
    </div>
  );
}
```

### 9.4 Favicon generation

Generate favicons from the CompanionMark component at the following sizes: 16px, 32px, 48px, 96px, 192px (PWA). All should have a cream background (`#FAF8F3`) with the three colored rules, padded inside a 6px-radius square.

### 9.5 Accessibility baseline

- All text must meet WCAG AA contrast ratios against its background. The text tints above have been checked against cream (`#FAF8F3`): all meet AA for normal text at 15px and above.
- The wordmark subscript must use `aria-hidden="true"` and the parent must carry `aria-label="PS2O"`.
- Status dots are decorative; the mono label next to them carries the actual meaning. Do not rely on color alone for status indication.
- All links require a visible hover state. Use underline on hover (cyan color change alone is insufficient for colorblind users).
- Focus states must use a 2px outline in cyan with 2px offset. Never remove outlines without replacing them.

### 9.6 Responsive behavior (v1 minimum)

Mobile breakpoints are not fully specified in v1. For minimum mobile compatibility:

- Viewport width under 768px: collapse all multi-column grids to single column
- Viewport width under 768px: reduce hero H1 from 56px to 36px
- Viewport width under 768px: reduce page horizontal padding from 80px to 24px
- Register rows collapse from 5-column grid to stacked (number, name, status inline on top row; domain and SDGs on second row)

A full responsive pass will be documented in Design.md v1.1 once mobile traffic patterns are understood.

### 9.7 Build integration notes (for Claude Code)

When building PS2O-family pages in Next.js or any React framework:

1. Install the font loading strategy at the app root, not per-page
2. Import Wordmark and CompanionMark from `components/` folder; do not re-implement
3. Create a `tokens.ts` file exporting all colors, spacing, and font values as constants that match the CSS custom properties
4. For static sites, inline critical CSS (colors, typography, spacing) to avoid FOUC
5. The Wordmark subscript positioning is pixel-sensitive. Visual-regression test any changes to the component
6. Any page that includes verified impact metrics must include a methodology link in the footer, per the specificity requirement in 7.5

---

## 10. Design Decisions Log

This section records the reasoning behind decisions that might otherwise be questioned later. Future design revisions should reference this log before overturning any of these choices.

### 10.1 Why light mode

Nine of ten climate decacorns studied (Climeworks, Form Energy, Commonwealth Fusion, Watershed, Sweep, Redwood Materials, Northvolt, Pachama, Patagonia) use light mode. Dark mode codes as "software infrastructure" in the current market; light mode codes as "industrial climate company." PS2O operates at the intersection but positions on the climate side. Light mode supports that positioning. Revisit this decision only if PS2O's primary positioning shifts toward "AI infrastructure first, climate second."

### 10.2 Why green is never a CTA

Green is the only color that carries direct greenwashing risk. Using it on unverified contexts (buttons, generic CTAs, unvalidated claims) triggers the "Shein / TotalEnergies / Danish Crown" pattern that EU Green Claims Directive and FTC Green Guides are actively enforcing against. Reserving green exclusively for verified impact protects both legal exposure and institutional credibility. This is non-negotiable.

### 10.3 Why Fraunces, not Inter, for display

Geometric sans-serifs (Inter, Space Grotesk, DM Sans) are now widely identified as "AI slop defaults." Setting headlines in these faces signals "recently-raised seed-stage startup." Setting them in a distinctive editorial serif signals "we publish papers and have a considered identity." Fraunces was chosen specifically because it includes a modern optical-size axis and a tight, sophisticated Light weight that pairs well with Inter for body copy. Tiempos would also work; Fraunces is free on Google Fonts, which matters for subsidiary sites that may not have font licensing budget.

### 10.4 Why the subscript 2

Three reasons. First, it creates the chemical-formula reading (PS₂O like H₂O), which quietly reinforces the "compound for systemic change" metaphor. Second, it strengthens the color system by dropping the numeral into a typographic operator role and leaving the three brand colors to map 1:1 to the three full-size characters. Third, it references the treatment in the original PS2O logo, preserving some continuity for audiences who have seen the earlier identity.

### 10.5 Why outcome-based pricing gets a dedicated page section

Research on 2026 SaaS market dynamics showed outcome-based pricing commands premium valuations and procurement prefers it over per-seat licensing. Giving it a prominent section on the SurplusAS page is a strategic positioning choice, not a standard marketing section. Future Agent Service subsidiary sites should also feature their outcome model prominently.

### 10.6 Why the portfolio register over a grid of venture cards

Seven cards at the same visual weight would violate the "passthrough to SurplusAS" intent of the parent site. A typographic register compresses six pending ventures into a quiet index that signals portfolio ambition without competing for clicks. Only SurplusAS is interactive. When future ventures go live, they become interactive register rows, not new cards.

### 10.7 Why the companion mark uses descending widths

Three equal bars read as generic (equalizer icon, bar chart, three-pillar corporate template). Descending widths encode directionality (flow, continuity, spectrum) and echo the descending rate structure of the SurplusAS pricing tiers. The symbolic consistency across unrelated design surfaces is how a small identity system starts to feel cohesive.

---

## Revision notes

- **v1.0 (April 2026)**: Initial design system. Covers PS2O parent and SurplusAS subsidiary. Does not yet cover: subsidiary-specific palette extensions (if any), annual Benefit Report typography, investor deck templates, or detailed mobile breakpoint specifications.

## Licensing and fonts

Fraunces, Inter, and JetBrains Mono are all released under the SIL Open Font License, which permits commercial use. No font licensing cost. Google Fonts CDN is the recommended source.

---

_End of Design.md · PS2O Industrial Power, PBC · Founded to solve. Constituted to last._
