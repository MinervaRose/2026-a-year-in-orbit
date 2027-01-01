# 2026 — A Year in Orbit

An in-progress static cinematic archive. WO-002 previews the complete eight-stop voyage with Previous, Continue, direct destination jumps, Skip and opening replay. Full archive records and explanations belong to the next owner-authorised work order.

Requires Node 22.12+ and npm. Run `npm ci`, then `npm run dev`. Use `npm test`, `npm run check:data`, and `npm run build` for local verification. `npm run preview` serves the production build at the configured `/2026-a-year-in-orbit/` base path.

The artwork is local under `public/assets/cinematic/`. The public data and asset manifest are under `data/`. The opening panorama and eight destination plates are authored AI-generated cinematic artwork. A transparent cockpit foreground stays above the scene; an authored warp tunnel animates above the shared real-time 3D transit. Each destination has a separate authored approach visual, including the reused original blue crystalline AI image. The eight approach visuals and two shared visuals are separate from the nine primary plates in the manifest. The same image compositor handles all approaches; the writing pair and Oort use a gentler push to keep their companion bodies in view.

The flight computer is fictional. It converts sampled camera-path distance at a fixed scale of **0.1 parsec per scene unit**; these readings are visual storytelling, not measured astronomical distances. No external runtime font service is used. Display text falls back to local system fonts when Space Grotesk is unavailable.

For headless Chrome review, use a fresh profile under the system temporary directory (for example, `--user-data-dir="$env:TEMP\year-in-orbit-chrome-$PID"` in PowerShell). Keep screenshots in `review/`, but never place a Chrome profile there.
