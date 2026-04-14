# UI/UX Audit — Consolidated TODO

Consolidated findings from 4 independent UI/UX audits. Items are deduplicated and prioritized. Each entry references the specific file/line where applicable.

---

## 🔴 P0 — CREDIBILITY / SHIP-BLOCKERS

### Content & copy typos
- [x] `src/views/AboutView.vue:44` — "voice-activated piece l of furniture" (stray `l`)
- [x] `src/views/AboutView.vue:71` — "Twenty One Piots" → "Twenty One Pilots"
- [x] `src/views/AboutView.vue:73` — "I can't wait classfor their next album!" (stray `classfor` from a broken Vue binding)
- [x] `src/views/Projects/MedaliView.vue:36` — "Hostpital bed management" → "Hospital"
- [x] `src/views/Projects/BombermanView.vue:87` — "camera only move" → "moves"
- [x] `src/views/Projects/BombermanView.vue:91` — "every enemies" → "every enemy" / "all enemies"
- [x] `src/views/Projects/BombermanView.vue:97` — `alt="Medali admin page"` on a Bomberman screenshot (copy-paste bug)
- [x] `src/components/layout/FooterComponent.vue:8` — mailto still contains placeholder `Test%20subject` + `Test%message` (also invalid `%m` encoding)
- [x] `src/components/layout/FooterComponent.vue:36` — hardcoded year `2025` → use `new Date().getFullYear()`

### Broken styling / wrong-color leaks
- [x] **Momcake-Thin rendered with `font-bold` / `font-extrabold`** — `main.css:105-108` only loads `Momcake-Thin.otf`, but every display heading (`HomeView.vue:22,29`, `ProjectCard.vue:40,42`, `ExperienceRow.vue:41`, `MedaliView.vue:71`) applies `font-bold` or `font-extrabold`. Browsers synthesize bold on a thin font → blurry/muddy display headings. **This is the single biggest visual quality regression on the site.**
  - Fix: load a real Momcake Bold/Extrabold weight, OR remove the bold utilities from `family-momcake` elements.
- [ ] **`family-momcake` vs `font-momcake` inconsistency** — `HomeView.vue:22` uses `family-momcake`, `ExperienceRow.vue:41` uses `font-momcake`. Neither is registered in Tailwind's `@theme`; at least one renders in Montserrat silently.
- [x] **Cross-project color leak** — `src/views/Projects/BombermanView.vue:84` uses `bg-medali-primary` (dark blue) on the Bomberman page. Should be `bg-bomberman-primary`.
- [x] **Body paragraph size is 14px**, not 18px — `main.css:80-83` sets `font-size: 0.875rem` with a misleading `/* 18px */` comment. Only viewports >1400px bump to 1rem (16px). All body copy site-wide looks like fine print.
  - Fix: baseline `p { font-size: 1rem; line-height: 1.6; }`; bump to 1.0625rem (17px) on desktop. Fix the misleading comment.
- [x] **Footer links invisible on dark background** — `FooterComponent.vue:31-34` has no text color; links inherit global `--color-secondary-300` (#45505F) on a `bg-secondary-300` footer → effectively invisible. Add `text-text-secondary hover:text-primary-400 hover:underline transition-colors`.
- [x] **`bg-gradient-to-r` with no color stops** — `HeaderComponent.vue:51` Contact CTA. Gradient class is a no-op over flat `bg-primary-400`. Either remove the class or add `from-primary-400 to-primary-500`.

### Semantic / structural bugs
- [x] **ProjectCard heading hierarchy inverted** — `src/components/homepage/ProjectCard.vue:41-42`:
  ```
  <h2 class="text-sm md:text-lg">{{ description }}</h2>   ← small descriptor
  <p class="!text-3xl font-bold">{{ name }}</p>           ← project name
  ```
  Swap: name → `<h3>`, description → `<p class="text-sm text-subtitle">`.
- [ ] **ProjectCard not keyboard-activatable** — `ProjectCard.vue:32` is a `FadeContent` div with `@click="router.push(...)"`. No `tabindex`, no `role="link"`, no focus ring, no middle-click. Wrap in `<router-link>`.
- [x] **No `<h1>` on `HomeView`** — the TextType greeting doesn't render as `<h1>`. Add one.
- [x] **`AboutView.vue:59` uses `<h1>` for a subsection** ("Outside work, I'm a...") with `underline` styling that reads like a broken link. Demote to `<h2>`, remove underline.
- [ ] **`ScrollFloat` section titles have no heading tag** — "Explore my experiences", "Discover my projects", "What is Medali" etc. render visually but not semantically. Wrap in `<h2>` or let `ScrollFloat` accept a `tag` prop.
- [x] **`SplitText` renders titles as `<p>`** — used for page titles ("About me", project names in `ProjectHeader`). Should support a `tag` prop so pages can declare proper `<h1>`.

---

## 🟠 P1 — ACCESSIBILITY (WCAG violations)

### Keyboard / semantic elements
- [ ] **Nav uses `<a>` without `href` + `@click`** — `HeaderComponent.vue:47-48,52`. Not keyboard-focusable, not crawlable. Replace with `<router-link>` (Footer already does it right).
- [ ] **`ExperienceRow` is a `<div>` with `@click`** — `ExperienceRow.vue:18`. Not focusable, not keyboard-operable. Render as `<button type="button">` (or `role="tab"` + arrow-key navigation since the list behaves as a tablist).
- [ ] **Experience logo `<img>` with `@click`** — `ExperienceSection.vue:29-35`. Wrap in `<a>` / `<button aria-label="Open {{title}} website">` and add an external-link icon affordance.
- [ ] **Logo `<img @click>`** — `HeaderComponent.vue:28`. Wrap in `<router-link>`.
- [ ] **Icon-only buttons missing accessible names** — Footer GitHub/LinkedIn (`FooterComponent.vue:17-28`) — bare `<svg>` with `@click`. Wrap in `<a aria-label="GitHub profile" rel="noopener noreferrer">`.
- [x] **`<a href="#">` Contact pattern** — ~~`HeaderComponent.vue:52`~~, ~~`FooterComponent.vue:34`~~. Footer fixed with direct `<a href="mailto:...">`. Header still uses `<a href="#">`.

### Focus indicators
- [ ] **`outline-none` everywhere without `:focus-visible` replacement** — `ButtonComponent.vue:23`, `HeaderComponent.vue:32,51`. WCAG 2.4.7 violation. Add globally:
  ```css
  *:focus-visible { outline: 2px solid var(--color-primary-500); outline-offset: 2px; }
  ```
  Or `focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2` on all interactive elements.

### Mobile menu
- [ ] **Hamburger has no open/close animation** — `HeaderComponent.vue:36-38`. Three static bars; no feedback that the menu is open. Bind classes on `menuOpen` to morph into an X.
- [ ] **Hamburger `aria-label` is static** — always "Open menu". Bind `:aria-label="menuOpen ? 'Close menu' : 'Open menu'"`, add `:aria-expanded="menuOpen"`, `aria-controls="primary-nav"`.
- [ ] **Drawer has no focus trap, no Escape-to-close, no body-scroll lock, no close button** — `HeaderComponent.vue:42-58`. Add focus trap, `@keydown.esc` handler, `overflow: hidden` on `<body>` while open, and an explicit close icon inside the drawer.

### Touch targets
- [ ] **Hamburger is ~24×27px** — `HeaderComponent.vue:31-39`. Below WCAG 2.5.5 (44×44px). Wrap in `<button class="p-3 min-w-[44px] min-h-[44px]">`.
- [ ] **Footer icon buttons** — wrap in `<a class="p-3 min-w-[44px] min-h-[44px]">`.
- [ ] **Experience rows on mobile** — `ExperienceRow.vue:39` uses `py-2`, `md:min-h-[65px]` only on `md+`. Mobile rows can be <36px. Add `min-h-[48px]` across all breakpoints.

### Other a11y
- [ ] **No skip-to-content link** in `App.vue`. Add as first focusable element.
- [ ] **No semantic landmarks** — views use bare `<div>`. Wrap route content in `<main id="main-content">`; `FooterComponent.vue:13` should be `<footer>`; section blocks in `<section aria-labelledby="...">`.
- [ ] **`window.open(url, "_blank")`** used in MedaliView, BombermanView, HomeVisual, ExperienceSection, FooterComponent without `rel="noopener,noreferrer"`. Older browsers leak `window.opener`.
- [ ] **External links missing `rel="noopener noreferrer"`**.
- [ ] **No `prefers-reduced-motion` handling** — GSAP animations, TextType, DecryptedText, AutoSlidingPictures all run unconditionally. Gate with `window.matchMedia('(prefers-reduced-motion: reduce)').matches`.
- [ ] **ExperienceRow active state = hover state** — `ExperienceRow.vue:20,22` both apply `bg-gray-100`. After clicking and moving the mouse, you can't tell what's selected. Active = `bg-primary-400/20 border-l-2 border-primary-500`; hover = lighter.
- [ ] **Generic / wrong `alt` text** site-wide:
  - `HomeVisual.vue:43` — "Hero Image"
  - `AboutView.vue:24` — "About View Image"
  - `ProjectCard.vue:38` — "Project Logo" → `${name} logo`
  - `PassionSection.vue:17` — "Project Image" (wrong context — it's an icon)
  - `ProjectHeader.vue:79` — hardcoded "Medali illustration" on every project
  - `AutoSlidingPictures.vue:75` — "Sliding Image" (use `imgObj.name`)
  - `HeaderComponent.vue:28` — "Logo" → "Nathan LEMALE — Home"
  - `BombermanView.vue:97` — "Medali admin page" (wrong project)
- [ ] **`<iframe>` titles are generic** — "YouTube video player" on Medali/Flare/Bomberman. Make project-specific (e.g., "Medali product demo").
- [ ] **Color contrast failures:**
  - `--color-subtitle: #bcbcbc` on white = 1.9:1 — fails WCAG AA (needs 4.5:1). Darken to ≥ #737373.
  - `--color-placeholder: #faf1e6` on white ≈ 1.05:1 — effectively invisible. Darken or restrict usage.
  - `ButtonComponent` `!text-text-secondary` (#f5f5f5) on light `colorClass` like `bg-bomberman-primary` (#b09378) = ~2.3:1 — fails AA. Add a `textColor` prop or compute contrast.

---

## 🟡 P2 — UX & READABILITY

### Layout & spacing
- [ ] **Inconsistent horizontal padding breakpoints** — Hero uses `px-[10vw] lg:px-[15vw]`, content uses `px-[10vw] md:px-[15vw]`, Footer uses `px-[13vw]`. Creates visible "edge jog" between md–lg on hero vs content.
  - Fix: extract a `.page-container` / `.page-gutter` utility (`@apply mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-20`). Apply everywhere including footer.
- [ ] **Hero forces `lg:h-[100vh]` + fixed 70px header → overflow** — `HomeVisual.vue:29` + `HeaderComponent.vue:25`. Content sits under the fixed header. Use `lg:min-h-[calc(100dvh-70px)]` (dvh avoids iOS mobile toolbar jank).
- [ ] **Footer is 60vh on mobile** — `FooterComponent.vue:14`. Absurdly tall for 3 links + 2 icons + copyright. Use `py-12 md:py-8`.
- [ ] **No max-width on prose** — project-page paragraphs (`MedaliView.vue:73-79`) stretch full 70vw. `AboutView.vue:27` already caps at `max-w-3xl` — inconsistent. Cap every prose block at `max-w-prose` / `max-w-3xl`.
- [ ] **`py-[3vw]` on project pages** — `MedaliView.vue:65`, `BombermanView.vue:52`. Viewport-width vertical padding is a trap (43px at 1440, 10px at 320). Use rem-based `py-12 md:py-20`.
- [ ] **`py-[10vw]` on hero** — same issue. Use `py-16 md:py-24`.
- [ ] **Vertical rhythm inconsistency** — Home uses `gap-16`/`gap-20`, AboutView uses `gap-6 md:gap-12`, project pages use `gap-8 md:gap-16`. Define `--space-section` tokens and reuse.
- [ ] **`gap-20` between project rows is 80px** — `HomeView.vue:31,39,55`. Breaks visual grouping. Reduce to `gap-8 md:gap-12`.
- [ ] **No xl/2xl breakpoints** — only one stray `xl:gap-12` in `ExperienceSection`. On 1920+ displays, the site stops adapting. Add `xl:` and `2xl:` treatments.

### Typography
- [ ] **Remove global `text-align: justify` on `<p>`** — `main.css:83`. Creates "rivers" of whitespace in narrow columns (e.g., Experience description `md:w-[300px]`). Use `text-align: left`; only justify deliberate long-form prose with `hyphens: auto`.
- [ ] **Define a typographic scale** — headings currently use ad-hoc utilities (`text-4xl`, `text-2xl`, `text-xl`, scoped `40px` inline). Define `--text-display / h1 / h2 / h3` tokens.
- [ ] **Remove underline from "Outside work" heading** — `AboutView.vue:59`. Reserve underline for links.
- [ ] **Global line-height** — default browser `~1.2` on 14px justified text feels cramped. Set `p { line-height: 1.6 }` globally.
- [ ] **All text colored `--color-secondary-300`** — `main.css` applies `color: var(--color-secondary-300)` to `p, span, h1-h6`. Headings should be stronger (`--color-text-primary: #141515`) to build hierarchy.
- [ ] **Hero typewriter `text-xl md:text-4xl`** — `HomeVisual.vue:53`. 20px mobile H1 is small. Upgrade to `text-3xl md:text-5xl`.
- [ ] **Dead scoped CSS in HomeView** — `HomeView.vue:76-90` defines `.my-big-text`, `.scroll-float-text`, `.text-override-size` with `!important`; none are used. Delete.

### Component design
- [ ] **`ButtonComponent` `group-hover` broken** — `ButtonComponent.vue:35` uses `group-hover:*` but parent `<button>` lacks `group` class. Scoped CSS at lines 41-46 is a fragile workaround targeting an obfuscated class name. Also `md:opacity-0` means the arrow is invisible by default on desktop and never reliably appears; on touch devices it's permanently hidden.
  - Fix: add `class="group"` to the button, delete the scoped `<style>` block, decide whether the arrow is permanent or hover-only, apply consistently across breakpoints.
- [ ] **Button text can collide with arrow** — `ButtonComponent.vue:30-37`. Arrow absolutely positioned at `right-5` but label has no right padding. Add `pr-8` to the span or use flex layout with `ml-auto` arrow.
- [ ] **Button fixed `md:w-[300px]`** — `ButtonComponent.vue:23`. Short titles get awkward whitespace. Use `md:w-auto md:min-w-[240px]`.
- [ ] **Button takes `link` as `Function`** — `ButtonComponent.vue:12-14`. Breaks cmd-click / middle-click / right-click → copy URL. Render `<router-link>` for internal, `<a href>` for external. (Overlaps with technical audit.)
- [ ] **Tag and Button look identical** — `TagComponent.vue:8` and `ButtonComponent.vue:23` both `rounded-4xl`, similar padding, similar orange. Tags look clickable.
  - Fix: flatter, smaller tags — `rounded-md bg-primary-400/20 border border-primary-400 text-primary-500 text-xs uppercase tracking-wide px-3 py-1`.
- [ ] **ProjectCard `hover:scale-105` on 400px-tall card** — `ProjectCard.vue:34,37`. Jitters siblings on mobile. Reduce to `hover:scale-[1.02]` and apply to inner element only.
- [ ] **ProjectCard logos have no normalization** — `ProjectCard.vue:37`. 8% padding + different aspect ratios produces very different visual weights (Dotfiles outline vs Medali filled). Add `max-h-[60%]` + center.
- [ ] **ProjectCard fixed `h-[400px]`** — awkward at different widths. Use `aspect-[4/3]` / `aspect-square` + `min-h-[280px]`.

### Color & theme
- [ ] **`primary-500` (#FF7721) is barely used** — the brand orange. The UI reads muted. Use `primary-500` for primary CTAs and hover states on links; reserve `primary-400` for backgrounds/tags.
- [ ] **Hero `bg-background-200` → content `#FFF` transition is invisible** — only 2% lightness difference. Either widen contrast, add a divider (SVG wave / soft gradient), or unify backgrounds and section with spacing/shadow.
- [ ] **`border-t-0.5` in `HomeVisual.vue:55`** — not a Tailwind class, silently dropped. Use `border-t border-secondary-300/30` or explicit `style="border-top-width: 0.5px"`.

### Responsive
- [ ] **Hero stacks image above text on mobile** — `HomeVisual.vue:29` uses `flex-col ... lg:flex-row-reverse`. Entire first viewport is the photo before users see the headline. Flip with `flex-col-reverse` or shrink the photo on mobile (`w-1/2 mx-auto md:w-full`).
- [ ] **Experience list scrolls inside a 350/520px box on mobile** — `ExperienceSection.vue:50` `max-h-[350px] overflow-y-auto`. Nested scroll containers inside a page scroll is a touch anti-pattern. Drop `max-h` on mobile; on desktop add a bottom gradient fade (`mask-image`) to indicate more content.
- [ ] **Experience columns `md:w-[300px]` + `md:w-[70%]` overflow at md** — `ExperienceSection.vue:28,50`. 300px + 70% > 100%. Use `md:basis-1/3` + `md:basis-2/3` with `min-w-0`.
- [ ] **About avatar `h-[300px]` even on cramped tablets** — `AboutView.vue:21`. Consumes ~30% of width at 768-900px. Use `md:h-[220px] xl:h-[300px]`.
- [ ] **Hero padding at md breakpoint** — `HomeVisual.vue:29` uses `py-[10vw] lg:pt-0`. Between 768–1023px, mobile layout gets 100px+ vertical padding. Revise the breakpoint split.
- [ ] **Header desktop nav lacks explicit `ml-auto`** — `HeaderComponent.vue:44`. Layout depends on browser defaults. Add explicit `ml-auto` on the nav container at `md+`.

### Content & organization
- [ ] **No "Projects" link in nav** — `HeaderComponent.vue:47-49` has Home / About / Resume / Contact. Projects (the centerpiece) are only reachable by scrolling Home. Add a Projects link (anchor-scroll to `#projects` or a dedicated `/projects` index page).
- [ ] **Hero CTA is "About me"** — `HomeVisual.vue:84`. Wrong primary action for a portfolio. Lead with "See my projects" (primary) + "Contact" or "About me" (secondary ghost).
- [ ] **No contact CTA on project pages or About** — visitors who scroll to the end of a project page are dead-ended. Add a "Let's work together" / "Contact me" section before the footer.
- [ ] **No scroll-to-top on long pages** — Medali/Bomberman are long with videos. Add a floating back-to-top button after ~600-800px of scroll.
- [ ] **"Next / previous project" affordance** — after reading one project, users are dumped at the footer with no path to the next.
- [ ] **`<iframe>` YouTube embeds don't have `loading="lazy"`** — `MedaliView.vue:82-90`, `BombermanView.vue:65-73`.
- [ ] **`<video autoplay loop muted>` in BombermanView has no controls** — `BombermanView.vue:98-100`. Users with motion sensitivity can't stop it. Add `controls` or respect `prefers-reduced-motion`.
- [ ] **Contact only triggers `mailto`** — users on desktop without a mail client hit a dead end. Also display the address as copyable text, or provide a contact form.

### Minor
- [ ] **Favicon is `DotfilesLogoOutline.svg`** — using the Dotfiles project logo as the site favicon. Use a dedicated site favicon.

---

## 🟢 P3 — CRITICAL CROSS-CUTTING (flagged in UI audit but overlaps with technical audit)

- [ ] **SSR / prerendering** — WebFetch returned only `<title>` for every URL. LinkedIn / Discord / Slack previews and Google indexing see a bare page. Add `vite-ssg` or `vite-plugin-prerender` for static prerender + `@unhead/vue` for per-route meta. *(Also in `AUDIT_TECHNICAL.md`.)*
- [ ] **Dead / invalid CSS** — `bg-gradient-to-r` without stops, `border-t-0.5`, undefined `--color-text` and `--color-layout-100` in `main.css:113-114`. *(Also in `AUDIT_TECHNICAL.md`.)*

---

## 📋 RECOMMENDED ORDER OF EXECUTION

1. **P0 Content & styling bugs** — typos, wrong alt texts, Momcake bold fix, 14px body → 16px, cross-project color leak, footer link contrast, hardcoded year, mailto placeholders. Quick wins, massive credibility impact.
2. **P0 Structure** — heading hierarchy (ProjectCard, HomeView h1, AboutView h1→h2), ProjectCard as `<router-link>`.
3. **P1 Accessibility** — `<router-link>`/`<button>` everywhere, focus-visible styles, mobile menu ARIA + focus trap + Escape, 44px touch targets, skip link, semantic landmarks.
4. **P1 Motion & contrast** — `prefers-reduced-motion`, darken subtitle/placeholder tokens, iframe titles, real alt texts.
5. **P2 Layout** — unify padding/gutter utility, fix hero height math, shrink mobile footer, cap prose width, typographic scale.
6. **P2 Components** — fix `ButtonComponent.group`, differentiate Tags from Buttons, ExperienceRow active vs hover, ProjectCard aspect-ratio.
7. **P2 Navigation & content** — Projects nav link, hero CTA hierarchy, scroll-to-top, per-page Contact CTA, next/previous project.
8. **P3** — SSR / prerendering (cross-cutting with technical audit).
