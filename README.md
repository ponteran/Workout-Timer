# Workout Timer

An interval timer for a morning PT workout, built as a web app you can install on your iPhone. It runs fully offline once it's installed.

- Defaults: **60 s work / 5 s rest × 30 rounds**, plus a 5 s "Get ready". All of these can be changed in ⚙︎ Settings.
- A female voice says **"Work!"** and **"Rest!"** when each phase starts. It counts down **5‑4‑3‑2‑1** at the end of every work period and says "Workout complete" at the finish.
- **Exercise list (morning PT):** each line of the list is one round. The screen shows the current exercise and its position (Supine, Seated, …). During rests it shows **UP NEXT** (or **NEW POSITION**), and the voice says *"Rest! Next: glute bridge, left."* so you know what to set up.
  - **Position changes:** when the next exercise is in a different position, the voice names it (*"Rest! Next: prone. Straight leg raise prone, left."*) and the screen shows **NEW POSITION**. The rest before it is 5 s by default; you can change that in ⚙︎ → *Rest on position change*.
  - **Per-exercise rest:** add `| rest before 10` to a line to give that one exercise its own rest. In the default list (knee-safe PT v4.1), Hamstring PNF gets 15 s (setup), Thoracic open book LEFT 10 s (getting onto the side), Hip-flexor stretch LEFT 15 s (staged stand-up: sit up, then rise holding the counter) and Foam stance RIGHT 15 s (time to stand up slowly and step onto the foam).
  - **Switch sides:** add `| switch` to a line to split the exercise into two halves. Halfway through you hear 3‑2‑1 and **"Switch!"**, and the screen shows SIDE 1/2 → SIDE 2/2. The clock counts down each half separately. This is used for Bird dog and World's greatest stretch. (The plank alternates legs every rep, so it has no "Switch!".)
  - **Cue at a set time:** add `| stretch at 30` to say **"Stretch!"** 30 s into the exercise, after a 3‑2‑1. Any word works the same way (`hold at 20`, …); recorded words include stretch, switch, relax, extend, hold, contract, push, breathe and rest. The default list doesn't use this; the plank, bird dog and world's greatest stretch use `switch`.
  - **Length in seconds:** write e.g. `40s` instead of `1` in the first column. Cat-cow and World's greatest stretch are 40 s each; Bird dog is 1 minute.
  - **Interval exercises:** if you add `| contract 6, relax 4, extend 30` to a line, that exercise is split into repeating timed parts, each with its own voice cue ("Contract!" / "Relax!" / "Extend!"), colour, clock and 3‑2‑1 countdown, plus a CYCLE x/y counter. Parts shorter than 6 s get no countdown, so it never talks over the next cue. The Hamstring PNF (2 min) runs as 3 × (6 s contract + 4 s relax + 30 s extend), the contract‑relax pattern.
  - With the default list the whole workout takes **29:00**: 26 exercises adding up to 26:20 of work, plus the rests and the 5‑second get‑ready.
  - You can edit the list in ⚙︎ → *Edit exercise list*: one card per exercise with name, length (min or sec), position, rest before, "Switch!" halfway and parts/cues; reorder with ↑ ↓, remove with ✕, **+ Add exercise**, **Reset to PT list**. Each card shows whether the name has a recorded voice or will be read by the iPhone voice. *Edit as text* underneath takes one line per exercise (`length | position | exercise [| options]`) for copy/paste. Changes apply on **Save**. You can also switch the list off to go back to plain rounds. Recorded interval cues: relax, extend, hold, contract, push, switch, breathe, rest. Any other word is read by the iPhone voice.
- Optional subtle **tick‑tock** every second (⚙︎ → Ticking sound). It stays quiet on seconds that already have a voice cue.
- Very large fluorescent‑green digits. The top bar is green for WORK, red for REST and amber for GET READY. The footer shows rounds left and what comes next.
- The layout fits on one screen in landscape on an iPhone, and also works in portrait.
- Controls: ▶/❚❚ pauses and resumes (tapping the digits does the same). ↻ restarts the workout. While a workout is running, tap ↻ twice so you can't restart by accident.
- Timing comes from the wall clock, so the timer doesn't drift.
- Settings are saved on the device.

## Put it on your iPhone

1. **Host it.** On GitHub go to *Settings → Pages*, set *Source: Deploy from a branch*, pick the branch and `/ (root)`, then click Save. After about a minute the app is live at `https://<user>.github.io/Workout-Timer/`.
   (GitHub Pages only works on a private repository if you have a paid plan. Otherwise make the repository public, or drag the folder onto Netlify Drop or Cloudflare Pages.)
2. On the iPhone, open that URL in **Safari**.
3. Tap **Share → Add to Home Screen**. Opening the app from its icon gives you a full‑screen view with no browser bars, and it keeps working offline.
4. Open it once, go to ⚙︎ and tap **Test voice**. You should hear "Work! 5, 4, 3, 2, 1, Rest!". A message also shows the audio status, which should read `Audio running · voice clips 14/14`.

The voice cues are short recordings that come with the app (`audio/<voice>/*.mp3`). They were made with the open-source Kokoro TTS model (Apache-2.0). There are three voices to choose from in ⚙︎ → Voice:
- **Coach – firm (US)**, the default: Kokoro `af_bella`, pitched down about 2 semitones and compressed so it sounds punchier.
- **Coach – firm (British)**: `bf_emma`, processed the same way.
- **Warm (US)**: `af_heart`, the original voice. They play through Web Audio, which works much more reliably on iOS than the browser's speech engine. You can switch to the iPhone's own voices in ⚙︎ → Voice. Exercise names you add or rename yourself have no recording, so the iPhone's speech engine reads them instead. Ask Claude to record new clips if that voice isn't reliable on your phone.

## Tips for reliable audio on iOS

- **Keep the screen on and the app in front.** iOS pauses web apps when the phone locks or when you switch apps. The timer keeps correct time and catches up when you come back, but you won't hear the cues while it's paused. The app asks the screen to stay awake while a workout runs (iOS 16.4+). As a fallback, set *Settings → Display & Brightness → Auto‑Lock → Never* during workouts.
- **Tap ▶ to start.** iOS only allows sound after a tap, and the first tap turns the audio on. If iOS cuts the sound off (for example after a phone call or Siri), any tap on the screen turns it back on.
- **After an update**, close the app fully (swipe it away) and open it again. If you still get the old version, delete the Home Screen icon and add it again.
- **Silent switch / Focus modes.** On iOS 17+ the app asks to play like a media app, so the beeps should come through even when the phone is on silent. If you don't hear cues, flip the ring/silent switch off and turn up the **media** volume.
- **Other apps' audio** (⚙︎ → *With other apps' audio*):
  - *Take over* (default): works in silent mode. If another app starts playing, iOS cuts off the timer's sound. The app tries to get it back by itself; if iOS needs a tap, a yellow **"Sound interrupted — tap to restore"** banner appears. Tapping it, or anywhere else on the screen, brings the sound back without pausing the workout. The tap that restores the sound never pauses the timer.
  - *Play over music / podcasts*: the cues mix with whatever else is playing, and other apps don't cut them off. In this mode **the silent switch mutes the app**, so keep the ringer on.

## Files

`index.html`, `style.css`, `app.js` (all logic), `sw.js` (offline cache), `manifest.webmanifest`, `icons/`, `routine.js` (default exercise list, parser, spoken names), `fonts/` (Bebas Neue, OFL), `audio/` (voice clips; `audio/<voice>/ex/` holds the exercise names and `audio/exercises.json` lists them). There's no build step. To run it locally: `python3 -m http.server`, then open http://localhost:8000.
