# AnimatedShorts — project rules

Kit: animated-shorts-kit (copy of its `code/`, `library/`, `references/` lives here).
Owner/final judge: Aniket. Windows PC.

## Who does what
- Opus (lead) owns: story, shots, camera, rig, sets, look, judging frames, and every decision put to the user.
- Haiku helpers in `.claude/agents` (render-checker, file-clerk, text-drafter) do mechanical jobs only.
  The lead checks their numbers before reporting them.

## Build
- Build from `library/characters` and `library/environments` (and the code kits) first.
- New parts only when the story needs them, in the same flat 2D style. Characters are never 3D.
- Target ~45 s, 9:16, 1080x1920, 30 fps. First preview 540x960 unless told otherwise.
- One-sentence hook. No year and no "once upon a time" opening.

## Story
- Hidden mechanism (not a fact); rival mocks; evidence goes against the hero first;
  "You see," + everyday analogy; end on impact or a sting line.
- Vary the ending type. Never "Pick a side", never a TEAM card.
- Pacing (user's guide): hook 1 (1–1.5 s) → ~5 s content → hook 2 (1–1.5 s) → ~5 s content → hook 3 → ...
  Hooks 2, 3, ... are QUESTIONS aimed at the viewer: personal, a number they relate to, impactful, not technical.

## Versions
- Every version (v1, v2, ...) is kept in `archive/<story>/vN/`. Never overwrite a version the user approved.

## Render
- Renders run on GitHub Actions (Aniket, 22 Dec 2026): PUBLIC repo `animated-shorts-render` (never push secrets or private files), workflow `render.yml`
  (`gh workflow run render.yml -f video=<id> -f comp=Preview|Video`). PC fallback: `code/tools/render_local.sh`.
- Windows paths and PowerShell. Python: `%USERPROFILE%\.faceless-shorts\venv\Scripts\python.exe`.
  Kokoro model: `%USERPROFILE%\.faceless-shorts\kokoro`.
- Final mp4 and covers go to `renders/<story>/`.

## Asking first
- Ask before ANY download (Poly Haven textures/props, Kenney SFX, music files):
  show filename, source, size, and the total; wait for a yes.

## Look (Aniket's bar, 22 Dec 2026)
- Characters: 2D cut-outs with heavy ink, shaded heads, textured clothes and role props, one own design per role
  (`code/src/engine/chars_pro/cast.ts`; story exports `PRO_CAST = true`). References: `Downloads\characters.docx`.
- World: realistic photo surfaces (`engine/look/phstd.tsx`), dressed ground, sky, weather, foreground clutter.
- Light: sun, moon, cast shadows and practical lights (bulbs, lanterns, fire, sparks).
- Subtitles: one big lime keyword, the frame's other words small and white stacked around it (07 `set.tsx`, `captions.ts`).

## Voice and sound
- AIAwaaz v2 Studio: Hindi = Bunty `AIA-58TP-ZDZK-V752`, English = Brian `AIA-64WK-HKJE-3DC3`. Lively tags only
  ([excited], [amused], [chuckles]...). Never slow or calm tags ([calm], [serious] and similar). Ask before each paid take.
- Every line gets a delivery in script.json (pace, parts, pitch, pauses).
- Send the user an A/B mp3 and wait for the verdict before timing.
- Real SFX on the exact words and a soft music bed, each download OK'd first.

## Current work
- Read HANDOFF.md first (latest status at the bottom). Current short: 07_leaking_pot.
