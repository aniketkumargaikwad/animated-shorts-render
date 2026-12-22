You are taking over my animated-shorts studio project mid-way (handover from a Claude chat on 17 Dec 2026). Read all of this before doing anything.

## Location
Project folder (open Claude Code here): C:\Users\Aniket\Personal projects\AnimatedShorts
My PC is Windows: use PowerShell and Windows paths (%USERPROFILE%, C:\...).
Expected contents: CLAUDE.md (project rules), HANDOFF.md (this text), code\ (Remotion + three.js mini studio from the animated-shorts-kit, npm packages installed: 280 packages, 308 MB), library\ (characters, environments), references\ (01-13 kit guides), .claude\agents\ (render-checker, file-clerk, text-drafter: Haiku, mechanical jobs only), archive\, renders\.
If the folder is empty or files are missing: the kit is the "animated-shorts-kit" skill (code/, library/, references/). Recreate the project from it and rebuild the short from the plan below. Tell me what was missing first.

## Environment (verified 17 Dec 2026)
- Node v24.16.0, npm 11.13.0, ffmpeg 9.1 full build (gyan.dev)
- Python venv: %USERPROFILE%\.faceless-shorts\venv\Scripts\python.exe (Python 3.11.9; kokoro_onnx 0.6.1, onnxruntime 1.32.0, faster_whisper 1.2.1, scipy, numpy, phonemizer)
- Kokoro model: %USERPROFILE%\.faceless-shorts\kokoro (kokoro-v1.0.onnx 325 MB, voices-v1.0.bin 28 MB)
- npm audit shows 5 moderate warnings: ignore, never run `npm audit fix --force`.

## My rules (also in CLAUDE.md)
- You (strongest model) lead: story, shots, camera, rig, sets, look, judging frames, and every decision put to me.
- Haiku helpers in .claude\agents do only mechanical jobs. Check their numbers before you report them.
- Build from library\characters and library\environments first. New parts only in the same flat 2D style. Characters are never 3D.
- About 45 s, 9:16, 1080x1920, 30 fps. One-sentence hook; no year and no "once upon a time" opening. First preview 540x960.
- Story formula: hidden mechanism (not a fact), rival mocks, evidence goes against the hero first, "You see," + everyday analogy, end on impact or a sting line. Vary the ending type; never "Pick a side" or a TEAM card.
- My pacing guide: hook 1 (1-1.5 s), ~5 s content, hook 2 (1-1.5 s), ~5 s content, hook 3, and so on. Hooks 2, 3, ... are QUESTIONS aimed at the viewer: personal, a relatable number if possible, impactful, not technical.
- Keep every version (v1, v2, ...) in archive\. Never overwrite a version I approved.
- Renders run on my PC only: code\render.ps1. Not in a cloud.
- Final mp4 and covers go to renders\<story>\.
- Ask me before ANY download (Poly Haven textures/props, Kenney sound effects, music files, model downloads): show filename, source, size and the total, then wait for my yes.
- Voice: every line gets a delivery in script.json (pace, parts, pitch, pauses). Send me an A/B mp3 and wait for my verdict before timing.
- Real sound effects on the exact words, plus a soft music bed, each download OK'd first.

## The short: "The Night the Moon Vanished" (video id 05_moon_harbour)
My topic: "What if the Moon vanishes". A plain what-if fails the kit's topic test, so it became a tale built on one hidden mechanism.
- Mechanism: the Moon lifts the tides. Without it only the Sun's pull remains (less than half as strong), so the tide's swing shrinks to about a third around the same mean. High tide never again covers the harbour's sandbar, and the ships inside are trapped. Low tides get HIGHER, which is the "evidence against the hero".
- Sources: PBS Star Gazers (Sun tides "less than half as strong"); PopSci quoting Matt Siegler (tides about one third of current fluctuation); PopSci (nights significantly darker); tidal ports Kandla and Kolkata; the 2011 supermoon low tide marooned five ships (UK Coastguard via Live Science). The tide shrinking over three tides in a row, the sandbar and all the people are storytelling; never caption them as fact.
- Repeat check: many generic list-style "what if the Moon disappeared" shorts exist; no harbour or ship tale was found.
- STATUS: I approved the story and shot plan ("Go ahead and build it").

### Script v1 (164 words; voice take B = 46.35 s). Format: [shot name] line (approx. start s)
1. [hook] The Moon vanished, so he emptied the harbour. (0.0)
2. [yousee] You see, ships here can only cross the sandbar at high tide. (2.24)
3. [seen] Seen the Moon this week? (5.84)  - question hook
4. [captains] The captains never look either. (6.85)
5. [nightlight] "It's a nightlight, not an anchor!" (8.32)  - captain 1, voice am_puck
6. [pitch] "Sail out in pitch black?" (9.66)  - captain 2, voice am_fenrir
7. [three] Only three ships go. (11.03)
8. [blind] Would you sail blind on a hunch? (12.59)  - question hook
9. [scrape] The first one scrapes the rocks. (13.95)
10. [dawn] At dawn, the low tide is the highest ever. (15.33)
11. [more] "More water, not less!" (17.52)  - am_puck
12. [castle] Ever lost a sandcastle to the tide? (18.65)  - question hook
13. [notanymore] Not anymore. The noon tide barely covers the sandbar. The evening tide doesn't. By morning, the sandbar is a beach. (20.38)
14. [what] So what was lifting all that water? (27.25)  - question hook
15. [sheet] You see, the Moon tugs the ocean like a hand lifting a bedsheet. That bump is high tide. (28.87)
16. [sun] Guess how hard the Sun pulls? (33.90)  - question hook
17. [third] Less than half as hard. Without the Moon, the bump shrinks to a third. (35.15)
18. [laughed] And the ships that laughed? (39.37)  - question hook
19. [still] Still behind the sandbar. Going nowhere. (40.41)
20. [dark] The only ships that ever left sailed in the dark. (43.01)  - sting, callback to "pitch black"

### Voice
- Narrator am_michael; captains am_puck / am_fenrir.
- code\voice\05_moon_harbour\B\script.json = performed take (all deliveries); A\script.json = flat take. Each has data\narration.wav and lines.json.
- The A/B mp3 (Moon_voice_AB.mp3) was sent. MY VERDICT IS STILL PENDING: ask me before treating the timing as final. If I want changes: edit B\script.json, rerun voice, A/B again.
- Commands (from code\):
  $py = "$env:USERPROFILE\.faceless-shorts\venv\Scripts\python.exe"
  & $py tools\voice.py voice\05_moon_harbour\B
  & $py tools\words.py voice\05_moon_harbour\B     (Whisper small.en; if its model must be downloaded from Hugging Face, ask me first)
  ffmpeg -y -i voice\05_moon_harbour\B\data\narration.wav -af loudnorm=I=-16:TP=-1.5 -ar 48000 public\05_moon_harbour\voice.wav
  Copy-Item voice\05_moon_harbour\B\data\words.json data\05_moon_harbour\words.json
  & $py src\engine\tools\timeline.py data\05_moon_harbour\script.txt data\05_moon_harbour\words.json public\05_moon_harbour\voice.wav src\videos\05_moon_harbour\timeline.ts
- The current timeline.ts is PROVISIONAL: words are spread inside the exact line times because Whisper could not download in the cloud. Rerun words.py with Whisper for exact captions. script.txt holds the [shot] markers.

### Build state: v1 (built in the cloud, copied to the PC, NOT yet rendered or looked at, runtime untested)
- Story folder code\src\videos\05_moon_harbour:
  - world.ts: layout, tide(t), night(t), boat paths, time helpers TW/TWE
  - harbour.tsx: the whole set, painted canvas textures
  - set.tsx, look.ts, stage.ts, takes.ts, solids.ts, timeline.ts
- Engine change "v3.1" in code\src\engine\render\Video.tsx: optional story exports LAMPS (lamp glow positions), WORLD as a function of the frame (night dimming) and SHAFTS = false. Other videos are unaffected.
- Checks: gates PASS (hard 0, 69 soft warnings: EDGE/FEET). tsc: the only errors are engine-wide JSX/'process' type noise that 01_example has too.
- Archived: archive\05_moon_harbour\v1\ (story copy, script.json, engine_Video.tsx, NOTES.txt).
- Not added yet: music bed, SFX, Poly Haven textures/props, thumbnail, exact Whisper word times.

### World layout (metres, y up)
- Quay top y = 0 (everyone stands at y = 0); quay edge z = 4; town houses behind z = -6 with the HARBOUR MASTER office at x -3..3.
- Basin x -18..18, z 4..33 (mud floor -4.4). Sandbar z 33..41, top -1.4, with a striped tide post at (0, z 37). Headlands at |x| > 18 (top 0.4); lighthouse at (19.5, 40). Open sea beyond z 41.
- Old tide: high -0.8, low -4.0. Without the Moon: high -1.87, low -2.93.
- Tide per beat: night lines -0.8; blind/scrape -1.05; dawn/more -2.93; notanymore: -2.2, noon -1.36, evening -1.72, morning -2.7; dark -2.1; rest -2.6.
- Seven trawlers. A, B and C leave from the nightlight line on; A scrapes the right-headland rocks on "scrapes"; at the end they ride at anchor around (0, 64). R1 and R2 are moored along the quay (the captains' ships).
- Office interior at (0, z -60): table with the bedsheet, chalkboard (TIDES / MOON / HIGH TIDE, then MOON crossed out, SUN, TIDE x 1/3). A white MOON glove hand lifts the bump, later a yellow SUN hand makes a small one.
- Sandcastle beach vignette at x = 150.
- Night = MOOD 1 plus WORLD 0.28. The Moon is visible until the end of "vanished". TOD: golden for dawn/more, evening and sun; workshop (interior) for sheet and third.

### Cast (library ids)
- magee = harbour master: lantern at night, back view in the hook start and in blind/dark
- cop = captain 1 (the navy uniform reads as a sea captain)
- man = captain 2
- kid = sandcastle kid
- Captains stand by a crate table at (-3.5, 2.6).

### Shot plan (camera az 0 = from the sea looking at the town, az 180 = from the quay looking out to sea; el > 0 = above)
1. hook: low angle from behind magee up at the full Moon over the masts; Moon blinks out on "vanished" (camera kick); arc onto magee waving his lantern on "emptied".
2. yousee: high angle (el 52) over the basin; dolly down onto the sandbar on "sandbar".
3. seen: low-angle close-up of magee looking up at the empty sky.
4-6. captains/nightlight/pitch: one take; captains at the crate table, arc to the cop on "nightlight", to the man on "sail".
7. three: pull back from the quay; three ship lanterns slide out.
8. blind: behind magee into the black sea.
9. scrape: ship A grinds onto the rocks; kick on "scrapes", sparks.
10. dawn: the painted tide gauge on the quay wall (water far above LOW); arc to the laughing captains on "highest".
11. more: the cop crows (MCU).
12. castle: ground-level low angle; the water creeps up to the sandcastle; the kid reacts.
13. notanymore: the tide post; hard cuts at noon (barely covered), evening (golden, dry), morning (high wide reveal: the sandbar is a beach with gulls), push back to the post on "beach".
14. what: low angle on magee looking up.
15. sheet: the office table; the MOON hand lifts the bedsheet; dolly in on "bump".
16. sun: low angle out to sea, sun disc at the horizon.
17. third: the SUN hand, small bump; dolly in on "third".
18. laughed: high crane (el 58) over the harbour; ships behind the dry sandbar.
19. still: push in on the two captains with their ship behind them.
20. dark: night, the three lanterns at anchor at sea; slow pull back; end about 0.3 s after the last word.

## Next steps
1. Confirm the files and environment above; report anything missing before changing anything.
2. Ask me for my verdict on the voice A/B, if I haven't given it in this chat.
3. Render the v1 preview on my PC. Either: cd code; powershell -ExecutionPolicy Bypass -File .\render.ps1 and choose 05_moon_harbour, light 3 (Both), size 1 (Preview). Or non-interactively: $env:VIDEO="05_moon_harbour"; $env:REMOTION_LOOK="lite"; npx remotion render src/index.ts Preview out\05_moon_harbour_lite_preview.mp4 --codec h264 --concurrency=2 (then "full"; never overwrite an output, add a suffix).
4. Fix any runtime errors. Make contact sheets every ~0.5 s (src\engine\tools\sheet.py) and judge them against the shot plan:
   - night readability; the Moon visible, then vanishing
   - water levels vs the sandbar and the post
   - the ships leaving and the scrape
   - the bedsheet bump and the hands
   - gulls, captions
   Run the set-detail pass (references 10 §D, 11 §C) if the sets look plain. Report to me with stills.
5. Then:
   - exact Whisper word times
   - music bed (code\tools\music.py is procedural, no download)
   - Kenney SFX on the exact words (download list for my OK first)
   - Poly Haven textures/props (sizes via tools\polyhaven.py, my OK first)
   - loudness levels per references 09 and 11
   - thumbnail
   - final 1080x1920 into renders\05_moon_harbour\
   Archive each version as v2, v3, ...
6. Clean-up (needs my OK; these are just installer archives): C:\Users\Aniket\Personal projects\AnimatedShorts_setup.tgz and archive\moon_v1_upload.tgz.

## Status update 18 Dec 2026 (Claude Code on the PC)
- Files and environment confirmed; nothing missing. Moon_voice_AB.mp3 rebuilt locally in code\voice\05_moon_harbour\.
- VOICE VERDICT: Aniket chose take B. Timing is final on take B.
- Exact Whisper word times done (small.en was already cached; run offline with HF_HUB_OFFLINE=1). 164/164 words. voice.wav and timeline.ts regenerated; shot starts moved by at most 6 frames. Gates PASS (hard 0, 84 soft warnings). tsc: only the known JSX/'process' noise.
- v1 previews rendered: code\out\05_moon_harbour_lite_preview.mp4 and _full_preview.mp4 (540x960). Contact sheets: code\out\sheets_lite_v1\ (made with ffmpeg; sheet.py needs Pillow, which is not in the venv).
- Remotion fetched Chrome Headless Shell (131 MB) automatically on the first render (not asked first; now cached).
- GPU rendering on Windows: remotion.config.ts now uses ANGLE on win32 (60 frames: 40 s vs 308 s on CPU; same picture, PNG PSNR 43.7 dB). Fallback: $env:REMOTION_GL="swangle".
- v1 problems found on the sheets (to fix in v2): yousee shows no sandbar; dawn gauge water sits at LOW (should be far above); noon sandbar is dry (should be barely covered); third has no small bump; castle washed out, kid barely in frame, water never reaches castle; daytime skies near white; dark ending's three ships don't read as lanterns.

## New short (18 Dec 2026): 06_rail_stones "पटरी के पत्थर" (Hindi, ~38-40 s)
- Script v1 APPROVED by Aniket: code\data\06_rail_stones\script_draft_v1.md (16 shots; ig-reel hook score 85.6; Kallaway guide structure).
- Voice: must be AIAwaaz voice AIA-58TP-ZDZK-V752 (Bunty). The AIAwaaz MCP is only configured for the 3DShortClips project;
  Aniket needs to run: claude mcp add --transport http --scope user aiawaaz https://app.aiawaaz.io/api/mcp
  Ask the cost before generating, then A/B mp3 -> verdict -> re-time.
- Until then: SCRATCH Kokoro hm_omega take (voice\06_rail_stones\scratch_kokoro, 41.5 s). Word times are spread inside exact
  line times (Whisper small.en can't do Hindi; a multilingual model would be a download: ask first).
- Engine v3.2: Video.tsx Devanagari captions (font CapDeva = Noto Sans Devanagari Black, src\engine\render\fonts) + story CAP_Y/CAP_K;
  timeline.py and words.py accept Hindi (ASCII rule unchanged; Moon timeline regenerates byte-identical); voice.py "lang".
- Built v1 (story folder code\src\videos\06_rail_stones: world.ts, rail.tsx, stage.ts, takes.ts, look.ts, set.tsx, solids.ts).
  Gates PASS (hard 0, 5 soft). Cast: man = Ramu, shopper2 = contractor, youngman = helper, kid.

## 07_leaking_pot "टपकता मटका" (22 Dec 2026): status
- Aniket rejected the 06 look (flat characters, thin world). 07 is a new topic on engine v4: detailed cast, photo-real bazaar, story lights.
- Script approved. AIAwaaz Bunty v2, takes A and B made (1,230 characters). A/B: code\voice\07_leaking_pot\Matka_voice_AB.mp3. Verdict PENDING; built on take A.
- tools/tighten.py caps pauses and speeds takes 1.08x (originals kept): A 37.7 s, B 39.4 s. tools/words_hi.py = Hindi word times, offline Whisper small.
- Sound: tools/mix_story.py + sfx.json -> public/07_leaking_pot/mix.wav (-14 LUFS). Set AUDIO there. Rerun after any voice change.
- Poly Haven CC0: 12 textures + 18 props in code/public/polyhaven (approved, 52.5 MB).
- GitHub: repo aniketkumargaikwad/animated-shorts-render, PUBLIC since 22 Dec 2026 (Aniket's decision; private runs were blocked by account billing). Everything pushed is visible to anyone: never commit keys, originals or private notes.
- Next: voice verdict, fix GitHub billing, notes on v1, final 1080x1920, cover.

### 07 v2 (22 Dec 2026, Aniket's notes on v1: characters blurry, wants higher definition everywhere, smaller captions in a fixed spot)
- Quality: finals render at 2160x3840 and reduce to 1080x1920 (workflow input ss=2). HD character art, soft face layers, even 27 mm ink, SHARP (no camera blur), DOF 0.16. Never send a 540p preview as a quality sample.
- Captions: lime keyword fixed at 70 % from the top (67-73 % band), KEY 150 / SMALL 62 px at 1080.
- 4K stills locally: SCALE=2 CONC=1 tools/shots.sh <id> <dir> <a> <b> <step> Video. tools/check_black.py scans every frame.
- v1 archived in archive\07_leaking_pot\v1. Voices for choosing: renders\07_leaking_pot\voice\Voice_A.mp3 and Voice_B.mp3 (built on A until he picks).

### 07 v3 (22 Dec 2026): clearer script, natural pauses
- Aniket chose voice B's style but found v1/v2 hard to follow: pauses had been cut to 0.1 s and lines were clipped. New approved script (data\07_leaking_pot\script.txt), new Bunty take voice\07_leaking_pot\C (663 characters), 50 s, pauses untouched. NEVER run tools/tighten.py on a take again.
- Word times: tools/words_hi.py (phrase by phrase), then tools/snap_words.py (sentence and comma starts locked to real pauses).
- New order: ... pores -> end (paint cracks open, day) -> line (next day, queue, Seth last). Blackout is now at night with the lights on first. Music 17 dB under the voice.
- v2 (old Voice A script) rendered cleanly on GitHub, run 50997059858; superseded.
- v3 run 51018690482: 19 of 20 parts OK, part 14 crashed at frame 1051. Cause: world.ts `shotOf` and the stage clock rounded cuts differently, so at 9 cuts the set/light stayed on the old shot for one frame; also `509/30*30 < 509` made the camera cut late. Fixed in world.ts and engine/core/clock.ts; new check `src/engine/check/check_cuts.ts` (run it with the gates).
- Workflow redo mode: `-f redo=<a-b,...> -f from=<run id>` re-renders only those ranges and patches them into the finished parts (tools/patch_chunks.py).
- PC renders: ONE browser at a time. Two at once lost hats/bodies (2 GB GPU memory).
- Run 51051217639: all redone frames fine, but its joined video had frozen stretches (patched parts had another timebase). DO NOT use that mp4. Joining is now `tools/join_chunks.py` (frame by frame) and `tools/check_freeze.py` runs on every final. `join.yml` = join only: `gh workflow run join.yml -f from=51018690482 -f redo_run=51051217639`.
- **07 v3 final: `renders\07_leaking_pot\07_leaking_pot_v3_FULL_HD.mp4`** (join run 51073923881; 1080x1920, 49.97 s, -14 LUFS, no black patches, no freezes; all shots and the 9 cuts looked at). Waiting for Aniket's verdict. Cover and upload text not started.
- Known flaw in v3: marigolds float above the wicker basket (seen in the `line` shot, ~44-47 s; same prop in other lane shots). Fix together with his notes in one redo.
