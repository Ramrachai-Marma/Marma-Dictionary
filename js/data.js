/*
  Marma Dictionary — word list
  ----------------------------------------------------------
  To add a word, copy one line in `words` and change it:

    { id: "banana", cat: "fruits", en: "Banana", bn: "কলা", mm: "..." },

  id   unique short name in English (lowercase, no spaces)
  cat  one of the category ids below
  en   English name
  bn   Bengali name
  mm   Marma name (written in Bengali letters)
  img  (optional) path to a photo, e.g. "images/banana.jpg".
       Without it the site uses the drawing in js/art.js with the same id,
       or a plain placeholder if there is none.

  Voice notes: run  python tools/make_voices.py  after adding words.
  Your own recordings go in the audio folder as <id>-mm.wav,
  <id>-bn.wav and <id>-en.wav (record.html makes them for you).
  To use another file name or format, add for example
       audio: { mm: "audio/mango-marma.mp3" }

  To add a category, add a line to `categories`.
  `art` is the id of the word whose picture represents the category.
*/
window.MARMA = {
  categories: [
    { id: "fruits",     en: "Fruits",     bn: "ফল",   art: "mango" },
    { id: "vegetables", en: "Vegetables", bn: "সবজি", art: "eggplant" },
    { id: "trees",      en: "Trees",      bn: "গাছ",  art: "banyan" }
  ],

  words: [
    { id: "guava",     cat: "fruits",     en: "Guava",        bn: "পেয়ারা",    mm: "গয়োশী / গ:য়সী" },
    { id: "mango",     cat: "fruits",     en: "Mango",        bn: "আম",       mm: "শারা(ক)শী" },
    { id: "pineapple", cat: "fruits",     en: "Pineapple",    bn: "আনারস",    mm: "নেইংদ্রাশী" },

    { id: "eggplant",  cat: "vegetables", en: "Eggplant",     bn: "বেগুন",     mm: "খারেংসি" },
    { id: "bamboo",    cat: "vegetables", en: "Bamboo shoot", bn: "বাঁশ কোড়ল", mm: "নাহাং" },

    { id: "banyan",    cat: "trees",      en: "Banyan",       bn: "বট গাছ",    mm: "বঠিবাং" },
    { id: "teak",      cat: "trees",      en: "Burmese teak", bn: "সেগুন গাছ", mm: "রঙ বাং" }
  ]
};
