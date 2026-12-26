# Marma Dictionary

A picture dictionary in English, Bengali and Marma. Open `index.html` in a browser; no build step or server needed.

## Files

- `index.html` — the page: title page, word grid, how it works, about, footer
- `css/style.css` — all styles (light and dark theme)
- `js/data.js` — **the word list: edit this to add words and categories**
- `js/art.js` — drawings for each word (SVG)
- `js/app.js` — flip cards, category filter, search, voice playback
- `record.html`, `js/record.js` — page for recording voice notes
- `audio/` — voice note files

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

## Voice notes

Each card's back has a speaker button beside the English, Bengali and Marma names.

1. Open `record.html` (on the live site: `/Marma-Dictionary/record.html`).
2. Record each word, or choose an existing audio file, then press Save.
3. Put the downloaded `.wav` files in `audio/` and push.

- **Marma:** without a recording, the Bengali voice reads the Marma word (it is written in Bengali letters). A recording, once added, plays instead.
- **English and Bengali:** use your recording if there is one. Otherwise they use the device's built-in voice. Some devices have no Bengali voice.

## Add a category

Add a line to `categories` in `js/data.js`, e.g.
`{ id: "animals", en: "Animals", bn: "প্রাণী", art: "cow" }`,
and give it a colour in `css/style.css` next to `.c-fruits`:

```css
.c-animals { --c: #b5542b; --t: light-dark(#fbe9e1, #2a1a13); }
```
