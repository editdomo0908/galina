# Dr. Riszkulova Galina – bilingual practice website

A small, responsive website in Hungarian and English, built with HTML and Sass. The browser reads `assets/css/style.css`; Sass compiles the files in `sass/` into that CSS file.

## Folder guide

```text
homeopathy-site-garden/
├── index.html                Hungarian page
├── en/index.html             English page
├── SOURCE_HTML_HU.txt        Decoded text of the supplied HTML source
├── sass/
│   ├── style.scss            Loads all section files
│   ├── _variables.scss       Shared colors
│   ├── _base.scss            Typography, layout helpers, buttons
│   ├── _hero.scss            Hero choices and appointment card
│   ├── _dermatology.scss     Practice introduction and services
│   ├── _homeopathy.scss      Homeopathy section
│   ├── _about.scss           Biography and qualifications
│   ├── _animations.scss      Scroll reveals and reduced-motion styles
│   └── _*.scss               Other shared sections
└── assets/
    ├── css/style.css         Compiled file the browser uses
    ├── js/main.js            Mobile menu, year, and scroll animations
    ├── images/hero-option-b-garden.jpg  Current hero image
    ├── images/dermatology-garden.png    Dermatology image
    └── images/homeopathy-garden.png     Homeopathy image
```

## See the site

Open `index.html` in a browser for Hungarian. Use the HU / EN links in the header to switch languages. The compiled CSS and images are included, so no setup is needed to view either page.

## Edit the styles

Install Node.js if you do not have it. In a terminal inside this folder, run:

```bash
npm install
npm run watch
```

Keep the watch command running while you edit any `.scss` file. It rewrites `assets/css/style.css` after each save. Run `npm run build` to compile once instead. **Edit the Sass source files, not the compiled CSS.** The underscore files are partials; `style.scss` loads them in order. The colors live in `sass/_variables.scss`, and each section file has comments explaining its styles. Both HTML files also have comments marking their sections.

The header stays at the top while scrolling at all screen widths. Below 760px, the menu becomes a hamburger button. Its icon transforms into a close icon, and the navigation opens and closes smoothly. Its styles are in `sass/_header.scss`; the button logic is in `assets/js/main.js`.

The same JavaScript file uses `IntersectionObserver` to animate headings, paragraphs, images, service cards, and qualifications as they enter the screen. The motion styles are in `sass/_animations.scss`. Content stays visible when JavaScript is unavailable, and animation is disabled when a visitor prefers reduced motion.

The garden palette pairs forest and leaf green with soft sage, warm ivory, and honey-colored sunlight. The hero uses the garden photograph; the dermatology card and section are sage green, while the homeopathy card and section are warm gold. The appointment button and section details pick up the sunlight tones. The two new section images were generated to match the garden hero's light and natural materials. The hero links directly to dermatology and homeopathy. These sections are followed by the biography, which includes the specialist qualifications. On mobile, the images are shorter and the initials panel is hidden.

The Hungarian page uses the supplied HTML text without changing the displayed wording. Three malformed paragraph tags in the attachment were repaired so the HTML parses correctly. `SOURCE_HTML_HU.txt` contains the decoded attachment for comparison. The English page translates its text and follows the same structure.

## Content and images

The address, Wednesday hours, telephone number, qualifications, and treatment descriptions are taken from the supplied HTML. The appointment links call the supplied telephone number; there is no form or booking backend. The garden hero and section images are illustrative rather than photographs of the actual practice.
