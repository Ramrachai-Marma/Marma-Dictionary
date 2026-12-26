# Marma Dictionary

A picture dictionary in English, Bengali and Marma. Open `index.html` in a browser; no build step or server needed.

## Files

- `index.html` — the page: title page, word grid, how it works, about, footer
- `css/style.css` — all styles (light and dark theme)
- `js/data.js` — **the word list: edit this to add words and categories**
- `js/art.js` — drawings for each word (SVG)
- `js/app.js` — flip cards, category filter, search

## Add a word

Open `js/data.js` and add a line to `words`:

```js
{ id: "banana", cat: "fruits", en: "Banana", bn: "কলা", mm: "..." },
```

## Use a photo instead of a drawing

Put the image in an `images/` folder and add `img`:

```js
{ id: "banana", cat: "fruits", en: "Banana", bn: "কলা", mm: "...", img: "images/banana.jpg" },
```

Square or portrait photos (about 600×800) look best.

## Add a category

Add a line to `categories` in `js/data.js`, e.g.
`{ id: "animals", en: "Animals", bn: "প্রাণী", art: "cow" }`,
and give it a colour in `css/style.css` next to `.c-fruits`:

```css
.c-animals { --c: #b5542b; --t: light-dark(#fbe9e1, #2a1a13); }
```
