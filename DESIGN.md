# DESIGN.md — Field Atlas (Pure White & Deep Cobalt Edition)

**Project:** Ahmad Rianul Qauliah · Geophysics & Risk Engineering Portfolio  
**Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 2`

---

## 1. Identity & Mood
**Field Atlas** combines print geological survey structure with crisp technical legibility: pure white editorial ground (`#FFFFFF`), slate ink, and Deep Cobalt accent (`#1D4ED8`) paired with Warm Copper (`#B44318`) strictly for seismogram trace and publication hierarchy.

---

## 2. Color System (3 Core Neutrals + 1 Primary Accent)

### Light Theme (Default — Pure White & Deep Cobalt)
- `--bg-primary`: `#FFFFFF` (Crisp Pure White ground)
- `--bg-surface`: `#FFFFFF` (Clean surface for featured cards and form)
- `--bg-alt`: `#F4F7FB` (Cool Slate Mist band separator)
- `--text-primary`: `#0F172A` (Deep Navy Ink, 17.85:1 on white)
- `--text-secondary`: `#475569` (Slate Grey, 7.05:1 on `#F4F7FB`)
- `--text-muted`: `#526277` (Muted Slate)
- `--border-control`: `#94A3B8` (Crisp slate border for interactive controls)
- `--border-hairline`: `#E2E8F0` (Subtle structural rule divider)
- `--accent`: `#1D4ED8` (Deep Cobalt, 6.70:1 on white, 6.24:1 on `#F4F7FB`, `#FFFFFF` on accent 6.70:1)
- `--secondary`: `#B44318` (Warm Copper, 5.59:1 on white, reserved for seismic traces & book/data cues)

### Dark Theme (Deep Slate)
- `--bg-primary`: `#0D1117` (Deep Slate ground)
- `--bg-surface`: `#141B24` (Elevated slate sheet)
- `--bg-alt`: `#10161F` (Alternating dark band)
- `--text-primary`: `#F1F5F9` (Crisp Mist Ivory)
- `--text-secondary`: `#A1B0C2` (Cool Slate)
- `--text-muted`: `#8B9BB0` (Muted Cool Slate)
- `--border-control`: `#52647A` (Interactive border)
- `--border-hairline`: `#243040` (Subtle structural rule divider)
- `--accent`: `#60A5FA` (Sky Cobalt, `#0D1117` text on accent)
- `--secondary`: `#EA7A4D` (Warm Copper)

---

## 3. Typography & Reasons (R-31)
- **Display & Headings (`Newsreader`):** Editorial serif chosen for authoritative scientific and published-author gravitas.
- **Body & UI (`DM Sans`):** Clean humanist sans-serif for crisp readability in experience bullet lists, navigation, and bilingual prose.
- **Data & Coordinates (`IBM Plex Mono`):** Strictly for tabular numbers, coordinates, years, and ISSNs.

---

## 4. Layout Rhythm & Structural Decisions (R-31)
- **Why Pure White Light Default:** Eliminates warm cream tint while keeping sharp contrast and effortless readability for technical recruiters and engineering managers, alongside a full Deep Slate Dark mode toggle.
- **Why Brand-Colored Software Logos (19 Tools):** Authentic SVGs give immediate scannability across geoscience, GIS, programming (`Python`, `Streamlit`, `ObsPy`, `SeisComP`), and analytical tools without wrapping icons inside nested decorative squares.
- **Why Dual Publication Grid:** Highlights both the December 2026 second-author journal article (*Premium Insurance Business Journal*) and the 2023 Unhas Press book equally before the 14-item certification ledger.
