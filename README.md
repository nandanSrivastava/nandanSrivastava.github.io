# Nandan Kumar: portfolio

The site at [nandansrivastava.github.io](https://nandansrivastava.github.io/), built with React and Vite.

## Run it

```bash
npm install
npm run dev      # local preview while editing
npm run lint     # check the code
npm run build    # build to dist/, with the content written into index.html
```

## Edit it

| What | Where |
| --- | --- |
| Links and tools | `src/content.js` |
| The products: texts, screens, facts, order | `src/products.js` |
| Their interactive scenes | `src/scenes/`, one file for each product |
| How a product is laid out | `src/components/Project.jsx` |
| The row of all products under the opening | `src/components/Shelf.jsx` |
| "Book a demo": the form and the message it writes | `src/components/Demo.jsx` |
| The opening: the frame that measures things, and this page's own source | `src/components/Hero.jsx`, `Inspector.jsx`, `Source.jsx` |
| House lights and scroll effects | `src/lib/scroll.js` |
| Menu bar | `src/components/Nav.jsx` |
| About text | `src/components/About.jsx`, with the skills in `src/content.js` |
| Colours, type and layout | `src/index.css` |
| Title, description and other details for search engines | `index.html`, `public/robots.txt`, `public/sitemap.xml` |

## Publish it

Pushing to `main` builds the site and publishes it to the `gh-pages` branch through GitHub Actions.
