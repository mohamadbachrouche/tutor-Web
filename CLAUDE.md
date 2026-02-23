# CLAUDE.md

This file provides guidance to AI assistants working on the tutor-Web codebase.

## Project Overview

A static single-page marketing website for a math tutoring service ("Mathe Nachhilfe") targeting German-speaking users. The site links to an external listing on Kleinanzeigen (German classifieds platform).

**No build system, no package manager, no dependencies to install.** All files are served directly by any static file host or opened locally in a browser.

## File Structure

```
tutor-Web/
├── index.html   # Single page: full markup, CDN imports, content
├── style.css    # All styles: CSS variables, theming, layout, animations, responsive
├── script.js    # Theme toggle logic + parallax/floating animation loop
└── README.md    # Minimal placeholder
```

## Development Workflow

There is no build step. To preview changes:

- Open `index.html` directly in a browser (`file://` protocol works fine), or
- Serve with any static server: `python3 -m http.server 8080`

There are no tests, no linter configs, and no CI/CD pipelines.

## Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Markup     | HTML5                                   |
| Styling    | CSS3 with custom properties (variables) |
| Behavior   | Vanilla JavaScript (ES6+)               |
| Fonts      | Google Fonts CDN (Fraunces, Inter)      |
| Icons      | FontAwesome 6.4.0 CDN                   |

No frameworks, no bundlers, no transpilers.

## Design System

All design tokens are CSS custom properties defined in `:root` (light mode) and overridden in `[data-theme="dark"]`.

### Color Palette

| Token               | Light Mode  | Dark Mode   | Usage                    |
|---------------------|-------------|-------------|--------------------------|
| `--bg-color`        | `#f0eee6`   | `#191919`   | Page background          |
| `--text-color`      | `#191919`   | `#f0eee6`   | Body text, borders       |
| `--accent-color`    | `#d97757`   | `#d97757`   | Blockquote, symbols      |
| `--accent-hover`    | `#b66348`   | `#ed8b6b`   | Hover state for accent   |
| `--button-bg`       | `#d97757`   | `#f0eee6`   | CTA button background    |
| `--button-text`     | `#ffffff`   | `#191919`   | CTA button label         |
| `--glass-bg`        | rgba beige  | rgba black  | Semi-transparent panels  |
| `--symbol-opacity`  | `0.15`      | `0.10`      | Background icon opacity  |

The terracotta accent (`#d97757`) is consistent across both modes and is the brand color.

### Typography

| Token            | Value                    | Usage             |
|------------------|--------------------------|-------------------|
| `--font-heading` | `"Fraunces", serif`      | `h1`, `blockquote`|
| `--font-body`    | `"Inter", sans-serif`    | Body, buttons, UI |

- Heading (`h1.math-title`): 4.5rem, weight 400, letter-spacing -1px
- Blockquote: 2rem, weight 300, italic, accent color
- Mobile breakpoint (≤768px): heading drops to 3rem, blockquote to 1.5rem

### Spacing

The `--hero-stack-gap` variable (`6rem`) controls spacing between the CTA button and the availability bubbles relative to the quote section.

## JavaScript Architecture (`script.js`)

The script runs entirely inside a `DOMContentLoaded` listener. Two independent concerns:

### 1. Theme Toggle

- On load: reads `localStorage.getItem('theme')`; falls back to `window.matchMedia('(prefers-color-scheme: dark)')` if no saved preference
- Sets `data-theme` attribute on `<html>` element (`"dark"` or `"light"`)
- The `#theme-toggle` button click toggles the attribute and writes to `localStorage`
- CSS controls icon visibility: `.fa-sun` shown in dark mode, `.fa-moon` shown in light mode

### 2. Parallax + Floating Animation

- Selects all `.symbol` elements
- Runs a `requestAnimationFrame` loop (60fps)
- Each symbol has a `data-speed` attribute (float, positive or negative)
- Per frame: `floatOffset = Math.sin(time + index) * 10` (±10px sine wave)
- Per frame: `scrollOffset = window.scrollY * speed * 0.5`
- Combined transform: `translate3d(0, scrollOffset + floatOffset, 0) rotate(scrollOffset * 0.2deg)`

**Important:** The animation loop runs unconditionally and never stops. Avoid adding expensive operations inside it.

## HTML Conventions

- `data-theme` attribute lives on `<html>` — do not move it elsewhere
- Background symbols live in `#symbols-container` (fixed, `z-index: 0`, `pointer-events: none`)
- Main content lives in `<main> > .content` (`z-index: 10` to sit above symbols)
- Header (`<header>`) is fixed top-right for the theme toggle only
- Adding a new background symbol: add a `.symbol` div with a `data-speed` attribute (use values between `-0.5` and `0.5`; alternate sign for visual variety)

## CSS Conventions

- All colors and fonts go through CSS variables — never hardcode hex values outside `:root`/`[data-theme="dark"]`
- The global `*` rule applies `transition` for `background-color`, `color`, and `border-color` (0.4s ease) — this is intentional for smooth theme switching; do not remove it
- `mix-blend-mode: multiply` on `.symbol` in light mode; `overlay` in dark mode — this makes icons blend subtly into the background
- Responsive styles are in a single `@media (max-width: 768px)` block at the bottom of the file

## Content & Copy

- Primary language: **German** (page content is in German; `<html lang="en">` is a legacy artifact and may be corrected to `de`)
- "Mathe Nachhilfe" = Math Tutoring
- "Zu Kleinanzeigen" = Go to Kleinanzeigen (CTA label)
- Availability bubbles: "Zeitlich flexibel" (flexible hours), "Online", "Persönlich vor Ort" (in-person)
- The CTA links to a specific Kleinanzeigen listing URL — update this URL if the listing changes

## External Dependencies

All loaded via CDN; no local copies:

| Resource       | URL / Provider                           | Version |
|----------------|------------------------------------------|---------|
| Google Fonts   | fonts.googleapis.com                     | latest  |
| FontAwesome    | cdnjs.cloudflare.com/ajax/libs/font-awesome | 6.4.0 |

The site will not display icons if FontAwesome CDN is unavailable.

## Git Branches

| Branch  | Purpose                    |
|---------|----------------------------|
| `main`  | Production / stable        |
| `master`| Legacy default (mirrors main)|

Feature branches follow the `claude/<description>-<id>` naming pattern when created by AI assistants.

## Common Tasks

**Change the CTA link:**
Edit the `href` on `.cta-button` in `index.html:55-62`.

**Add a new background symbol:**
Add a `.symbol` div inside `#symbols-container` (`index.html:23-35`) with a FontAwesome icon and a `data-speed` attribute. Add a corresponding `nth-child` position rule in `style.css` around line 89-98.

**Change the color scheme:**
Update CSS variable values in `:root` and `[data-theme="dark"]` (`style.css:1-40`).

**Update fonts:**
Change the Google Fonts `<link>` in `index.html:11-14` and update `--font-heading`/`--font-body` in `style.css`.

**Add a new section:**
Place content inside `<main> > .content` in `index.html`. Keep `z-index` at or above 10 to stay above the symbol layer.
