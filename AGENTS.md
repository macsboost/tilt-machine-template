# Rules for building this game

This repository is a Tilt Arcade game. It is an ordinary web page that the arcade loads from GitHub and runs in a frame. Follow these rules when you write or change code here.

## Layout

- `src/` is the whole game. `src/index.html` is the entry page. Everything the game loads must be inside `src/` and referenced with relative paths.
- `preview/cover.webp` is the listing image. Keep it under 400 KB. Optional: `marquee.webp`, `side.webp`, `attract.webp`.
- Cabinet art is optional and goes in `preview/`: `marquee.webp`, `side.webp`, `side-right.webp`, `front.webp`, `bezel.webp`, `panel.webp`, each under 400 KB, and `attract.webp` under 1 MB for the cabinet screen. An optional attract clip is `attract.mp4` or `attract.webm` beside `tilt.json`, under 8 MiB.
- In `tilt.json`, `cabinet.style` picks the stock upright shape: `classic`, `retro` or `swoop` (two rounded 1980s shapes) or `modern`.
- `cabinet.form` can also be `sitdown` (style `racing` or `flight`) or `rideon` (style `motorcycle` or `jetski`). These use a 16:9 cover. `cabinet.size` is `[width, depth, height]` in metres: at most 0.9 × 1.1 × 2.2 for upright, 1.2 × 2.2 × 2.2 for sitdown, 1.4 × 3.2 × 2.4 for rideon.
- `cabinet.form` `motion` is a seat on a motion platform, at most 2.6 × 2.6 × 2.4. `cabinet.platform` is `gimbal` (roll, pitch, and yaw that can be `"continuous"`), `gt` (six axes), `ct` (pitch, yaw, sway, surge) or `yaw`. `cabinet.style` is `screens` or `headset`. `cabinet.motion` may only name axes the platform has.
- On a motion platform `cabinet.cockpit` lists controls round the seat: `wheel`, `yoke`, `joystick`, `shifter`, `pedals`, each with optional `buttons`, `knobs`, `displays` and a `.glb` `model`. `window.tilt.cockpit({ wheel: { displays: ['3'] } })` writes to the displays. `cabinet.screens` sets `count`, `size` (inches), `aspect`, `distance`, `curve`, `angle` and `height`.
- For motion platforms set `"motion": true` in `tilt.json` and call `window.tilt.motion.drive({ speed, heading, pitch, roll, climb })` each frame (m/s and degrees), or `window.tilt.motion({ pitch, roll, heading, surge, sway, heave, ... })` with forces in g. `tilt.motion.bump(0.6)` is a jolt and `tilt.motion({ crash: true })` levels the seat. Never assume a seat is there: the arcade fits motion to the player's rig. `window.tilt.capabilities` says what the player has, and its `view` is `fullscreen` (ride view), `cabinet` or `vr`. The player can step between ride view and cabinet view at any time and the game keeps running in both, so listen with `tilt.on('capabilities', ...)` if the camera or HUD should change.
- `window.tilt.haptics({ strength: 0.8, duration: 120 })` buzzes the player's controller, phone or seat. `window.tilt.save(data)` keeps up to 16 KB of progress and `window.tilt.saved` returns it.
- `controls.layout` `gun` (with `controls.guns` 1 or 2) is a light-gun game: read pointer events for aim and trigger, and `window.tilt.on('reload', fn)` for a shot off the screen.
- Set `"hands": true` if the game plays in VR with pinches alone, and `"rating"` to `everyone`, `teen` or `mature`.
- `window.tilt.lights({...})` drives the cabinet's lights: `rim` and `ring` strips take a colour, a list of colours or `{ pattern, color, speed }`. With `cabinet.lights` set to `vehicle` or `aircraft` the game switches named lamps (`brake`, `turn-left`, `hazard`, `headlights`, `nav`, `beacon`, `strobe`, `landing`) and the arcade runs their colours and flashing.
- A `.glb` model in `preview/` can replace the ride-on vehicle (`cabinet.model`) or the wheel, yoke, light gun or joystick (`controls.model`). Metres, +Y up, +Z forward, textures embedded, at most 2 MiB and 30,000 triangles. Name the steering node `Handlebars`.
- `cabinet.motion` sets how far a sitdown or rideon cabinet moves: `roll` up to 20 and `pitch` up to 15 degrees, `heave` up to 0.1 m.
- In `tilt.json`, `display` is `fullscreen` for a game that fills the view or `cabinet` for a game played on the cabinet's screen.
- `tilt.json` is the listing. Edit the name, genre, difficulty, description, instructions, colors and controls. Do not edit `bytes` or `sha256`. The release workflow writes them.
- Do not edit `tools/` or `.github/`. Do not commit `game.zip` or `preview.zip` by hand.

## Hard limits

- No network. The game cannot load scripts, fonts, images or data from other sites, and cannot call APIs. Bundle every library and asset into `src/`. No CDN links.
- `game.zip` must stay under 50 MiB. Smaller loads faster. Compress audio as `.ogg`, `.mp3` or `.m4a` and images as `.webp`.
- No frames, pop-ups, links that leave the page or forms.
- Draw the game into one main `<canvas>`. The arcade copies that canvas onto the cabinet screen in 3D and VR.
- Use `requestAnimationFrame` for the game loop. Do not use `setInterval` or `setTimeout` to drive frames. The arcade pauses and steps the game through `requestAnimationFrame`.
- Start audio only after the first key, click, tap or button press.

## Input

Support as many of these as fit the game, using standard browser events:

- Keyboard: `keydown` and `keyup` with `event.code`.
- Pointer: `pointerdown`, `pointermove`, `pointerup` on the canvas. This covers mouse and touch.
- Gamepad: `navigator.getGamepads()` with the standard mapping. Button 0 is the main action.

`controls.layout` in `tilt.json` picks the hardware drawn on the cabinet: `stick`, `rotary`, `twin`, `trackball`, `spinner`, `wheel`, `yoke`, `flippers` or `buttons`. Read the matching standard input: axes 0 and 1 to move, axes 2 and 3 to aim, pointer movement for a trackball or spinner, axis 0 with buttons 7 and 6 for a wheel with gas and brake.

For your own arrangement use `"layout": "custom"` with `controls.items`, a list of up to 12 parts, each `{ "type", "x", "y" }` with positions from 0 to 1 across and front-to-back on the deck. `preview/panel.webp` is the printed overlay under the hardware, drawn at 2:1.

The arcade forwards its own controllers, including VR controllers, through these same events. Do not require a mouse hover, right click or a physical keyboard.

## Score

The arcade exposes `window.tilt` inside the frame. It is undefined everywhere else, so guard every call:

```js
window.tilt?.start()          // on the first input of a run
window.tilt?.score(points)    // whenever the score changes, whole numbers
window.tilt?.gameOver(points) // once, when the run ends
```

Pause, mute, volume, fullscreen and leaving are handled by the arcade. The game may call `canvas.requestFullscreen()`, and the arcade then shows its whole frame fullscreen. Size the canvas with CSS so it fits any window shape, as the starter does. Do not build your own pause menu or exit button.

## Check your work

```sh
node tools/release.mjs     # packs and reports any problem with tilt.json or the archives
```

Open `src/index.html` in a browser to play outside the arcade.
