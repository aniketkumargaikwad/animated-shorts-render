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
- Renders run on the user's PC only: `code\render.ps1` (Windows). Not in the cloud.
- Windows paths and PowerShell. Python: `%USERPROFILE%\.faceless-shorts\venv\Scripts\python.exe`.
  Kokoro model: `%USERPROFILE%\.faceless-shorts\kokoro`.
- Final mp4 and covers go to `renders/<story>/`.

## Asking first
- Ask before ANY download (Poly Haven textures/props, Kenney SFX, music files):
  show filename, source, size, and the total; wait for a yes.

## Voice and sound
- Every line gets a delivery in script.json (pace, parts, pitch, pauses).
- Send the user an A/B mp3 and wait for the verdict before timing.
- Real SFX on the exact words and a soft music bed, each download OK'd first.

## Current work
- Read HANDOFF.md first: full context, status and next steps for 05_moon_harbour (v1 built, not yet rendered; voice A/B verdict pending).
