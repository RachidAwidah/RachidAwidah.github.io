# Rachid Awidah

Computer Engineer & Full-Stack Web Developer · [GitHub](https://github.com/RachidAwidah) · [Email](mailto:Rachidawidah1@gmail.com)

A bilingual English and Arabic portfolio with a Three.js assembly, a GPU-animated network, an interactive skills matrix and three project case studies. The published site uses [English](https://rachidawidah.github.io/) and [Arabic](https://rachidawidah.github.io/ar.html) URLs. The standalone preview remembers the reader’s language preference when local storage is available.

## Open the preview

Open the standalone HTML in a browser. It contains the script, fonts, résumé, project gallery and fallback artwork. The project cards open local detail views in the same file. Use the step buttons to follow each workflow and open gallery images for a closer look. Only external links and email require another service.

When opening the source archive instead, keep index.html beside its assets and résumé.

## Rebuild or export

Use a current Node.js LTS installation with npm. From the project root run the following commands.

```sh
npm ci
npm test
npm run preview
```

The preview command rebuilds both pages and `assets/portfolio.js`, then writes `preview/Rachid-Portfolio.html` as a self-contained file. Run `npm run build` before committing a change to the website. Keep the Google verification HTML file at the root of the published site.

## Where to make changes

| File | Purpose |
| --- | --- |
| `src/portfolio.html.in` | Shared source for `index.html` and `ar.html`, including headings, navigation, identity, CV and contact links |
| `tools/pages.mjs` | Localized search metadata, profile, skills and project summaries |
| `sitemap.xml`, `robots.txt` | Both public page URLs and the sitemap location |
| `src/content.js` | Project details and technology groups in both languages |
| `src/main.js` | Language, navigation and interaction setup |
| `src/core.js` | Faceted plates, reflection environment, emissive interior and halo |
| `src/network.js` | GLSL deformation, particles, lines and resource cleanup |
| `src/layout.js` | Network density, topology and camera poses |
| `src/scene.js` | Rendering, pointer input, frame budget and lifecycle |
| `assets/*.css` | Responsive layout, RTL, reduced motion, project steps and gallery |
| `tools/pack.mjs` | Embeds local resources and the four project images into the offline HTML |
| `assets/licenses/` | Third-party notices and font licenses |

## Project details and image provenance

Append a fragment to the HTML filename to open a project directly. The steps, captions and details are available in English and Arabic.

| Fragment | Project | Gallery |
| --- | --- | --- |
| #project/school | School analytics | Dataset manager screenshot with sample data |
| #project/ingco | INGCO Syria | Original catalogue illustration with product cards, created for the portfolio. It does not show the client’s actual site. |
| #project/pos | Inventory and point of sale | Login and dashboard screenshots with sample data. [View the inventory source](https://github.com/RachidAwidah/pos_system) |

Only the inventory project includes a repository link. The case studies work offline without connecting to application servers.

## Motion and browser verification

The scene targets 60 frames per second with adaptive pixel density. Below 760 pixels it uses 118 nodes and 580 dust particles, down from 268 and 1,900. The pause control freezes idle motion and pointer effects. Scrolling still changes the composition. The browser's reduced-motion preference starts with animation paused. WebGL2 loss or unavailable render targets select a static render in `assets/poster.webp`.

The optional browser checks use Playwright with installed Google Chrome. Run them after the preview build.

```sh
npm install --no-save playwright
node tools/check-ux.cjs preview/Rachid-Portfolio.html
node tools/check-render.cjs preview/Rachid-Portfolio.html
```

The rendering check counts WebGL network draws while moving the cursor and scrolling in a headless browser. This measures draw submissions. Device display performance varies with the GPU, refresh rate and power settings.
