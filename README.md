# Jenna McArdle – Portfolio

My personal portfolio website. I'm a first-year Immersive Software Engineering student at the University of Limerick, and I'm looking for a software engineering work placement starting June 2027.

**Live site:** [mcardlejenna4-cmd.github.io](https://mcardlejenna4-cmd.github.io)

## About the site

The site is written in plain HTML and CSS, with no frameworks or build tools, and is hosted on GitHub Pages. It has seven pages, one per portfolio section, linked by a tab bar at the top of every page:

1. **About Me** (homepage): photo, bio, key skills, career interests, CV and contact details
2. **Learn More:** my professional identity, strengths and values
3. **What I Learned From Others:** reflections on guest speakers and industry talks
4. **Professional & Industry Engagement:** Career Connect and employer interactions
5. **Beyond the Classroom:** volunteering and societies
6. **How I Developed This Year:** Library Skills Programme, Assignment Toolkit, projects and training
7. **Where Am I Going Next?:** my 12-month development plan and reading list

There is also an online HTML version of my CV (with a PDF download).

## Accessibility and performance

Accessibility matters to me, so I tested the site with two tools:

- **Lighthouse score: 98**
- **WAVE: no warnings or alerts**

Accessibility features include:

- An HTML version of the CV, so visitors don't have to open a PDF. The PDF is still available, and its links say clearly that they open a PDF file.
- Text colours chosen to pass contrast checks
- Proper heading structure, so screen readers can jump between sections
- A "Skip to main content" link and visible focus outlines for keyboard users
- The current page is marked in the tab bar with `aria-current="page"`
- A responsive layout that works on phones; the tabs collapse into a menu button
- A print stylesheet, so every page prints cleanly to PDF (navigation hidden, link URLs shown, images not split across pages)

## Project structure

| File | What it is |
| --- | --- |
| `index.html` | 1. About Me (homepage) |
| `learn-more.html` | 2. Learn More |
| `learned-from-others.html` | 3. What I Learned From Others |
| `professional-industry.html` | 4. Professional & Industry Engagement |
| `beyond-the-classroom.html` | 5. Beyond the Classroom |
| `how-i-developed.html` | 6. How I Developed This Year |
| `where-next.html` | 7. Where Am I Going Next? |
| `cv.html` | Online version of my CV |
| `cv.pdf` | PDF version of my CV |
| `css/styles.css` | One shared stylesheet for every page (including print styles) |
| `js/nav.js` | Mobile menu toggle |
| `headshot.jpeg` | Profile photo |
| `*.jpeg`, `*.jpg`, `*.png` | Evidence photos, certificates and screenshots, kept in the main folder alongside the pages |

The header, tab bar and footer are the same on every page. If you change one, change them all.

## Running it locally

There's nothing to install. Clone the repo and open `index.html` in a browser:

```bash
git clone https://github.com/mcardlejenna4-cmd/mcardlejenna4-cmd.github.io.git
cd mcardlejenna4-cmd.github.io
```

## Updating the CV

The CV exists in two places: `cv.html` and `cv.pdf`. When one is changed, the other must be updated to match.

## Contact

- Email: [mcardlejenna4@gmail.com](mailto:mcardlejenna4@gmail.com)
- LinkedIn: [jenna-mcardle-ise](https://www.linkedin.com/in/jenna-mcardle-ise)
- GitHub: [mcardlejenna4-cmd](https://github.com/mcardlejenna4-cmd)
