# Guntur Sulistyo CV

Personal CV site, live at [grsliy.github.io](https://grsliy.github.io/). The page covers experience, projects, skills, and education in plain language. Technical details, figures, and specifications open from each project. The same content is exported as an A4 PDF for download.

Built with React 19, Framer Motion 12, and lucide-react, bundled by esbuild into static files for GitHub Pages.

## Structure

| Path | Contents |
|---|---|
| [src/content.js](src/content.js) | All text: profile, experience, projects, skills, education, contact links |
| [src/app.jsx](src/app.jsx) | Page sections, waveform animation, project dialog, PDF layout |
| [src/styles.css](src/styles.css) | Screen and print styles |
| [Asset/img/](Asset/img/) | Portrait, project figures, favicon, link preview image |
| [scripts/build.mjs](scripts/build.mjs) | Bundles the site into Asset/dist/ |
| [scripts/pdf.mjs](scripts/pdf.mjs) | Prints the built page to Asset/Guntur-Sulistyo-CV.pdf with Chrome |
| [.github/workflows/pages.yml](.github/workflows/pages.yml) | Build and deploy to GitHub Pages on every push to main |

The bundle and the PDF are generated and not committed.

## Editing Content

Edit content.js. The page and the PDF both read from it.

- Email is empty, so it is hidden. Fill contact.email to show it on the page and in the PDF.
- Each project has a status: done, prototype, or progress. Projects with featured set to true get a large card.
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
