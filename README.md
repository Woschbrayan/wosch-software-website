# Wosch Software Website

Corporate website for Wosch Software, in Portuguese. HTML, CSS and JavaScript, with no framework and no build step.

![Top of the home page](docs/home.jpg)

## Features

- Services carousel, working method, map of Brazil and contact by WhatsApp
- Layout for phones and desktops
- Respects the reduced-motion setting: no automatic carousel, particles or smooth scrolling
- No external requests: fonts and images are served with the site

## Structure

- `index.html`: the page
- `css/styles.css`: styles; `css/fonts.css`: the Poppins font
- `js/main.js`: menu, carousel, particles and map
- `js/brazil-map.js`: outlines of the states
- `img/`: images in WebP; `img/artwork/` holds artwork the page does not use yet
- `check-links.test.js`: checks links, anchors and image sizes

## Run it

```bash
git clone https://github.com/Woschbrayan/wosch-software-website.git
cd wosch-software-website
python3 -m http.server 8000
```

Open http://localhost:8000. To publish, copy the files to any static host. When a style or script changes, raise its `?v=` number in `index.html` so browsers fetch the new one.

## Tests

With Node.js 22 or newer:

```bash
node --test
```

## Performance

Loading the whole page at desktop size, measured in Chrome without cache:

| | Before | After |
|---|---:|---:|
| Transferred | 15.3 MB | 0.5 MB |
| Stylesheet | 95 KB | 66 KB |

Images were resized and converted to WebP, and unused styles were removed. Screenshots of both versions were compared pixel by pixel.

## Scope

This is the presentation site only. The commercial systems it describes are not in this repository.

**Author:** [Brayan Wosch](https://github.com/Woschbrayan)
