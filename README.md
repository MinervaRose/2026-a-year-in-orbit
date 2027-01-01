# 2026 — A Year in Orbit

An original, fictional cinematic system for exploring 29 curated records from 2026 across seven planets and one outer region. The static application combines a shared real-time Three.js scene for distant scripted transit with pre-authored AI-generated cinematic artwork for the opening, approaches and orbital views. Lighting in the artwork is fixed. This is not a Solar System simulation or a fully rendered planetary surface.

## Run locally

Requires Node.js 22.12.0 or later and npm. From the repository root:

```sh
npm ci
npm test
npm run check:data
npm run check:release
npm run build
npm run preview
```

Open the preview URL printed by Vite under `/2026-a-year-in-orbit/`. `npm run dev` starts the development server. The configured repository base is in `vite.config.js`.

## Navigate

Choose **Begin voyage**, then **Previous** or **Next** at each destination. **Skip flight** settles an active journey. **Star map** jumps directly to any destination and can replay the opening. The final destination offers **Complete voyage** and a closing screen with **Begin again**. Select individual milestones within each destination.

**Warp drive / Instant travel** controls motion; the system reduced-motion preference is respected. **Reading view** offers the complete archive without 3D rendering and remains available if WebGL or imagery fails. Controls are keyboard operable. **Music on/off** controls optional looping playback; music begins only after a visitor starts or chooses a destination and fades at the closing screen. Muting pauses playback, and replay resets it.

The flight computer is fictional. It converts sampled camera-path distance at a fixed scale of **0.1 parsec per scene unit**; these readings are visual storytelling, not measured astronomical distances.

## Assets and rights

The 29 archive records are curated from public-safe owner-approved material. Their evidence links are in the data, where available. `data/asset_manifest.json` lists the nine primary artwork plates and ten auxiliary visuals with provenance, dimensions, hashes and rights statements. The artwork is original AI-generated material supplied for this project. The local Space Grotesk Regular font is licensed under the SIL Open Font License 1.1; its notice is at `public/assets/fonts/space-grotesk/OFL.txt`.

“Newer Wave” by Kevin MacLeod (incompetech.com) is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Track source](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2000024) and [audio credits](public/assets/audio/CREDITS.md). The audio file was supplied by the project owner.

[LICENSE.md](LICENSE.md) distinguishes MIT original source code, CC BY 4.0 original documentation, reserved rights in personal archival content and original visuals to the extent held, and separate licences for third-party assets. Dependencies retain their own licences. See [rights policy](docs/RIGHTS_POLICY.md).

## GitHub Pages

The owner controls publication. After accepting the local release, the owner commits and pushes the reviewed files to the default branch, sets repository visibility to public when ready, then selects **Settings → Pages → Build and deployment → Source: GitHub Actions**. In **Actions → Deploy to GitHub Pages → Run workflow**, select the default branch and dispatch. Wait for the `build` and `deploy` jobs to pass, then open `https://minervarose.github.io/2026-a-year-in-orbit/`. Confirm opening, navigation, reading view, soundtrack, and static assets at that URL before linking it elsewhere. The workflow runs only on manual dispatch and deploys `dist`.
