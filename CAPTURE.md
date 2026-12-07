# Emberline v2 capture handoff

V2 code and deterministic presets are ready. This session attempted the mandatory
local capture loop with `node tools/capture.mjs`: HTTP listening failed with
`listen EPERM` on `0.0.0.0:8080`. A separate headless Chrome startup with an explicit
temporary profile failed: `Hatch WebGL domain policy is required for browser startup`.
No v2 render could be captured or visually inspected. The four existing JPEGs are
unchanged v1 images, **not evidence of v2**. Replace them before submitting v2.

On a host permitting localhost HTTP and Chrome (Node 22.18+ and Python Pillow):

```
CHROME_BIN=/path/to/chrome node tools/capture.mjs
```

The script serves game/, captures whole 1024×640 browser frames, converts them to
JPEG quality 82 without cropping/compositing, and enforces the 256 KiB limit.

| Preset URL | Output | Required visual inspection |
| --- | --- | --- |
| `http://localhost:8080/?state=cover` | `screenshots/1-cover.jpg` | Dusk platform; Fen, Odile and broad-hatted Tamm with lantern; stars and moon halo; warm door; at least three labels; full “Use Ember Oil Flask on Signal Lamp” hover; Odile’s original cover line; two items; objective, verbs, moonrise clock |
| `http://localhost:8080/?state=talk` | `screenshots/2-talk.jpg` | Lit signal; Odile’s verbatim storm-night memory plus riddle question; all three large choice pills readable; journal closed |
| `http://localhost:8080/?state=splice` | `screenshots/3-splice.jpg` | Amber Lamp Room, Fen and Tamm; stopped clock, drawer, board and bench; journal open at right with live faults, four rhyme lines and four earned memories; exactly five items: crank, flask, rope, pouch, seal; updated objective |
| `http://localhost:8080/?state=ending` | `screenshots/4-ending.jpg` | Climbing car and moonrise; “THE MAIL FLIES TONIGHT”; “WHAT ODILE WILL TELL THE VALLEY”; three real branches for true riddle, used seal, rhyme before lamp; small completion summary |

Open every JPEG at full size and thumbnail size. Fix readability, overlap or missing
silhouettes in source and re-capture until all four pass. Aim below 200 KiB each.
The presets advance the actual puzzle machine; they do not use a separate renderer.

```
node tools/verify.mjs
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

V2 fallback verification passed: strict mock-canvas rendering of both scenes and
journal, all four presets, actual mouse/keyboard full completion, walk-before-act,
missing-wick refusal, riddle wrong answers and retry, seven item types, five late
slots, Tamm’s before/after memory, optional sealed and unsealed finishes, journal
provenance, branching epilogues, replay and actual entry-module boot/frame checks.
Browser layout, small-size legibility, audible audio and human playfeel remain
unverified. No 3D, multiplayer or imported-asset claims apply.

Local packaging succeeded: `out/dossier.json`, `out/game/` and `out/screenshots/`
exist. Its copied screenshots are still the v1 files. The vendor packager and
`serve.ts` are unchanged. An independent source review caught the inherited journal
overlay in the riddle preset; scene transitions now close it and verification
asserts it stays closed in that preset. Visual review still requires external capture.
