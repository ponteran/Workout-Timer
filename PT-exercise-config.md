# Morning PT — Workout Timer exercise configuration

Exported from the Workout Timer app (repo `ponteran/Workout-Timer`, file `routine.js` → `DEFAULT_TEXT`), for review.

**Version: Morning PT v4.1 (knee-safe), from Mon 14 Dec 2026.** Orthopaedist's rule (12 Dec 2026): no deep knee bend under load, no twisting on a bent knee. v4.1 adds a 15 s staged stand-up before the first standing exercise. Items 5–25 of the v4 list run in the timer; the banded TKEs (items 1–4) are done before it.

## Summary

| Item | Value |
|---|---|
| Exercises | 28 |
| Total work time | 25:20 |
| Total rest/transition time | 02:50 (27 rests) |
| Get-ready before exercise 1 | 5 s |
| **Total session length** | **28:15** |

## Timing rules (app settings)

- **Work length:** "1" = 60 s, "2" = 120 s. Values written as `40s` are fixed seconds.
- **Rest between exercises:** 5 s, also 5 s on a position change. The exception is lines marked `rest before N`.
- **No rest after the last exercise.**
- **Countdown:** spoken 5‑4‑3‑2‑1 at the end of each exercise. Inside split exercises (intervals, switch) it's 3‑2‑1 before each change, except after parts shorter than 6 s (the 4 s PNF relax), which stay quiet.

## Voice cues

| When | You hear |
|---|---|
| Start | "Get ready. First up: [exercise]." |
| Start of each exercise | Beep, then "Work!" |
| Each rest | "Rest! Next: [exercise]." On a position change: "Rest! Next: [position]. [exercise]." |
| Hamstring PNF | "Contract!" / "Relax!" / "Extend!" at each part |
| Halfway on `switch` exercises (Bird dog) | "Switch!" |
| End | "Workout complete. Great job!" |

## Schedule

Times are measured from pressing Start.

| # | Start | End | Work | Rest before | Position | Exercise | Within-exercise cues |
|---|---|---|---|---|---|---|---|
| 1 | 00:05 | 01:05 | 60 s | 5 s (get ready) | Supine | Knee extension, roller under knees | — |
| 2 | 01:10 | 02:10 | 60 s | 5 s | Supine | Heel slides, alternating | — |
| 3 | 02:25 | 04:25 | 120 s | 15 s (custom) | Supine | Hamstring PNF — BILATERAL 3 cycles | 3 × (contract 6 s + relax 4 s + extend 30 s); cue at each part |
| 4 | 04:30 | 05:15 | 45 s | 5 s | Supine | Glute stretch, knee to opposite shoulder LEFT | — |
| 5 | 05:20 | 06:05 | 45 s | 5 s | Supine | Glute stretch, knee to opposite shoulder RIGHT | — |
| 6 | 06:10 | 07:10 | 60 s | 5 s | Supine | Hollow body hold | — |
| 7 | 07:15 | 08:15 | 60 s | 5 s (position change) | Seated | End-range knee ext., roller under BOTH heels | — |
| 8 | 08:20 | 09:20 | 60 s | 5 s (position change) | Supine | Glute bridge LEFT | — |
| 9 | 09:25 | 10:25 | 60 s | 5 s | Supine | Glute bridge RIGHT | — |
| 10 | 10:30 | 11:30 | 60 s | 5 s (position change) | Side-lying | SLR lateral LEFT | — |
| 11 | 11:35 | 12:35 | 60 s | 5 s | Side-lying | Side plank RIGHT | — |
| 12 | 12:40 | 13:40 | 60 s | 5 s | Side-lying | SLR lateral RIGHT | — |
| 13 | 13:45 | 14:45 | 60 s | 5 s | Side-lying | Side plank LEFT | — |
| 14 | 14:50 | 15:50 | 60 s | 5 s (position change) | Prone | SLR prone LEFT | — |
| 15 | 15:55 | 16:55 | 60 s | 5 s | Prone | SLR prone RIGHT | — |
| 16 | 17:00 | 18:00 | 60 s | 5 s | Prone | Plank, alternating leg lift | — |
| 17 | 18:05 | 18:45 | 40 s | 5 s (position change) | Quadruped | Bird dog | "Switch!" at 20 s (20 s + 20 s) |
| 18 | 18:50 | 19:30 | 40 s | 5 s | Quadruped | Cat-cow | — |
| 19 | 19:40 | 20:10 | 30 s | 10 s (custom, position change) | Side-lying | Thoracic open book LEFT | — |
| 20 | 20:15 | 20:45 | 30 s | 5 s | Side-lying | Thoracic open book RIGHT | — |
| 21 | 21:00 | 21:45 | 45 s | **15 s (custom, staged stand-up)** | Standing | Hip-flexor stretch, back leg straight LEFT | — |
| 22 | 21:50 | 22:35 | 45 s | 5 s | Standing | Hip-flexor stretch, back leg straight RIGHT | — |
| 23 | 22:40 | 23:10 | 30 s | 5 s | Standing | Hip circles LEFT | — |
| 24 | 23:15 | 23:45 | 30 s | 5 s | Standing | Hip circles RIGHT | — |
| 25 | 24:00 | 25:00 | 60 s | 15 s (custom) | Standing | Foam stance, eyes open RIGHT | — |
| 26 | 25:05 | 26:05 | 60 s | 5 s | Standing | Foam stance, eyes open LEFT | — |
| 27 | 26:10 | 27:10 | 60 s | 5 s | Standing | Stance eyes closed RIGHT | — |
| 28 | 27:15 | 28:15 | 60 s | 5 s | Standing | Stance eyes closed LEFT | — |

## Raw configuration (as entered in the app)

Format: `length | position | exercise | options`. Options: `contract 6, relax 4, extend 30` = repeating timed parts; `switch` = "Switch!" halfway; `<word> at N` = say that word N s in; `rest before N` = custom rest before this exercise.

```
1 | Supine | Knee extension, roller under knees
1 | Supine | Heel slides, alternating
2 | Supine | Hamstring PNF — BILATERAL 3 cycles | contract 6, relax 4, extend 30, rest before 15
45s | Supine | Glute stretch, knee to opposite shoulder LEFT
45s | Supine | Glute stretch, knee to opposite shoulder RIGHT
1 | Supine | Hollow body hold
1 | Seated | End-range knee ext., roller under BOTH heels
1 | Supine | Glute bridge LEFT
1 | Supine | Glute bridge RIGHT
1 | Side-lying | SLR lateral LEFT
1 | Side-lying | Side plank RIGHT
1 | Side-lying | SLR lateral RIGHT
1 | Side-lying | Side plank LEFT
1 | Prone | SLR prone LEFT
1 | Prone | SLR prone RIGHT
1 | Prone | Plank, alternating leg lift
40s | Quadruped | Bird dog | switch
40s | Quadruped | Cat-cow
30s | Side-lying | Thoracic open book LEFT | rest before 10
30s | Side-lying | Thoracic open book RIGHT
45s | Standing | Hip-flexor stretch, back leg straight LEFT | rest before 15
45s | Standing | Hip-flexor stretch, back leg straight RIGHT
30s | Standing | Hip circles LEFT
30s | Standing | Hip circles RIGHT
1 | Standing | Foam stance, eyes open RIGHT | rest before 15
1 | Standing | Foam stance, eyes open LEFT
1 | Standing | Stance eyes closed RIGHT
1 | Standing | Stance eyes closed LEFT
```

## Changes in v4.1 (13 Dec 2026)

| Change | In the timer | Why |
|---|---|---|
| Rest before Hip-flexor stretch LEFT | 15 s (was 10 s); session 28:15 | Staged stand-up from side-lying to standing: sit up, pause, rise holding the counter. Low blood pressure in the first seconds after standing |
| Side plank L/R | No timer change. Form: top leg down, top foot planted in front of the bottom foot | Less inward bending load on the bottom knee |
| Glute stretch L/R | No timer change. Form: knee bent at ~90°, not fully folded; hands behind the thigh | Knee screen: no deep knee bend |
| TKEs (outside the timer) | Cue "kneecap over the 2nd toe"; "push inner knees down" only for the lying/seated knee drills | Keeps the standing knee from drifting inward |

Saved lists are migrated by settings rev 11, which changes only that one rest; any other edits to a saved list are kept.

## Changes in v4 (knee-safe, from 14 Dec 2026)

| Removed (v3) | Replacement in the timer | Why (from the v4 list) |
|---|---|---|
| Knee flexion gapping, towel | Heel slides, alternating — 60 s, stop at ~90°, no end-range | Deep bending loads the back of the medial meniscus |
| 90-90 hip switches | Hip circles (CARs) L + R, 30 s each, standing, hand on counter | Rotation load through a bent knee |
| World's greatest stretch | Thoracic open book L + R, 30 s each, side-lying, knees stacked at 90° | Deep lunge position |
| Pigeon R + L | Glute stretch, knee to opposite shoulder L + R, 45 s each, after the hamstring PNF | Deep bend + twist — named by the doctor |
| Couch stretch R + L | Hip-flexor stretch, back leg straight L + R, 45 s each, standing | Deep bend under body weight — named by the doctor |
| Bird dog 60 s | Bird dog 40 s (5 per side), "Switch!" halfway | v4 dose |
| 15 s before Couch stretch R | 10 s before Hip-flexor stretch L (15 s from v4.1); new 10 s before Open book L (getting onto the side); 15 s before Foam stance R kept | v4 transitions |

The Kneeling position is no longer used. Order of the unchanged items (including the side-lying and standing left/right order) is as before.

## Earlier changes (v3 and before)

| Original | In the app | Why |
|---|---|---|
| Hamstring PNF, minutes 3–4 (one 2‑min block, "3 cycles", contract‑relax) | 3 × (6 s contract + 4 s relax + 30 s extend) | Restores the contraction that makes it PNF (video review, Nov 23) |
| Bird dog, Cat‑cow, World's greatest stretch, 1 min each | 40 s each (v4: WGS replaced by open book) | 40 s each requested Nov 20 |
| Bird dog | "Switch!" at the halfway point | Change sides |
| All transitions 5 s | 15 s before Hamstring PNF; 15 s before Foam stance RIGHT | Time to set up the PNF; stand up slowly before balance work |
| Plank, alternating leg lift | No "Switch!" | Re-added Nov 24, removed again Nov 25: legs alternate every rep (~2 s per lift), so there is no halfway change. 30 s per leg is the progression once hips stay level for the full minute |
| Left/right order of side plank, foam stance, eyes‑closed stance | Swapped as listed above | Nov 25 edit |

## Form notes from the video review (Nov 23, 2026)

| Exercise | Seen on video | Do instead |
|---|---|---|
| Side plank L/R (v4.1) | — | Top leg down, top foot planted in front of the bottom foot (staggered) |
| Glute stretch L/R (v4.1) | — | Knee at ~90°, hands behind the thigh, nothing felt at the knee |
| Glute bridge L/R | Hips barely off the mat and sinking over the minute | Reps: drive up until knee–hip–shoulder line up, 2 s hold, lower (~10–12 per minute). Bend the free knee if it stops you reaching that line |
| Plank, alternating leg lift | Hips piked throughout | Glutes tight, hips level with shoulders. Alternate legs, ~2 s per lift. Lower lifts or knees down if form fails |
| Bird dog | ~1.2–1.5 s per rep, kicking | 5 per side with a 2 s hold at full extension (40 s in v4); towel under the knees |
| Hamstring PNF | Head and shoulders curl up during the stretch | Head on the towel, tailbone down. Light push (not maximal) on "Contract", breathe out, no breath‑hold |
| Stance eyes closed | Frequent touch‑downs, one large catch | Normal at this level. Do it next to a counter |
| TKEs (outside the timer) | ~1.35 s per rep, no pause, in flip‑flops | 1 s squeeze at full straightening; barefoot or in shoes |
