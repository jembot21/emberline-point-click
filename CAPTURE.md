# Emberline capture handoff

The game is finished as static files. This environment blocks HTTP listening
(`EPERM` on both loopback and all interfaces); its Chromium also refuses startup
without the host's WebGL domain policy. No screenshots were fabricated or substituted.

On an unrestricted host with Chrome, Node 22.18+ and Python Pillow:

```
CHROME_BIN=/path/to/chrome node tools/capture.mjs
```

This starts `serve.ts` on port 8080, renders each of these game URLs with headless
Chrome, and converts the whole browser image to JPEG at quality 82:

| URL | Output | Inspect in the real render |
| --- | --- | --- |
| `http://localhost:8080/?state=cover` | `screenshots/1-cover.jpg` | Fen, Odile, seven named targets, lamp hover with full use label, initial dialogue, two labelled items, objective and verbs |
| `http://localhost:8080/?state=talk` | `screenshots/2-talk.jpg` | Lit lamp, Odile's storm memory and two choices |
| `http://localhost:8080/?state=splice` | `screenshots/3-splice.jpg` | Lamp glow, bound cable join, four labelled items, updated objective |
| `http://localhost:8080/?state=ending` | `screenshots/4-ending.jpg` | Car above valley, moonrise, ending title, completion summary |

Open and inspect every JPEG at full size and thumbnail size. Each must be
1024×640 and no more than 256 KiB. If text or silhouettes are muddy, edit the game
and rerun capture. The script rejects incorrect dimensions and oversized files.

Then run:

```
node tools/verify.mjs
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The attempted local package run copied `game/` and `screenshots/` into `out/`;
`buildDossier` correctly refused to create a dossier because genuine captures
are absent. Re-run packaging after capture. Add the four JPEGs and commit them
before submitting; do not submit the uncaptured build.

Verification in this session: strict mock-canvas rendering of all four presets,
fresh mouse/keyboard completion through the actual input handlers, wrong-use and
prerequisite checks, walking, NPC memory choices, ending, replay, and entry-module
boot/frame checks. Browser visuals, live audio and human playfeel remain unverified.
3D collision, imported models, multiplayer and mobile claims do not apply to this
single-scene canvas adventure. No independent visual review was possible.
