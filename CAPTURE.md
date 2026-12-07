# Emberline v4 capture handoff

**CAPTURE BLOCKED.** This v4 session ran `node tools/capture.mjs`; the local
server failed with `listen EPERM` on `0.0.0.0:8080`, before Chrome or JPEG
conversion could run. No v4 render has been visually inspected at full or
thumbnail size. Existing JPEGs are stale v1 images, **not evidence of v4**.
Replace all four externally before submitting. No screenshots were fabricated.

On a host permitting localhost HTTP and Chrome (Node 22.18+ and Python Pillow):

```
CHROME_BIN=/path/to/chrome node tools/capture.mjs
```

The script serves game/, captures whole 1024×640 browser frames, converts them to
JPEG quality 82 without cropping/compositing, and enforces the 256 KiB limit.

| Preset URL | Output | Required visual inspection |
| --- | --- | --- |
| `http://localhost:8080/?state=cover` | `screenshots/1-cover.jpg` | Platform: NO timber claim board; painted EMBERLINE wall lettering retained; lit signal glow, spliced cable; exactly five items (crank, flask, rope, pouch, seal); Fen at x461, Odile and Tamm; reactive “There she glows” line; only Signal Lamp, Winch Wheel, Lamp Room Door labels plus winch hover; full “Use Brass Crank on Winch Wheel”; objective and muted gold tracker inside 64px header: ✓ SIGNAL · ✓ CABLE · ✓ MIRROR · ○ BRAKE · CARRIED 5 · DEEDS 4; visible right-edge steps |
| `http://localhost:8080/?state=talk` | `screenshots/2-talk.jpg` | Platform: lit lamp, Fen and Odile; original memory above enlarged riddle question; three large pills fully readable with first highlighted; journal closed; tracker inside header, MIRROR still open at this earlier point |
| `http://localhost:8080/?state=splice` | `screenshots/3-splice.jpg` | Amber Lamp Room behind large journal; ✓ SIGNAL, ✓ CABLE, ✓ MIRROR, ○ BRAKE in that order; all four original rhyme lines, first readable at thumbnail size; at most three deed lines; exactly five filled inventory slots; layered warm wall washes and great lantern glow |
| `http://localhost:8080/?state=ending` | `screenshots/4-ending.jpg` | UPPER LANDING instantly distinct: brass mirror, warm disc, sparkle and glint to answering observatory; higher valley view, mist, stone flags, iron railing and grass; climbing lit car at departure .8; Fen alone at x520, waving at rail; only slim “THE MAIL FLIES TONIGHT” caption, no epilogue card, stats, tracker, dialogue or inventory |

Open every JPEG at full size and at about 326px wide; also inspect the cover
at the judge’s 1000×450 presentation. Check no label/text overlap or platform
notice board; the tracker readable inside the header in every playable scene;
five filled slots on cover/splice; reactive line, question and each answer
legible; all four journal fault marks and first rhyme line legible; and the
ending's new landing, mirror/glint, climbing lit car and Fen waving instantly
identifiable. Check mist between ridges, plum/teal/amber washes, softened
silhouette edges and dark corner silhouettes clear of hotspots and labels.
Fix any failure in source
and re-capture until all four pass. Enforce ≤256 KiB each; aim below 200 KiB.
The presets advance the actual puzzle machine; they do not use a separate renderer.

```
node tools/verify.mjs
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

V4 fallback verification passed: strict mock-canvas rendering of all three scenes and
journal, all four presets, actual mouse/keyboard full completion, walk-before-act,
missing-wick refusal, riddle wrong answers and retry, seven item types, five late
slots (including the cover), Tamm’s before/after memory, optional sealed and
unsealed finishes, journal provenance, branching epilogues, replay and actual
entry-module boot/frame checks. Added live-state tracker rendering assertions,
four journal marks, mirror Look/unlit/already-turned responses, winch refusal
without the mirror followed by turning it and completing to the real epilogue,
and unsupported-canvas-API checks. Cover carries mirror=true; ending is Upper
Landing at departure .8 with the personalized epilogue still reachable and its
copy unchanged. The full input run presses Enter once to reveal
the real epilogue and once more to replay; clicking the scene also reveals it.
Browser layout, small-size legibility, audible audio and human playfeel remain
unverified. No 3D, multiplayer or imported-asset claims apply.

The v2/v3 epilogue copy, rhyme and memory dialogue are retained. The journal shows the
three most recent deeds without deleting earned memories. The platform feature
board is removed; the Lamp Room rhyme board stays. All finish washes, bleed
edges, grain and vignette are ordinary scene
rendering. Presets only advance the actual puzzle machine and freeze its clock.
No commit or deployment was made. Visual review still requires external capture.
