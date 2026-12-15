# Guntur Sulistyo — Datasheet CV

Personal CV site laid out as a component datasheet. The hero is an oscilloscope showing three-phase plant currents and an SPWM trace, skills are drawn as the pins of a 14-pin chip, experience is a timing diagram, and projects are marked with datasheet status labels. The Print CV button turns the page into a three-page A4 CV.

Built with React 19, Framer Motion 12, and lucide-react, bundled by esbuild into static files for GitHub Pages.

## Structure

| Path | Contents |
|---|---|
| [src/content.js](src/content.js) | All text: profile, skills, roles, milestones, projects, results table, contact links |
| [src/app.jsx](src/app.jsx) | Page components, oscilloscope animation, timing diagram, project dialog |
| [src/styles.css](src/styles.css) | Layout, colors, and the print stylesheet |
| [Asset/img/](Asset/img/) | Portrait cut-out, project figures, favicon |
| [scripts/build.mjs](scripts/build.mjs) | esbuild bundle into Asset/dist/ |
| [.github/workflows/pages.yml](.github/workflows/pages.yml) | Build and deploy to GitHub Pages on every push to main |

Asset/dist/ is generated and not committed. The package/ folder holds the original photo and is ignored by git.

## Editing Content

Nearly every change happens in content.js.

- Email is empty, so it is hidden. Fill contact.email to show it in the contact section and the printed CV.
- Each project has a status: production (done and validated), sample (working prototype), or preview (in design or in progress).
- Each row in the results table points to a project id in its last field. The Ref. button opens that project.
- Timing events take a lane name and a [year, month] date. An event with a to date is drawn as a long pulse.
- New images go in Asset/img/ and are referenced as IMG + 'file-name.webp'.

## Local Preview

Requires Node.js 20 or later.

```
npm install
npm run build
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

In the repository settings, set Pages → Source to GitHub Actions. Each push to main then runs [pages.yml](.github/workflows/pages.yml), which installs dependencies, builds the bundle, and publishes index.html with Asset/.
