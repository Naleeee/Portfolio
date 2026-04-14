# Visual & Modern Design Audit — Consolidated TODO

Consolidated findings from 4 independent creative-direction audits. Items are deduplicated and prioritized. Goal: close the gap between the current "clean 2022 dev template" and an Awwwards-tier 2026 portfolio.

**North-star principle:** fewer, more deliberate animations on top of a stronger typographic + color foundation, with one signature motif committed to everywhere.

**Three biggest gaps identified across all audits:**
1. **Flatness** — `#ffffff` / `#fafafa` backgrounds, default Tailwind shadows, no texture/depth language
2. **Instant, abrupt transitions** — no route transitions, Experience section content-swaps instantly, sections butt together
3. **No signature** — photo is a generic rounded rectangle, project cards hide the work behind logo-on-color tiles, hero cycles 3 typewriter strings instead of one declarative statement

---

## 🔥 S-TIER — Foundations (do first, mostly 1 day each)

### Token system (unlocks everything downstream)
- [ ] **Radius tokens** — currently 5+ values (`rounded-md/lg/xl/2xl/3xl/4xl/full`). Collapse to 3 + exception:
  ```
  --radius-sm: 8px    (tags, badges, small buttons)
  --radius-md: 16px   (cards, images, videos, buttons)
  --radius-lg: 28px   (hero containers, modals)
  --radius-full: 9999px (avatars only)
  ```
- [ ] **Shadow tokens** — replace default Tailwind grey shadows with layered + brand-tinted tokens:
  ```
  --shadow-soft:  0 1px 2px rgb(20 21 21 / .04), 0 4px 12px rgb(20 21 21 / .04)
  --shadow-card:  0 8px 24px -8px rgb(20 21 21 / .10), 0 24px 48px -16px rgb(20 21 21 / .08)
  --shadow-float: 0 12px 40px -12px rgb(255 119 33 / .30), 0 4px 12px -4px rgb(20 21 21 / .06)
  --shadow-inner-glow: inset 0 1px 0 0 rgb(255 255 255 / .6)
  ```
  Per-project colored shadows driven by each card's brand token (`--shadow-medali`, `--shadow-flare`, etc.).
- [ ] **Spacing tokens** — currently 10 different gap values. Collapse to 6:
  ```
  --space-xs: 0.5rem   --space-sm: 1rem
  --space-md: 1.5rem   --space-lg: 2.5rem
  --space-xl: 4rem     --space-2xl: 6rem
  --space-section: 8rem
  ```
- [ ] **Fluid type scale** (replace ad-hoc `text-4xl` / `text-2xl` utilities):
  ```
  --text-display: clamp(3rem, 8vw, 8rem)      /* hero statement */
  --text-h1:      clamp(2.5rem, 5vw, 4.5rem)
  --text-h2:      clamp(1.75rem, 3vw, 2.5rem)
  --text-h3:      clamp(1.25rem, 2vw, 1.5rem)
  --text-body:    clamp(1rem, 0.95rem + 0.2vw, 1.0625rem)
  --text-small:   0.875rem
  ```
- [ ] **One `.page-container` / `.page-section` utility** — replaces every `px-[10vw]`, `px-[13vw]`, `px-[15vw]`, `py-[3vw]`, `py-[10vw]`:
  ```css
  .page-container { @apply mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-20 xl:px-24; }
  .page-section   { @apply py-16 md:py-24 lg:py-32; }
  ```
  Also caps 15vw→288px gutters on ultrawide.
- [ ] **Cap prose at `max-w-prose`** (~65ch) on all paragraph blocks.

### Atmosphere (background)
- [ ] **Gradient mesh + grain noise backdrop** — replaces the bleached-printer-paper `#fff` / `#fafafa`. Fixed full-viewport div with radial gradients in brand colors + a 3–5% opacity noise PNG overlay (`mix-blend-overlay` or `multiply`). ~30 lines of CSS, massive perceived-quality jump.
  ```html
  <div class="fixed inset-0 -z-10 overflow-hidden">
    <div class="absolute -top-1/3 -left-1/4 w-[80vw] h-[80vw] rounded-full bg-primary-400/30 blur-[120px]" />
    <div class="absolute bottom-0 right-0 w-[60vw] h-[60vw] rounded-full bg-medali-secondary/40 blur-[140px]" />
    <div class="absolute inset-0 opacity-[0.035] bg-[url('/noise.png')] mix-blend-overlay" />
  </div>
  ```
  Generate a 256×256 monochrome noise PNG once (feTurbulence SVG or Photoshop "Add Noise"). Highest-ROI "premium feel" trick in modern web design.

### Motion — page transitions (biggest single upgrade)
- [ ] **Add route transitions** — `App.vue:9-11` is a bare `<RouterView/>`; routes snap. Single biggest "amateur → polished" upgrade.
  - **Quick win:** Vue `<Transition mode="out-in">` wrapping `<RouterView>`, keyed on `route.fullPath`, with GSAP `@enter`/`@leave` hooks (`y: 20→0`, `opacity: 0→1`, 0.35–0.5s).
  - **Signature move:** a full-screen `bg-primary-500` curtain panel that sweeps `scaleY: 0→1` on leave, swaps route, sweeps `1→0` on enter (`power4.inOut`, 0.6s total). Show the page name in Momcake mid-transition.
  - **Premium:** GSAP `Flip` shared-element transition from `ProjectCard` logo + color swatch → `ProjectHeader` on navigation.
  - Remember `router.afterEach(() => ScrollTrigger.refresh())`.

### Hero rework
- [ ] **Kill the cycling typewriter** — `HomeVisual.vue:46-54`. Three rotating sentences dilute the message, cursor blinks forever, and SEO crawlers see an empty string. Replace with ONE declarative statement in display type.
  ```html
  <h1 class="font-momcake text-[clamp(3rem,9vw,9rem)] leading-[0.9] tracking-tight">
    Crafting <span class="italic text-primary-500">digital</span><br/>
    experiences with <span class="underline decoration-primary-500 decoration-[6px] underline-offset-8">intent</span>.
  </h1>
  ```
  Subline: "Fullstack developer • Epitech • Treefrog Therapeutics" in small caps.
- [ ] **Remove tech carousel from hero** — `AutoSlidingPictures` in hero is below-the-fold material. Move it to a full-bleed "WORK STACK" marquee strip between sections, with edge fade masks (`mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent)`).
- [ ] **Photo treatment** — replace plain `rounded-xl shadow-2xl` rectangle. Options (pick one for signature):
  - **Duotone** via `filter: grayscale(1) sepia(0.5) hue-rotate(-15deg) saturate(4)` or SVG `<feColorMatrix>` (orange highlights + deep navy shadows). Reverts to true color on hover.
  - **Offset colored block** behind — absolutely positioned `bg-primary-500` offset 16px down-right.
  - **Organic clip-path blob** — `clip-path: path(...)` instead of a rectangle.
  - **Rotating "AVAILABLE FOR WORK" circular badge** — Momcake on SVG `<textPath>` of a circle, `animation: spin 20s linear infinite`.
- [ ] **Two CTAs** — primary filled "See my work ↓" + secondary ghost "Get in touch". Current single "About me" CTA is the wrong primary action.
- [ ] **Scroll indicator bottom-center** — thin vertical line / chevron with `scaleY` loop + "SCROLL" label in mono. Opacity tied to `ScrollTrigger` (1 at top, 0 after 10vh).

---

## ⭐ A-TIER — High impact, medium effort

### Project showcase — bento + screenshots + numbering
- [ ] **Replace stacked equal-height rows with asymmetric bento** — `HomeView.vue:31-71` is currently monotonous. Sample layout (CSS Grid):
  ```
  ┌──────────────────┬─────────┐
  │   MEDALI (big)   │  FLARE  │
  │                  ├─────────┤
  │                  │ DOTFILE │
  ├──────────┬───────┴─────────┤
  │ AREA 21  │   BOMBERMAN     │
  └──────────┴─────────────────┘
  ```
  ```html
  <section class="grid grid-cols-1 md:grid-cols-6 auto-rows-[minmax(280px,1fr)] gap-4 md:gap-6">
    <ProjectCard variant="hero"   class="md:col-span-4 md:row-span-2" /> <!-- Medali -->
    <ProjectCard variant="tall"   class="md:col-span-2 md:row-span-2" /> <!-- Flare -->
    <ProjectCard variant="wide"   class="md:col-span-3" />               <!-- Dotfiles -->
    <ProjectCard variant="square" class="md:col-span-3" />               <!-- Area21 -->
  </section>
  ```
- [ ] **Show real screenshots, not logo-on-color** — currently `ProjectCard.vue:37` is a 400px flat color block with centered logo. Put the product screenshot as the primary visual (darkened), logo as watermark bottom-right, number badge ("01"–"05") in Momcake top-left.
- [ ] **Hover reveal** — at rest: logo on color. On hover: logo translates up + fades, screenshot slides in from below via `clip-path: inset(100% 0 0 0) → inset(0)`, "View case →" pill follows cursor, arrow icon translates right.
- [ ] **Metadata line** — small `2024 · Vue, Node, PostgreSQL` bottom line on each tile.
- [ ] **Colored layered shadow on each card** — drive `--card-shadow` from the project palette (`0 30px 60px -15px var(--color-medali-primary)/40`).
- [ ] **3D tilt on pointer-move** — `rotateX/Y` max ±8°, `transform-style: preserve-3d`, logo on `translateZ(40px)` for parallax depth. 20-line composable.
- [ ] **Stagger entrance** — replace independent `FadeContent` per card with one parent timeline (`stagger: 0.08, ease: power3.out`).

### Header — glass pill
- [ ] **Frosted glass nav that morphs on scroll** — currently `HeaderComponent.vue:24-26` is a solid white strip. Transparent at scroll=0 (hero photo bleeds under), `backdrop-blur-xl bg-white/60 border-b border-white/20 shadow-[0_8px_32px_-12px_rgba(69,80,95,0.15)]` past 30–40px, shrinks 78px → 58px.
- [ ] **Animated "magic indicator"** — `::before` pseudo sliding behind the active nav link on route change (GSAP `Flip` or `gsap.to({x, width})`).
- [ ] **Hamburger morph** — replace three static spans with a GSAP 3-bars → X transform on `menuOpen`.

### Pre-footer CTA + footer redesign
- [ ] **Add a pre-footer CTA section** — `FooterComponent.vue:14` currently drops straight into a dead 60vh block. Insert before the footer:
  ```html
  <section class="py-32 text-center">
    <p class="uppercase tracking-[.3em] text-xs mb-4 text-subtitle">Let's work together</p>
    <h2 class="font-momcake text-[clamp(3rem,10vw,10rem)] leading-none">
      Got an idea? <span class="italic">Let's talk.</span>
    </h2>
    <a class="text-2xl" href="mailto:...">nthn.lemale@gmail.com →</a>
  </section>
  ```
  Mouse-follow gradient blob behind headline. Email underline via `background-size: 0% 2px → 100% 2px`. Add a `AVAILABLE FOR WORK • AVAILABLE FOR WORK` marquee strip.
- [ ] **Richer footer** — 3 cols: left (name + `Paris, FR — 14:23 local` live clock), middle (sitemap columns Pages / Projects / Social), right (socials with hover reveal of handle). Giant "NATHAN LEMALE" Momcake word-mark at bottom-left, low-opacity, partially clipped (Locomotive / Antinomy signature move).

### About — bento + stats + pull quote
- [ ] **Bento grid for passions** — currently stacked rows with awkward right-floated images (`AboutView.vue:60-104`). Convert to 3-tile asymmetric grid: Music (wide, Spotify now-playing card style), Travel (map with animating pins), Gaming (controller illustration). Each passion's illustration is the hero, copy underneath.
- [ ] **Stats strip with count-up** — `"5 years coding · 12 projects shipped · 7 countries · 1 voice-activated couch"`. Each number animates with GSAP CountUp on scroll-into-view:
  ```js
  gsap.to({ val: 0 }, { val: 5, snap: { val: 1 }, onUpdate: ... })
  ```
- [ ] **Pull-quote mid-page** — one giant italic Momcake sentence breaking the grid, with oversized orange quotation marks: "I love working on projects that have a real impact."
- [ ] **Reduce DecryptedText from 11+ instances to 2–3** — currently overused on About (already flagged in UI audit). Keep only 1–2 impact words. Replace the rest with animated underline draw on scroll (`gsap.from('.accent', { '--ul': 0, stagger: 0.1, scrollTrigger })`) or `text-primary-500` bold.

### Experience section — animated transitions
- [ ] **Cross-fade the content swap** — `ExperienceSection.vue:10-19` currently instant-replaces the active row. Wrap left column in `<Transition name="xp" mode="out-in">` keyed on `activeExperience`. CSS: enter from `translateY(20px) opacity-0 blur(6px)` → rest. Duration 0.4s.
- [ ] **Animated active indicator** — colored vertical bar that slides between rows (`gsap.to(bar, { y: activeIdx * rowHeight })`), Framer-Motion-`layoutId`-style.
- [ ] **Big rolling digit counter** — "01" → "02" → ... in Momcake in the corner, tweened with GSAP `textContent`.
- [ ] **Optional: vertical timeline alternative** — sticky year column left, vertical line with dots, cards alternating left/right, ScrollTrigger draws line via `stroke-dashoffset`, each entry `translateX(-40px) opacity-0 → rest` as dot hits center.

### Custom cursor
- [ ] **Custom blended cursor** mounted in `App.vue` via teleport. Two elements (dot + lag ring), `gsap.quickTo` for follow, `mix-blend-mode: difference`. Hide on `pointer: coarse`.
- [ ] **Variants on hover** via `data-cursor="view"` attribute — scales to 4× with "View →" text over cards, shrinks to 0.5× precision dot over text.
- [ ] **Magnetic buttons** — on `mouseenter`, GSAP pulls button/card 15–30% toward cursor, snaps back on leave. Apply to Contact, project cards, primary CTAs.

### Motion refinement (reduce, don't add)
- [ ] **Reduce `AnimatedContent` distance 700 → 60–120** — `HomeVisual.vue:32`, `ProjectHeader.vue:62`. 700px slide feels like "loading" not "introducing." Pair with 4–8px `filter: blur()` → 0 entrance. `duration: 0.6–0.9s`, `ease: expo.out` or custom `cubic-bezier(.16,1,.3,1)`.
- [ ] **Replace 700px slide with `clip-path` reveal** — `gsap.from(img, { clipPath: 'inset(0 100% 0 0)', duration: 1.2, ease: 'power4.out' })`.
- [ ] **Scroll-linked parallax on hero photo** — `yPercent: -15-20` with `scrub: true`. 5 lines of GSAP.
- [ ] **Parallax on project screenshots** — inside each bento tile, screenshot moves at `yPercent: -15` while card frame stays put → window-into-depth effect.
- [ ] **`ScrollFloat` scrub: true → scrub: 0.5** — smoother, throttled feel. Increase per-character y to ~40, stagger 0.04.
- [ ] **Stagger all lists** — project cards, tag pills (stagger from center), experience rows (stagger from top), passion sections.

---

## ✳️ B-TIER — Polish layer

- [ ] **Browser mockup frames** around project screenshots — `ProjectHeader.vue:75-80` uses plain `<img rounded-xl shadow-2xl>`. Wrap in faux Safari chrome:
  ```html
  <div class="rounded-md overflow-hidden bg-white/80 backdrop-blur shadow-[var(--shadow-card)]">
    <div class="flex gap-1.5 px-4 py-3 border-b border-black/5">
      <span class="h-3 w-3 rounded-full bg-[#ff5f57]"/>
      <span class="h-3 w-3 rounded-full bg-[#febc2e]"/>
      <span class="h-3 w-3 rounded-full bg-[#28c840]"/>
    </div>
    <img :src="illustration"/>
  </div>
  ```
  80% more "professional" for zero design cost.
- [ ] **Clip-path scroll reveals** on case-study images — `clip-path: inset(50% 0 50% 0) → inset(0)` scrubbed by ScrollTrigger. Image "opens" as you scroll into it.
- [ ] **Overlapping layouts on project pages** — let hero illustration break the column grid (`md:translate-x-12 md:-translate-y-8`), bleed one corner over a colored block behind.
- [ ] **Section transition dividers** — options:
  - Hairline `<div class="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-secondary-300/40 to-transparent">` with small brand mark
  - Angled `clip-path: polygon(0 0, 100% 4%, 100% 100%, 0 96%)` so sections "tuck under"
  - Curved SVG dividers per section, slightly different tinted background each
  - Scroll-pinned sticky section titles that slide up as the next section's title slides in
- [ ] **Mouse-follow spotlight on cards** — CSS vars `--x`, `--y` updated on `mousemove`, used in `::before` with `radial-gradient(400px at var(--x) var(--y), rgba(255,255,255,.2), transparent 40%)`. THE modern card effect (Linear, Vercel).
- [ ] **Mono accent font** — add JetBrains Mono / IBM Plex Mono for a 3-font system: code snippets, loader counter, scroll indicator label, `01/05` numbering, eyebrow labels (`font-mono uppercase text-xs tracking-[0.2em]`). Three fonts read as "designed"; two read as default.
- [ ] **Loading/intro screen (first visit only)** — 1.2–1.8s: black/cream panel with "Nathan Lemale" in Momcake, counter 0→100 bottom-right (real or faked while `fontsLoaded` + `heroImg.decode()` resolve), panel slides off via `clip-path` reveal. `sessionStorage` gated. Mount in `App.vue` with `v-if="!ready"`.
- [ ] **Animated project card color** — turn each card's `bg-*-secondary` into an animated mesh gradient (two slowly rotating radial gradients).
- [ ] **`<hr>` in `HomeVisual.vue:55`** — replace with an animated GSAP draw-in SVG line for character.
- [ ] **Resume link is invisible** — wrap PDF download in a button with a download icon that bounces on hover.
- [ ] **Tags get glassmorphism** — `bg-white/40 backdrop-blur border border-white/60` (also visually separates from buttons).

---

## 🟣 C-TIER — Premium additions

- [ ] **Dark mode toggle** — Tailwind 4 `@variant dark (&:where(.dark, .dark *))`, duplicate palette, `useDarkMode()` composable writing `class="dark"` on `<html>`, persist to `localStorage`. Header toggle with sun↔moon GSAP morph. Use `document.startViewTransition(...)` for a smooth swap. Orange brand color gains impact on dark — lean into it.
- [ ] **`Flip` shared-element project card → project header** — `ProjectCard` logo + color swatch morph into `ProjectHeader` via `Flip.getState()` → `router.push` → `Flip.from(state)` in next page's `onMounted`.
- [ ] **Integrate Lenis with `gsap.ticker`** — ensures every ScrollTrigger stays perfectly synced with smooth scroll.
- [ ] **Blur-up LQIP placeholders** on images — `bg-gradient-to-br from-X to-Y` skeleton + `loading="lazy"` (also covered in technical audit).
- [ ] **`::selection` styling** — `background: var(--color-primary-500); color: white;`. 30 seconds, establishes brand identity on text selection.
- [ ] **Custom scrollbar** — thin, with `primary-500` thumb.

---

## 🎨 BRAND IDENTITY — pick one and commit

### Use `primary-500` (#FF7721) as a real accent
Currently defined but barely surfaces. The UI reads monochrome blue-grey.
- [ ] Hero headline accent words → `text-primary-500` + animated underline draw
- [ ] Link underlines (`scaleX` 0→1 on hover) in `primary-500`
- [ ] Active nav indicator, focus rings, scroll progress bar
- [ ] Count-up numbers on stats strip
- [ ] `01`–`05` numbering on bento tiles
- [ ] Custom cursor dot
- [ ] `::selection`
- [ ] Hover state of the Contact CTA (currently uses the softer `primary-400`)
- [ ] Per-project palette takes over: when on a project page, header bar / scrollbar / cursor accent gain the project's `primary` color

### Add a complementary accent (2-color system, used 5% of the time)
Options: cyan `#6EE7FF`, teal `#0E5E5C` / `#21C2B0`, violet `#6B4EFF`, desaturated purple `#3F5167`. Used on hover states, dark-mode primary surfaces, `from/to` gradients only.

### Pick ONE recurring visual signature and deploy it 5–7 places
Three candidates (pick one, commit fully):

1. **Orange slash `/`** — in the logo, between menu items in the footer, as divider between section numbers (`01 / 05`), cursor's hover state, section separators
2. **Hand-drawn squiggle** — under accent words, in section dividers, decorating the scroll indicator. Custom SVG with GSAP `drawSVG` on view.
3. **Brutalist data strip** at top of every page — `LAT 48.85 / LON 2.35 / LOCAL 14:32 / STATUS available`, updates live. Adds personality with no decorative weight.

Bonus motifs to consider:
- **Orange arc / quarter-circle** appearing top-right of hero, bottom-left of About photo, behind project numbers — GSAP `drawSVG` on entry
- **Bracket frame `[ ]`** around key headings (nod to code)
- **Cursor blink character `_`** (from TextType) repurposed as bullet, list marker, branding stamp in footer

---

## 📋 PRIORITIZED ROADMAP (Impact ÷ Effort)

### Week 1 — Foundations
1. Token refactor (radius, shadow, spacing, type scale, `.page-container` utility)
2. Gradient mesh + noise backdrop
3. `primary-500` used as real accent everywhere + `::selection` + custom scrollbar
4. Glassmorphic header with scroll-reactive state

### Week 2 — Motion
5. Route transitions (GSAP curtain or Vue Transition + hooks)
6. Hero rework — kill TextType cycling, one bold Momcake statement, photo treatment, scroll indicator, two CTAs
7. Custom cursor + magnetic CTAs
8. Tame existing animations (distance 700 → 60–120, ScrollFloat `scrub: 0.5`)
9. Stagger on lists + parallax on hero + project screenshots

### Week 3 — Content reframe
10. Bento grid for projects with screenshots, numbering, hover reveal, 3D tilt, colored shadows
11. About bento (passions) + stats strip with count-up + pull quote
12. Reduce DecryptedText to 2–3 instances
13. Pre-footer CTA + redesigned footer with giant wordmark + AVAILABLE FOR WORK marquee
14. Experience section cross-fade + sliding active indicator

### Week 4 — Polish
15. Browser mockup frames for screenshots
16. Clip-path scroll reveals on case-study images
17. Section divider hairlines
18. Mouse-follow spotlight on cards
19. Mono accent font integration
20. Intro/loading screen (first visit)
21. Commit to ONE signature motif (slash / squiggle / data strip)

### Backlog
22. Dark mode toggle
23. `Flip` shared-element transition project card → project header
24. Animated mesh-gradient project card colors

---

## ✅ WHAT TO KEEP (don't rebuild)

The bones are good:
- **Per-project color tokens** (`--color-medali-primary` etc.) are smart — push them harder, don't replace
- **ScrollFloat / SplitText / AnimatedContent primitives** are solid — feed them better content (real `<h2>` semantics, fewer DecryptedText accents), dial distances down 4–5×
- **Route structure + component decomposition** need no surgery — the visual layer above them does

The gap isn't more animation — it's **fewer, more deliberate animations** on top of a stronger typographic + color foundation, with **one signature motif** you commit to everywhere.
