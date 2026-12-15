# Guntur Sulistyo CV

Personal CV site, live at [grsliy.github.io](https://grsliy.github.io/). One signal line runs down the page and changes the way current does inside an inverter, from direct current to pulses, filtered current, and three-phase alternating current. The text stays in plain language for recruiters, and technical details open from each project. The same content is exported as an A4 PDF for download.

Built with React 19, Framer Motion 12, and lucide-react, bundled by esbuild into static files for GitHub Pages.

## Structure

| Path | Contents |
|---|---|
| [src/content.js](src/content.js) | All text: profile, experience, projects, skills, education, contact links |
| [src/app.jsx](src/app.jsx) | Page sections, project dialog, PDF layout |
| [src/signal.jsx](src/signal.jsx) | Signal line along the page and the three-phase waves above the contact section |
| [src/simulator.jsx](src/simulator.jsx) | Inverter simulator controls and plot |
| [src/inverter.js](src/inverter.js) | Inverter calculation behind the simulator |
| [src/chart.jsx](src/chart.jsx) | Thesis result chart |
| [src/styles.css](src/styles.css) | Screen and print styles |
| [Asset/img/](Asset/img/) | Portrait, project figures, favicon, link preview image |
| [scripts/build.mjs](scripts/build.mjs) | Bundles the site into Asset/dist/ |
| [scripts/pdf.mjs](scripts/pdf.mjs) | Prints the built page to Asset/Guntur-Sulistyo-CV.pdf with Chrome |
| [.github/workflows/pages.yml](.github/workflows/pages.yml) | Build and deploy to GitHub Pages on every push to main |

The bundle and the PDF are generated and not committed.

## Inverter Simulator

The simulator compares three sine references with a triangle carrier, builds the phase voltage of a two-level inverter, and solves the current of a series RL load step by step over one 50 Hz cycle. The supply is 700 V, the load is 20 Ω, and the modulation index is 0.9. Distortion is the total harmonic distortion (THD) of the phase current.

## Versions

| Release | Design |
|---|---|
| [v3.0.0](https://github.com/Grsliy/Grsliy.github.io/releases/tag/v3.0.0) | From DC to AC, with the signal line and the simulator |
| [v2.0.0](https://github.com/Grsliy/Grsliy.github.io/releases/tag/v2.0.0) | Recruiter-friendly CV on a white page |
| [v1.0.0](https://github.com/Grsliy/Grsliy.github.io/releases/tag/v1.0.0) | Component datasheet |

## Editing Content

Edit content.js. The page and the PDF both read from it.

- Email is empty, so it is hidden. Fill contact.email to show it on the page and in the PDF.
- Each project has a status: done, prototype, or progress. Projects with featured set to true get a full panel.
- The project list in pdf.projects sets which projects appear in the PDF and in what order.
- New images go in Asset/img/ and are referenced as IMG + 'file-name.webp'.

## Local Preview

Requires Node.js 20 or later, and Chrome for the PDF.

```
npm install
npm run build
npm run pdf
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

In the repository settings, set Pages → Source to GitHub Actions. Each push to main then builds the site and the PDF and publishes them.
