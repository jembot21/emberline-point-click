# Emberline v3 capture handoff

**CAPTURE BLOCKED.** This v3 session ran `node tools/capture.mjs`; the local
server failed with `listen EPERM` on `0.0.0.0:8080`, before Chrome or JPEG
conversion could run. No v3 render has been visually inspected at full or
thumbnail size. Existing JPEGs are stale v1 images, **not evidence of v3**.
Replace all four externally before submitting. No screenshots were fabricated.

On a host permitting localhost HTTP and Chrome (Node 22.18+ and Python Pillow):

```
CHROME_BIN=/path/to/chrome node tools/capture.mjs
```

The script serves game/, captures whole 1024×640 browser frames, converts them to
JPEG quality 82 without cropping/compositing, and enforces the 256 KiB limit.

| Preset URL | Output | Required visual inspection |
| --- | --- | --- |
| `http://localhost:8080/?state=cover` | `screenshots/1-cover.jpg` | Lit signal, spliced cable; exactly five items (crank, flask, rope, pouch, seal); Fen, Odile, Tamm and lantern; reactive “There she glows” line; only Signal Lamp, Winch Wheel, Lamp Room Door labels; full “Use Brass Crank on Winch Wheel”; one objective, compact moonrise, journal button; all four painted notice lines clear |
| `http://localhost:8080/?state=talk` | `screenshots/2-talk.jpg` | Lit lamp, Fen and Odile; original memory above enlarged riddle question; three large pills fully readable with first highlighted; journal closed |
| `http://localhost:8080/?state=splice` | `screenshots/3-splice.jpg` | Amber Lamp Room behind large journal; ✓ SIGNAL, ✓ CABLE, ○ BRAKE; all four original rhyme lines, first readable at thumbnail size; at most three deed lines; exactly five filled inventory slots |
| `http://localhost:8080/?state=ending` | `screenshots/4-ending.jpg` | Real departure at 80%; climbing glowing car, moonrise, lit platform signal; Fen waving, Odile and Tamm; only slim “THE MAIL FLIES TONIGHT” caption, no epilogue card or stats |

Open every JPEG at full size and at about 326px wide; also inspect the cover
at the judge’s 1000×450 presentation. Check no label/text overlap, all notice
claims legible, five filled slots on cover/splice, question and each answer
legible, journal fault marks and first rhyme line legible, and ending car,
lamp and all three figures instantly identifiable. Fix any failure in source
and re-capture until all four pass. Enforce ≤256 KiB each; aim below 200 KiB.
The presets advance the actual puzzle machine; they do not use a separate renderer.

```
node tools/verify.mjs
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

V3 fallback verification passed: strict mock-canvas rendering of both scenes and
journal, all four presets, actual mouse/keyboard full completion, walk-before-act,
missing-wick refusal, riddle wrong answers and retry, seven item types, five late
slots (including the cover), Tamm’s before/after memory, optional sealed and
unsealed finishes, journal provenance, branching epilogues, replay and actual
entry-module boot/frame checks. The cover and ending assertions deliberately
changed to the new states. The full input run now presses Enter once to reveal
the real epilogue and once more to replay; clicking the scene also reveals it.
Browser layout, small-size legibility, audible audio and human playfeel remain
unverified. No 3D, multiplayer or imported-asset claims apply.

The v2 epilogue copy and memory dialogue are retained. The journal shows the
three most recent deeds without deleting earned memories. The station notice
is drawn as timber bolted above the station wall on roof posts in normal play as well as
presets. All finish washes, rim lights, grain and vignette are ordinary scene
rendering. Presets only advance the actual puzzle machine and freeze its clock.
No commit or deployment was made. Visual review still requires external capture.
