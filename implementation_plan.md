# Implementation Plan — Meet Ukani: MODEL LAB / Mission Control

Build an award-level, dark data-viz editorial personal portfolio (`MODEL LAB / Mission Control`) for **Meet Ukani** in `c:/Users/Meet/Desktop/Portfolio`. Every piece of content comes strictly from the verified data in Part A/B of the provided PDF pack—zero invented facts, zero phone numbers/addresses/credential IDs, and one optional Playground layer with a permanent **"Read it as a page"** escape hatch.

## 1. Tech Stack & Architecture
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 with custom dark theme tokens & subtle data-viz grid/noise textures
- **Motion:** Framer Motion (layout animations, scroll progress "training epoch" bar, staggered reveals, reduced-motion support)
- **Icons:** `lucide-react`
- **Fonts:** `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (metrics, run IDs, terminal) via `next/font/google`
- **No Three.js in v1:** Lightweight HTML5 Canvas/SVG only for the Hero embedding scatter background and Mini Lab toy
- **Single Source of Truth:** All editable content lives in `src/content.ts` (typed), including clear config flags/paths for `[PHOTO]` and `[RESUME PDF LINK]`

## 2. File Structure
```text
src/
├── app/
│   ├── layout.tsx          # Fonts, SEO metadata, Open Graph, JSON-LD Person schema
│   ├── globals.css         # Theme tokens, grid/noise textures, scrollbar, focus styles
│   ├── icon.tsx            # Dynamic MU monogram favicon
│   └── page.tsx            # Main single-page composition in exact blueprint order
├── content.ts              # ALL verified portfolio data, projects, skills, terminal QA data
└── components/
    ├── ScrollEpochBar.tsx  # Top scroll progress bar styled as "training epoch"
    ├── CursorGlow.tsx      # Subtle desktop-only radial spotlight following pointer
    ├── Nav.tsx             # Sticky glass navbar, mobile drawer, 5x logo click easter egg
    ├── EmbeddingCanvas.tsx # Lightweight hero particle/embedding scatter (pauses off-screen)
    ├── HeroModelCard.tsx   # Giant name, rotating roles, CTAs, interactive Model Card panel
    ├── ProofStrip.tsx      # Infinite marquee of quantified outcomes (pauses on hover)
    ├── ProjectCard.tsx     # Experiment Run card (run ID, tilt/spotlight, case-study expander)
    ├── ProjectGrid.tsx     # Filterable grid (All / AI-ML / Full-Stack / Community) + skill highlight
    ├── NexusSpotlight.tsx  # Dedicated large feature section for NEXUS
    ├── Playground.tsx      # Optional tabbed layer + "Read it as a page" escape hatch
    ├── AskMeTerminal.tsx   # Local-data-only terminal with prompt chips & typing effect
    ├── MiniLab.tsx         # Interactive SVG/canvas 2D embedding scatter & classifier toy
    ├── Leadership.tsx      # VP All Student Clubs & Tech Club journey
    ├── Achievements.tsx    # Podium/leaderboard cards (amber accent)
    ├── Certifications.tsx  # 5 verified certs (no credential IDs)
    ├── Toolbox.tsx         # Filterable skills (no % bars), click highlights projects
    ├── About.tsx           # Ready copy + "Define → Build → Ship → Learn" loop + quick facts
    ├── Education.tsx       # Rathinam Institute of Technology, CGPA/SGPA, best Sem 2 marks
    ├── Contact.tsx         # Headline CTA, Copy Email + fallback, social links, Resume button
    ├── MobileBottomBar.tsx # Sticky mobile CTA bar (Demos / Resume / Contact)
    ├── Footer.tsx          # Copyright, stack line, social icons
    └── PortfolioClient.tsx # Shared state (active skill highlight, toast, escape hatch)
```

## 3. Exact Section Order (from Master Prompt)
1. **Navbar** — Logo (`MU // LAB`, 5x click → achievement toast), `Work`, `Lab`, `Achievements`, `About`, `Contact`, `Resume` button, `"Open to internships"` dot
2. **Hero — Model Card** — Eyebrow, giant `MEET UKANI`, split line, headline, rotating role words, sub-headline, 3 CTAs (`See Live Demos`, `Play the Lab`, `Resume`), side Model Card (`[PHOTO]` slot fallback + `inputs: messy data → outputs: shipped products` + count-up metrics: CGPA `8.15`, Oracle `98%`, `VP, All Clubs`, `4 live projects`)
3. **Proof Strip** — Marquee of quantified outcomes
4. **Experiment Runs (Projects)** — Filter tabs (`All`, `AI-ML`, `Full-Stack`, `Community`), `EXP-01` **SARVAM-X** (Flagship, solo, 94 commits), `EXP-02` **ExamGuard**, `EXP-03` **Universal Health QR**, `EXP-04` **AyurCTMS** (Team Project — Smart India Hackathon)
5. **NEXUS Spotlight** — Dedicated showcase (`co-developed`, used by BE/BCA/BBA coding events, Sunstone & Rathinam recognition)
6. **Playground** — Explicitly labeled optional with **"Read it as a page"** button jumping straight past it; Tab 1 **Ask-Me Terminal** (local `src/content.ts` JSON only, zero fake AI claims), Tab 2 **Mini Lab** (interactive embedding/classifier toy)
7. **Leadership** — Vice President, All Student Clubs (2026–Present) + First Year Tech Club Member
8. **Achievements — Podium** — Amber-accented podium cards (4th State Maths Challenge 2024, 3rd Numeronica 2026, Sunstone & Rathinam recognition)
9. **Certifications** — Oracle AI Foundations (98%), Gemini for Bharat, Data Literacy (85%), National Space Day Quiz 2026, Cyber Security Workshop (2025) — **no credential IDs**
10. **Toolbox (Skills)** — Filterable (`All`, `Data & AI`, `Web`, `Platforms`), zero % bars, `scikit-learn (foundational)`, clicking a skill highlights matching projects and jumps/scrolls subtly or indicates count
11. **About** — Verified narrative + `Define → Build → Ship → Learn` loop + quick-facts card + optional `[PHOTO]` slot
12. **Education** — VTU 2025 Scheme, III Semester Data Science, CGPA 8.15/10, Sem 1 SGPA 7.65, Sem 2 SGPA 8.65, best Sem 2 marks
13. **Contact** — `"Let's build something crazy."`, Copy Email (`meet.ukani01@gmail.com`) with `"Copied!"` feedback + `mailto:` fallback, GitHub, LinkedIn, Download Resume
14. **Footer** + **Sticky Mobile Bottom Bar** (`Demos` / `Resume` / `Contact`)

## 4. Strict Rules & Guardrails
- No phone number, home address, or certificate credential IDs anywhere.
- `SARVAM-X` = **solo-built** (94 commits). `NEXUS` = **co-developed**. `AyurCTMS` = **TEAM PROJECT — Smart India Hackathon**.
- Keep `scikit-learn (foundational)` honest.
- Ask-Me Terminal answers strictly from local portfolio JSON and explicitly states it is a local lookup terminal, not an LLM.
- All external links open in a new tab with `rel="noopener noreferrer"`.
- No loading gate > ~800ms (in fact, instant text LCP with zero blocking loader).
- Respect `prefers-reduced-motion`, ≥ 4.5:1 contrast, ≥ 44px tap targets on mobile, zero horizontal overflow at `360px`, `390px`, `768px`, and desktop.

## 5. Execution & Verification Steps
1. Scaffold Next.js App Router + TypeScript + Tailwind project in current workspace and install `framer-motion` and `lucide-react`.
2. Build `src/content.ts`, theme tokens (`globals.css`), SEO/JSON-LD (`layout.tsx`), and dynamic favicon (`icon.tsx`).
3. Implement all modular components cleanly.
4. Run `npm run build` and fix any TypeScript/ESLint/build issues until clean.
5. Verify dev/prod build renders cleanly and run a QA checklist audit against every strict rule.
