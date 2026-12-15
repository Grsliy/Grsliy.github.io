# Guntur Sulistyo CV

Personal portfolio and CV site, live at [grsliy.github.io](https://grsliy.github.io/). The page covers projects, publications, education, and lab experience on a black and red layout. Projects and publications slide in one row, and Show All opens them as a grid. The text stays in plain language for recruiters, and technical details open from each project. The same content is exported as an A4 PDF for download.

Built with React 19, Framer Motion 12, and lucide-react, bundled by esbuild into static files for GitHub Pages.

## Structure

| Path | Contents |
|---|---|
| [src/content.js](src/content.js) | All text: profile, experience, projects, publications, skills, education, contact links |
| [src/app.jsx](src/app.jsx) | Page sections, project dialog, PDF layout |
| [src/styles.css](src/styles.css) | Template styles |
| [src/extra.css](src/extra.css) | Additions to the template: larger small text, publications, project details |
| [src/print.css](src/print.css) | A4 layout for the PDF |
| [Asset/img/](Asset/img/) | Portrait, project figures, favicon, link preview image |
| [scripts/figures.mjs](scripts/figures.mjs) | Draws the SVG charts, waveforms, and project covers in Asset/img/ |
| [scripts/inverter.mjs](scripts/inverter.mjs) | Inverter calculation behind the waveforms |
| [scripts/build.mjs](scripts/build.mjs) | Bundles the site into Asset/dist/ |
| [scripts/pdf.mjs](scripts/pdf.mjs) | Prints the built page to Asset/Guntur-Sulistyo-CV.pdf with Chrome |
| [.github/workflows/pages.yml](.github/workflows/pages.yml) | Build and deploy to GitHub Pages on every push to main |

The bundle and the PDF are generated and not committed.

## Inverter Waveforms

The before and after slider shows one phase over one 50 Hz cycle. The calculation compares three sine references with a 3 kHz triangle carrier, builds the phase voltage of a two-level inverter, and solves the current of a series load of 10 mH and 20 Ω. The supply is 700 V and the modulation index is 0.9. The total harmonic distortion of the resulting current is 5.2%.

## Thesis Section

The slider steps through six operating points from the bachelor thesis and compares current distortion without and with control. The numbers are low-order THD values from LTspice simulation, Table 4.6 of the thesis. The inductance curve follows the core model in Equation 3-6, L = L0 / (1 + (I / Isat)²), with L0 = 4.854 mH and Isat = 9.08 A. No values are interpolated between the operating points. The data sits in the saturation block of content.js.

## Previous Versions

| Release | Design |
|---|---|
| [v3.0.0](https://github.com/Grsliy/Grsliy.github.io/releases/tag/v3.0.0) | From DC to AC, with the signal line and the simulator |
| [v2.0.0](https://github.com/Grsliy/Grsliy.github.io/releases/tag/v2.0.0) | Recruiter-friendly CV on a white page |
| [v1.0.0](https://github.com/Grsliy/Grsliy.github.io/releases/tag/v1.0.0) | Component datasheet |

## Editing Content

Edit content.js. The page and the PDF both read from it. The site block holds the headings and short texts of each section.

- The email in contact.email appears on the page and in the PDF. Leave it empty to hide it.
- Each project has a status: done, prototype, or progress. Projects with featured set to true come first in the row.
- Each publication has a group: journal, conference, patent, copyright, book, or thesis. A tab appears once its group has an item. For a book with its own cover, set image to the cover file and leave out cover. Otherwise cover holds the two title lines drawn over the illustration.
- The project list in pdf.projects sets which projects appear in the PDF and in what order.
- After changing a number in figures.mjs or inverter.mjs, run npm run figures and commit the SVG files.
- New images go in Asset/img/ and are referenced as IMG + 'file-name.webp'.

## Design Credit

The layout, animation, and base styles follow the portfolio kit from duingzforge.site (sample owner: Renando). The sample text, photos, logos, and contacts are not used.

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
