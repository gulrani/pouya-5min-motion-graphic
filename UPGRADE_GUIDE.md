# Pouya "5 Minutes Away" — 2D Motion Graphic Bundle

## Project Structure
- `src/index.html`: Deterministic `1920x1080` HTML5 + SVG stage compositor (`window.initTimeline()`, `window.renderFrame(frameIdx)`). Uses `Estedad` Persian font (`assets/fonts/` included for portability).
- `src/rig.js`: Modular layered SVG character rigs (`RicksRig`):
  - `renderPouya(cfg)`: Full articulated 2-bone arms/legs, squash-and-stretch, mismatched sock/shoe toggle (`oneSock`), backwards hoodie toggle (`hoodieBackwards`), dynamic facial expressions (`eyeMode`, `browMode`, `mouthMode`, blinking, `eyelidTwitch`), audio-driven `mouthOpen` lip-sync, sweat drops, tornado spin legs, and grounded `faceplant` pose.
  - `renderMeetTileCharacter(who, t, speakingLevel)`: Boss in bathrobe + coworkers Sara & Reza.
  - `renderStreetCat(x, y, t, panicJump)` & `renderCricket(x, y, t)`.
- `src/scenes.js`: Scene choreography, SVG props/furniture, contact shadows, camera zoom/pan/shake (`camZoom`, `camX`, `camY`, `shakeX`, `shakeY`), HUD popups, and kinetic RTL Persian captions (`renderCaptions`).
- `src/audio_data.json`: Master `30 fps` / `64.0s` (`1,920` frames) timeline metadata, per-frame lip-sync envelopes (`pouyaMouth`, `bossMouth`), and synced caption segments.
- `scripts/build_audio.py`: Processes `tts/line_*.wav`, synthesizes 21 procedural `sfx/*.wav` effects, automates music ducking & comedy silence cut (`43.00s–56.75s`), and outputs `assets/audio/master_mix.wav` + `src/audio_data.json`.
- `scripts/render_video.py`: Parallel Playwright/Chromium headless renderer (`--preview` for 17 beat frames, `--full --workers 6` for full `1920x1080` MP4 export via FFmpeg).
- `assets/backgrounds/`: 4 flat 2D editorial backgrounds (`bg_bedroom.jpeg`, `bg_street_4x1.jpeg`, `bg_hallway.jpeg`, `bg_conference.jpeg`).
- `assets/audio/`: `master_mix.wav`, `raw/music_bg.mp3`, `tts/line_01.wav..line_11.wav`, and `sfx/*.wav`.

## Scene Timeline Overview (`64.00s`, `30 fps`)
1. **0.00s – 4.55s (`bedroom_wake`)**: Alarm `09:28`, Boss calling, wake-up shock.
2. **4.55s – 8.40s (`bedroom_lie`)**: Fake-relaxed lie in bed ("I'm in traffic").
3. **8.40s – 12.50s (`bedroom_busted`)**: Boss yells through phone; eye-pop & floating brows hold.
4. **12.50s – 18.80s (`bedroom_tactical`)**: Red tactical NASA HUD, backwards hoodie, one red sock, spilling coffee & laptop blast-off.
5. **18.80s – 30.80s (`street_sprint` / `street_obstacles`)**: `4:1` scrolling street pan, Snapp/Taxi fail card, slow-mo puddle leap with suspended droplets, angry street cat dodge, `09:29:50` countdown.
6. **30.80s – 40.40s (`office_hallway`)**: Glass door burst, long floor skid marks, magic finger-snap hair fix, cool-guy strut.
7. **40.40s – 44.90s (`conference_enter`)**: Confident entrance into empty room + abrupt music silence cut (`43.00s`).
8. **44.90s – 51.00s (`conference_reveal`)**: Wall Google Meet monitor reveal (Boss in bathrobe + coworkers) + hopping cricket.
9. **51.00s – 56.75s (`conference_excuse`)**: Extreme tight deadpan zoom, eyelid twitch, sweat drop, internet-speed excuse.
10. **56.75s – 64.00s (`conference_outro`)**: Music drops back in, table faceplant (`60.55s`), Boss final text ding (`62.15s`), outro rimshot.
