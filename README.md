# 2026 — A Year in Orbit

An in-progress static cinematic archive. WO-001 previews the opening artwork, a shared real-time camera voyage, an authored Artificial Intelligence approach, and the approved arrival artwork. Archive records and the remaining route are scheduled for later owner-authorised work orders.

Requires Node 22.12+ and npm. Run `npm ci`, then `npm run dev`. Use `npm test`, `npm run check:data`, and `npm run build` for local verification. `npm run preview` serves the production build at the configured `/2026-a-year-in-orbit/` base path.

The artwork is local under `public/assets/cinematic/`. The public data and asset manifest are under `data/`. The opening panorama and eight destination plates are authored AI-generated cinematic artwork. A transparent cockpit foreground stays above the scene; an authored warp tunnel animates above the shared real-time 3D transit. The original blue crystalline opening artwork is reused as a separate AI approach visual. These three auxiliary visuals are separate from the nine primary plates in the manifest.

The flight computer is fictional. It converts sampled camera-path distance at a fixed scale of **0.1 parsec per scene unit**; these readings are visual storytelling, not measured astronomical distances. No external runtime font service is used. Display text falls back to local system fonts when Space Grotesk is unavailable.

For headless Chrome review, use a fresh profile under the system temporary directory (for example, `--user-data-dir="$env:TEMP\year-in-orbit-chrome-$PID"` in PowerShell). Keep screenshots in `review/`, but never place a Chrome profile there.
