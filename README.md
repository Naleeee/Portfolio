# Portfolio

My personal portfolio: **[www.nathanlemale.com](https://www.nathanlemale.com)**

![Portfolio homepage](.github/screenshot.png)

## Stack

- **Vue 3** + **TypeScript**, pre-rendered to static HTML with **vite-ssg**
- **Tailwind CSS 4** for styling, **GSAP** for animations
- **vue-i18n** for English / French
- **Umami** (self-hosted) for privacy-friendly analytics

## Architecture

The site is self-hosted on my home server, with no inbound port opened.

```mermaid
flowchart LR
    dev[Push to main] --> gha[GitHub Actions<br/>build multi-arch image]
    gha --> ghcr[(GHCR)]
    ghcr -- pulled by --> wt[Watchtower]
    subgraph Home server
        wt -- restarts --> caddy[Caddy<br/>static files]
        cfd[cloudflared]
        umami[Umami + Postgres]
    end
    visitor((Visitor)) --> cf[Cloudflare edge<br/>TLS, CDN, DDoS]
    cf <-- outbound tunnel --> cfd
    cfd --> caddy
    cfd --> umami
```

- `Dockerfile` builds the site with Node 24 and serves `dist/` with Caddy.
- `Caddyfile` handles clean URLs, cache headers, the 404 page and the apex → `www` redirect.
- `.github/workflows/deploy.yml` publishes `ghcr.io/naleeee/portfolio:latest` on every push to `main`.
- The server side (tunnel, Watchtower, Umami) lives in [Naleeee/HomeServer](https://github.com/Naleeee/HomeServer).

## Development

Requires Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev          # dev server on http://localhost:5173
npm run build        # type-check + static build into dist/
npm run lint         # ESLint
npm run format       # Prettier check
```

Run the production image locally:

```sh
docker build -t portfolio .
docker run --rm -p 8080:80 portfolio   # http://localhost:8080
```

## License

The source code is under the [MIT License](LICENSE). The content (texts, résumés, photos and other images) is not: all rights reserved.
