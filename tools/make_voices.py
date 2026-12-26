"""
Make voice files for every word in js/data.js.

  audio/<id>-mm.mp3  Marma word, read exactly as written by a Bengali voice
  audio/<id>-bn.mp3  Bengali word, Bengali voice
  audio/<id>-en.mp3  English word, English voice

Existing files are kept; pass --force to remake them all.
Your own recordings (<id>-<lang>.wav from record.html) always play first.

Setup once:   pip install edge-tts
Run:          python tools/make_voices.py
"""
import asyncio
import re
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
VOICES = {"mm": "bn-BD-NabanitaNeural", "bn": "bn-BD-NabanitaNeural", "en": "en-US-JennyNeural"}
RATE = "-10%"


def words():
    src = (ROOT / "js" / "data.js").read_text(encoding="utf-8")
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)  # skip the example in the comment
    for line in src.splitlines():
        if line.lstrip().startswith("//"):
            continue
        if not re.search(r"\bid:\s*\"", line) or "cat:" not in line:
            continue
        get = lambda k: (re.search(rf"\b{k}:\s*\"([^\"]*)\"", line) or [None, None])[1]
        yield {k: get(k) for k in ("id", "en", "bn", "mm")}


def spoken(text, lang):
    # Two spellings like "গয়োশী / গ:য়সী" are read one after the other
    # instead of saying "slash". Everything else is read exactly as written.
    return re.sub(r"\s*/\s*", ", ", text) if lang == "mm" else text


async def main(force):
    out = ROOT / "audio"
    out.mkdir(exist_ok=True)
    for w in words():
        for lang, voice in VOICES.items():
            if not w.get(lang):
                continue
            f = out / f"{w['id']}-{lang}.mp3"
            if f.exists() and not force:
                continue
            for attempt in range(4):
                try:
                    await edge_tts.Communicate(spoken(w[lang], lang), voice, rate=RATE).save(str(f))
                    print("made", f.name)
                    break
                except edge_tts.exceptions.EdgeTTSException as e:
                    f.unlink(missing_ok=True)
                    if attempt == 3:
                        print("FAILED", f.name, type(e).__name__)
                    await asyncio.sleep(2)


asyncio.run(main("--force" in sys.argv))
