# Technical Audit — Consolidated TODO

Consolidated findings from 4 independent technical audits (Vue 3 + Vite + TS + Tailwind 4 + GSAP portfolio). Items are deduplicated and prioritized. Each entry references the specific file/line where applicable.

---

## 🔴 CRITICAL BUGS (fix first)

### Router
- [x] **`scrollBehavior` returns a never-resolving Promise** — `src/router/index.ts:61-71`. The branch for `/projects` creates `new Promise(() => { ... })` that never calls `resolve`, so Vue Router hangs its scroll restoration. Also `router.push` inside `scrollBehavior` is an anti-pattern.
  - Fix: remove the branch, add a proper route redirect `{ path: "/projects", redirect: { name: "Home" } }`, and return `{ top: 0, left: 0 }`.
- [ ] **Root `/` redirects to `/home`** — creates canonical ambiguity with the sitemap (which lists `/`) and adds an extra navigation on every entry. Serve `HomeView` directly at `/`.

### Animation lifecycle
- [x] **`AnimatedContent.vue` kills ALL ScrollTriggers globally** — `src/Animations/AnimatedContent/AnimatedContent.vue:94,129` calls `ScrollTrigger.getAll().forEach(t => t.kill())` in both the watcher and `onUnmounted`. This destroys every trigger on the page (ScrollFloat, SplitText, sibling AnimatedContents).
  - Fix: store the instance's own tween/ScrollTrigger and kill only that: `tween?.scrollTrigger?.kill(); tween?.kill();`
- [x] **`TextType.vue` registers `onBeforeUnmount` inside `onMounted`** — `src/TextAnimations/TextType/TextType.vue:139-152`. Only the observer cleanup is guarded; the infinite cursor blink tween (`repeat: -1`) is never killed → tween leak per remount.
  - Fix: register at setup root, call `gsap.killTweensOf(cursorRef.value)` in cleanup.
- [ ] **`ScrollFloat.vue` never clears `will-change`** — `src/TextAnimations/ScrollFloat/ScrollFloat.vue:71`. Leaves `will-change: opacity, transform` on every character permanently, keeping GPU layers promoted. Match `SplitText.vue:135` which properly calls `clearProps: "willChange"`.
- [ ] **`ScrollFloat.vue` watcher leaks old tweens** — kills the old `ScrollTrigger` but keeps the tween reference alive. Store and kill the tween too.
- [ ] **`AutoSlidingPictures.vue` rAF can race with unmount** — add a mounted flag + early-return in `animate()`; cancel at the top of the watch callback.

### Component props / broken behaviors
- [x] **Wrong prop names passed to `<SplitText>`** — `src/components/projects/ProjectHeader.vue:44-45,47` and `src/views/AboutView.vue:31-32` use `:split="true"` and `:animation-duration="0.5"` but the component expects `split-type` and `duration`. Animations are silently broken.
- [x] **`ButtonComponent` hover arrow broken** — uses `group-hover:` classes but the parent `<button>` lacks the `group` class; arrow never appears on hover.
- [x] **`TextType.vue` watcher feedback loop** — `immediate: true` fires before mount; watcher deps include values it writes to (`displayedText`, `currentCharIndex`, `isDeleting`) creating a restart loop. Also the "pause after delete" branch uses an empty `setTimeout` callback, stalling the animation after the first cycle.

### Assets / fonts / CSS
- [x] **Missing font file `Momcake-Thin.otf`** — `src/assets/main.css:107-108` references it but only `Momcake-Bold.otf` exists. Every `family-momcake`/`font-momcake` class 404s and falls back.
- [x] **`@font-face` path wrong** — `src/assets/main.css` uses `../assets/fonts/...` which resolves to `src/fonts/...` (doesn't exist). Should be `./fonts/...`.
- [x] **Undefined CSS variables on `body`** — `src/assets/main.css:113-114` uses `var(--color-text)` and `var(--color-layout-100)`, but theme defines `--color-text-primary` and `--color-background-100`.
- [ ] **`.family-momcake` class referenced but not defined anywhere** — no-op in `HomeView.vue` and other places.
- [x] **Confluence SVG missing `?url` suffix** — `src/views/Projects/MedaliView.vue:14`. Every other SVG import uses `?url`; fragile without.

### GSAP SplitText licensing
- [x] **Verify `gsap/SplitText` license** — historically a paid Club GreenSock plugin. As of GSAP 3.13 it is free; confirm the installed version resolves properly at runtime, otherwise the About / project page title animations fail silently.

### SEO / deployment
- [x] **`public/robot.txt` → rename to `robots.txt`** — crawlers fetch `/robots.txt`; current file is ignored.
- [x] **`public/sitemap.xml` has broken URLs:**
  - `/projects/area21` → real route is `/projects/area-21`
  - `/projects` listed but no such route exists
  - Host mismatch: sitemap uses `nathanlemale.com` while `robot.txt` uses `www.nathanlemale.com`
  - Missing `/home`, `lastmod` timestamps in the future
- [x] **`vercel.json` rewrite is too broad** — `{ "source": "/(.*)", "destination": "/" }` catches static assets and destination should be `/index.html`. Use `/((?!.*\\.).*)` → `/index.html`, or rely on Vercel's built-in SPA fallback.

### User-facing typos
- [x] `src/views/AboutView.vue:44` — "piece l of furniture" → "piece of furniture"
- [x] `src/views/AboutView.vue:71` — "Twenty One Piots" → "Twenty One Pilots"
- [x] `src/views/AboutView.vue:73` — "I can't wait classfor their next album!" → remove stray `classfor`
- [x] `src/views/Projects/MedaliView.vue:36` — "Hostpital" → "Hospital"
- [x] `src/views/Projects/Area21View.vue:31` — "web oage" → "web page"
- [x] `src/staticData/Experiences.ts` — "diplome" → "diploma", "profesionals" → "professionals"
- [x] `src/components/layout/FooterComponent.vue:8` — malformed `mailto:` (`body=Test%message` → invalid percent-encoding; use `Test%20message` or remove placeholder)
- [x] `src/components/layout/FooterComponent.vue:36` — hardcoded year `2025` → use `new Date().getFullYear()`
- [x] `src/views/Projects/BombermanView.vue:97` — alt text "Medali admin page" (wrong project)
- [x] `src/views/Projects/BombermanView.vue:84` — `bg-medali-primary` should be `bg-bomberman-primary`

### Layout
- [x] **`NotFoundView.vue:14` uses `h-screen`** — creates overflow under the fixed 70px header (`App.vue:9` adds `pt-[70px]`). Use `h-[calc(100vh-70px)]`.
- [x] **No `<h1>` on `HomeView`** — and `AboutView.vue:59` uses `<h1>` for a subsection. Add a proper single `<h1>` per page.

---

## 🟠 PERFORMANCE

### Bundle / code splitting
- [x] **Add route-level lazy loading** — `src/router/index.ts` imports every view statically. Convert all non-Home routes to `() => import("@/views/...")`. Expected major bundle reduction.
- [x] **Add `build.rollupOptions.output.manualChunks`** in `vite.config.ts`:
  ```ts
  manualChunks: {
    gsap: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText'],
    vue: ['vue', 'vue-router'],
    icons: ['@tabler/icons-vue'],
  }
  ```
- [x] **Gate `vite-plugin-vue-devtools` to dev only** — `vite.config.ts:11` currently loads it unconditionally.
- [x] **Centralize GSAP plugin registration** — `AnimatedContent`, `ScrollFloat`, `SplitText`, `TextType` all call `gsap.registerPlugin(...)` at module scope. Move to `src/main.ts` (or `src/lib/gsap.ts`).
- [ ] **Verify `@tabler/icons-vue` tree-shaking** — inspect with `rollup-plugin-visualizer`. If the full barrel ships, switch to per-path imports: `import IconHome from "@tabler/icons-vue/dist/esm/icons/IconHome.mjs"`.

### Unused dependencies (drop them)
- [x] `lenis` — referenced in docs but never imported
- [x] `@vueuse/core` — never imported
- [x] `@vercel/analytics` — installed but never called (either `inject()` in `main.ts` or remove)
- [x] `@vitejs/plugin-vue-jsx` — no JSX/TSX files in the project
- [x] `autoprefixer` — Tailwind v4 + Lightning CSS handles prefixing
- [x] `@types/jsdom`, `jsdom`, `@vue/test-utils`, `start-server-and-test` — no tests exist
- [x] `eslint-plugin-prettier` — conflicts with `@vue/eslint-config-prettier/skip-formatting`

### Media optimization (≈60 MB of raw assets in `src/assets/images/`)
- [ ] **Re-encode GIFs to MP4/WebM**
  - `Flare/FlarePathfinding.gif` — 26 MB → ~1–2 MB as MP4
  - `Flare/PlayerPreview.gif` — 2.3 MB
- [ ] **Compress/convert photos to WebP/AVIF**
  - `BlossomFace.jpg` — 1.8 MB (displayed ≤300px)
  - `BlossomLeft.jpg` — 2.2 MB (displayed ≤30vw)
  - `Bomberman/GameIntro.png` — 548 KB
  - All project logos / illustrations
- [ ] **Re-encode videos with posters**
  - `Bomberman/Preview.mp4` — 13 MB
  - `Bomberman/Gameplay.mp4` — 9.4 MB
  - `Dotfiles/Preview.mp4` — 5.1 MB
- [ ] **Move videos to `/public/`** (or CDN) — currently bundled by Vite's asset pipeline
- [ ] **Add `vite-imagetools`** (or similar) for automatic responsive `<picture>` + `srcset` generation
- [ ] **Add `loading="lazy" decoding="async"`** to every `<img>` except the LCP hero
- [ ] **Add explicit `width`/`height`** to all images to prevent CLS
- [ ] **`<video>` tags missing `playsinline preload="metadata"` + `poster`** — `ProjectHeader.vue:81`, `BombermanView.vue:98`, Medali/Dotfiles views. Without `playsinline`, autoplay breaks on iOS Safari; without `preload="metadata"`, the full file is fetched on page load.

### Fonts
- [x] **Convert `.ttf` → `.woff2`** (~40% smaller)
- [x] **Add `font-display: swap`** to all `@font-face` declarations
- [ ] **Preload fonts** in `index.html`: `<link rel="preload" as="font" type="font/woff2" crossorigin href="...">`
- [x] **Subset Montserrat** to Latin range (English-only site)

### Runtime performance
- [x] **`AutoSlidingPictures` runs rAF forever, off-screen too** — wrap in `IntersectionObserver`, stop rAF when not visible, also pause on `visibilitychange` (tab hidden).
- [x] **`AutoSlidingPictures` mutates reactive `translateX` every frame** — bypass reactivity, apply `containerRef.style.transform = ...` imperatively.
- [ ] **`SplitText.vue` watcher reinits on every parent render** — default `from: () => ({ ... })` produces a new object reference each render, invalidating shallow compare. Watch only stable primitives, or stop watching callback props.
- [x] **`AnimatedContent.vue` deep watcher over primitives** — `deep: true` is wasted work; props never change in practice.
- [ ] **`DecryptedText` creates one IntersectionObserver per instance** — AboutView has 12+. Share a single observer via a composable (or `useIntersectionObserver` from VueUse).
- [ ] **`DecryptedText` is overused on AboutView** — 11+ instances, each with its own `setInterval`. Reduce to 2–3 impactful words.
- [ ] **`ScrollFloat` uses `scrub: true`** — consider `scrub: 0.5` for smoother, throttled updates.
- [x] **`ScrollTrigger.refresh()` missing on route change** — add `router.afterEach(() => ScrollTrigger.refresh())`.
- [ ] **Respect `prefers-reduced-motion`** — gate all GSAP animations, `TextType`, `DecryptedText`, `AutoSlidingPictures`.
- [ ] **`ExperienceSection.vue:12-16` uses runtime `new URL(..., import.meta.url)`** — bypasses Vite's hashed-asset pipeline. Replace with `import.meta.glob('/src/assets/images/Experiences/*', { eager: true, import: 'default' })`.

### Vercel caching
- [x] **Add `Cache-Control` headers in `vercel.json`** — hashed `/assets/*` → `public, max-age=31536000, immutable`; HTML → `no-cache`.
- [ ] **Provide proper favicon set** — `index.html` only references `/DotfilesLogoOutline.svg`. Add dedicated favicon + `apple-touch-icon` + 16/32 PNGs + `manifest.json`.

---

## 🟡 SEO & META

- [ ] **`index.html` has no meta tags beyond title** — add:
  - `<meta name="description">`
  - Open Graph: `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `og:type`
  - Twitter Card: `twitter:card`, `twitter:image`
  - `<link rel="canonical">`
  - `<meta name="theme-color">`, `<meta name="author">`
- [ ] **Install `@unhead/vue`** for per-route `<title>` and meta management. Currently every route shows "Nathan LEMALE".
- [ ] **Add JSON-LD `Person` schema** for rich search results on a personal portfolio.
- [x] **Heading hierarchy broken across all routes**
  - `HomeView`: no `<h1>` anywhere
  - `AboutView`: title via `SplitText` renders as `<p>`; `<h1>` is used on a subsection
  - Project pages: `<p>` for project name via `SplitText`/`ProjectHeader`
  - `ScrollFloat` renders `<h2>`, but `SplitText` renders `<p>` — make both accept a `tag` prop
  - `ProjectCard` uses `<h2>` for the description and `<p>` for the project name — inverted
- [ ] **Generic / wrong alt texts — fix throughout:**
  - `HomeVisual.vue:43` — `"Hero Image"` → descriptive
  - `ProjectCard.vue:38` — `"Project Logo"` → `${name} logo`
  - ~~`ProjectHeader.vue:79` — hardcoded `"Medali illustration"` on every project~~ ✅
  - `AutoSlidingPictures.vue:75` — `"Sliding Image"` → use `imgObj.name`
  - `PassionSection.vue:17` — `"Project Image"` (wrong context)
  - `AboutView.vue:24` — `"About View Image"`
  - `HeaderComponent.vue:28` — `"Logo"` → `"Nathan LEMALE — Home"`
  - ~~`BombermanView.vue:97` — `"Medali admin page"` (wrong project)~~ ✅
- [ ] **Soft 404** — Vercel returns 200 for unknown paths. Consider an edge function to return 404 status for SEO tools.

---

## 🟢 ACCESSIBILITY

- [ ] **Add a skip-to-content link** in `App.vue` before the header
- [ ] **Replace clickable `<div>`/`<img>` with semantic elements:**
  - `HeaderComponent.vue:28` — logo `<img @click>` → wrap in `<router-link>`
  - `HeaderComponent.vue:47-48` — nav `<a @click>` without `href` → `<router-link>`
  - `HeaderComponent.vue:50-55` / `FooterComponent.vue:34` — "Contact me" → use `<a href="mailto:...">` directly
  - `ExperienceRow.vue:17-31` — clickable `<div>` → `<button>`
  - `ExperienceSection.vue:29-35` — experience logo `<img @click>` → `<a>` or `<button>`
  - `ProjectCard.vue` — `router.push` on `<div>` → wrap in `<router-link>`
  - `FooterComponent.vue:17-28` — icon-only Github/LinkedIn → `<a href=... aria-label="...">`
- [ ] **Mobile menu accessibility** — `HeaderComponent.vue:31-39`
  - Add `:aria-expanded="menuOpen"`, `aria-controls="mobile-nav"`
  - Swap `aria-label` between "Open/Close menu"
  - Add focus trap + return focus to trigger + Escape to close
  - Drawer needs `role="dialog"` / `aria-modal="true"`
  - Hamburger should animate to an X (currently static bars)
- [ ] **Focus indicators** — `focus:outline-none` used without `:focus-visible` replacement (`HeaderComponent.vue:53`, `ButtonComponent.vue:23`)
- [ ] **Decorative icons need `aria-hidden="true"`** — `ExperienceRow.vue:35` chevron, Tabler icons inside buttons
- [ ] **Color contrast failure** — `--color-subtitle: #bcbcbc` on white = 1.9:1 (fails WCAG AA). Darken or restrict usage.
- [ ] **`DecryptedText`'s `sr-only` span announces the scrambling text** — announce only the final decoded text
- [ ] **`<iframe>` (YouTube) titles** — MedaliView/FlareView/BombermanView use generic `"YouTube video player"`. Provide project-specific titles.
- [ ] **`<video autoplay>` should respect `prefers-reduced-motion`**
- [ ] **Header nav missing landmarks / `<footer>` tag in FooterComponent is a `<div>`**

---

## 🔵 CODE QUALITY

### Props & typing
- [ ] **Unify `defineProps` style** — mixed runtime object style (`ProjectCard`, `ButtonComponent`, `ExperienceRow`, `TagComponent`, `ProjectHeader`, `AutoSlidingPictures`, `PassionSection`) vs TS-generic style (`AnimatedContent`, `FadeContent`, text animations). Standardize on `defineProps<T>()` + `withDefaults`.
- [ ] **`ButtonComponent.vue:12-14`** — `link: { type: Function }` anti-pattern. Replace with `defineEmits<{ click: [] }>()` and let parents bind `@click`.
- [ ] **`ExperienceRow.vue`** — no `required` fields; type everything explicitly.
- [ ] **`ScrollFloat.vue:26`** — prop named `children` (React leakage). Rename to `text`.
- [ ] **`staticData/Experiences.ts`** — add an explicit `interface Experience` and export the array with that type; `logo`/`technos` are optional on some entries.
- [ ] **`SplitText.vue:59-62`** — wraps GSAP internals in `ref()`; should be plain `let` (non-reactive). Same for other GSAP object refs.
- [ ] **`ExperienceRow.vue:14`** — `isHovered` state can be replaced with CSS `:hover` / `group-hover`.

### Navigation patterns
- [ ] **Route names** — mixed casing and spaces (`"Area 21"`, `"Home"`, `"notFound"`). Normalize to kebab-case (`home`, `about`, `area-21`).
- [ ] **Use `<router-link>` everywhere** instead of `router.push` in click handlers (Header, ProjectCard, ButtonComponent).
- [ ] **Add `<Transition>` wrapper around `<RouterView>`** — route changes currently snap.

### Dead code / cleanup
- [x] **`HomeView.vue:76-90`** — unused scoped classes `.my-big-text`, `.scroll-float-text`, `.text-override-size` (all `!important`). Delete.
- [x] **`NotFoundView.vue:17`** — commented-out code.
- [ ] **`ButtonComponent.vue`** — `IconUser` imported as default but likely dead if `icon` is always passed.
- [ ] **Duplicate `env.d.ts` and `vite-env.d.ts`** — `vite-env.d.ts` also references unavailable `vite-svg-loader`. Delete duplicate.
- [ ] **`.eslintrc.cjs` coexists with `eslint.config.ts`** — legacy file requires `@rushstack/eslint-patch` (not in `package.json`), will crash. Delete legacy.
- [ ] **`nginx.conf`** — dead weight (Vercel is the deploy target).
- [ ] **`.stylelintrc.json`** present but no `stylelint` dep or script. Wire up or remove.
- [ ] **`v-html` on static data** — `ExperienceSection.vue:39`. Switch to `{{ }}` interpolation.

### CSS
- [x] **Global `p { text-align: justify }` in `main.css:83`** — produces rivers of whitespace in narrow containers and has no `hyphens: auto`. Switch to `text-align: start` or add `hyphens: auto; overflow-wrap: break-word;`.
- [x] **Base paragraph size `0.875rem` bumped to `1rem` only above 1401px** — inverts progressive enhancement. Use `clamp(0.875rem, 0.8rem + 0.3vw, 1rem)`, drop the magic 1401px breakpoint in favor of Tailwind's `2xl`.
- [ ] **Global text color for all `p, span, h1-h6` is `--color-secondary-300`** — flattens hierarchy. Give headings `--color-text-primary`.
- [x] **Momcake loaded as Thin but used with `font-bold`/`font-extrabold`** — produces synthetic bolding. Either load bold weight or remove bold utilities from Momcake elements.
- [ ] **`border-t-0.5` in `HomeVisual.vue:55`** — not a Tailwind default.
- [ ] **Extract repeated layout padding** (`px-[10vw] py-8 md:px-[15vw]`) into a `@layer components` utility. Also standardize breakpoints (Header / content use `md`, Hero / ProjectHeader use `lg`) and footer padding (`13vw` is the outlier).
- [ ] **Standardize border radius** — currently 5+ different values (`rounded-lg`, `xl`, `2xl`, `3xl`, `4xl`, `full`). Pick 3 tokens.
- [ ] **Standardize gap scale** — currently 10 different gap values, no consistent vertical rhythm.

### Inconsistent imports
- [ ] **`App.vue:4`** uses relative path while line 3 uses `@/` alias. Standardize on `@/`.

---

## ⚙️ BUILD & DEVOPS

- [ ] **Lint script broken for `.vue`** — `package.json`: `"lint": "eslint ./src --ext .ts"`. `--ext` is ignored in ESLint 9 flat config AND explicitly excludes `.vue`. Change to `"lint": "eslint ."` (flat config globs come from `eslint.config.ts`).
- [ ] **ESLint using `flat/essential`** (loosest) — upgrade to `flat/recommended` to catch more issues.
- [ ] **`npm run format` skips top-level files** — extend to `prettier --check .`.
- [ ] **No `engines` field / `.nvmrc`** — add `"engines": { "node": ">=22" }`.
- [ ] **Add a bundle analyzer** — `rollup-plugin-visualizer`.
- [ ] **`tsconfig.json` and `tsconfig.app.json` both declare `paths`** — drift risk. Keep in one place.
- [ ] **Enable stricter TS flags** — `noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`.
- [ ] **Add CI (GitHub Actions)** for PR-time type-check + lint + format. Would have caught most typos and the Confluence `?url` issue.
- [ ] **No global error handler** — `main.ts` doesn't set `app.config.errorHandler` or handle router errors.

---

## 📋 RECOMMENDED ORDER OF EXECUTION

1. **Fix all critical bugs** (router, AnimatedContent, font/CSS variables, SplitText props, mailto, typos, sitemap, robots.txt, vercel rewrite)
2. **Add route lazy loading + chunk splitting** (biggest perf win, ~5 min of work)
3. **Optimize media** (images → WebP, GIFs → MP4, add lazy loading/width/height)
4. **Remove unused dependencies**
5. **SEO meta (`@unhead/vue`, OG tags, JSON-LD, fix heading hierarchy + alt texts)**
6. **Accessibility pass** (skip link, `<router-link>` everywhere, mobile menu ARIA, focus styles)
7. **Code quality cleanup** (unify prop style, remove dead code, fix CSS inconsistencies)
8. **DevOps** (lint script fix, CI, caching headers)
