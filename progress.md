# 2026 — A Year in Orbit: development progress

**Repository:** MinervaRose/2026-a-year-in-orbit  
**Project owner:** Sabrina (MinervaRose)  
**Started:** 31 December 2026 (project preparation and first implementation session)  
**Last recorded:** 1 January 2027, Europe/Paris
**Current gate:** WO-003 implementation complete; owner acceptance pending
**Purpose:** Living, append-only engineering and creative journal; source material for a later DEV Codex tutorial, not a release announcement.

This record was reconstructed from the approved preparation package, owner feedback, and Codex reports shared during development. Code, tests and captures described as reported by Codex have not been independently rerun by the author of this log. Exact durations and outcomes are recorded only where known. This document does not supersede the Product Bible, specifications, ADRs or active work orders.

## 1. Project intention

Create a cinematic, first-person interactive space voyage through selected achievements, learning and creative exploration from 2026. Each destination is a carefully curated part of the year's archive, including a reflection on what was learned. The project is intended both for the DEV New Year Challenge and as a permanent portfolio piece, distinct from the existing Constellations project.

The challenge requires a public repository and a deployed project, demo video or screenshots. Initial preparation and implementation take place privately; publication is a separate owner decision.

### Product and creative constraints

- Seven planets and one Oort Cloud region; eight archive destinations, 29 selected records, nine authored cinematic plates.
- Dedicated AI planet for the MSc AI capstone and defence, rather than a complete chronology of the master's degree.
- Earth and Space: selected NASA ARSET, UNU, ORISAT and planetary protection learning.
- Research and Discovery: Youzetia and bioacoustic topology.
- Twin writing worlds: mathematical/scientific essays and playful/speculative essays; these are Medium articles/essays, not research papers.
- Engineering and Creation: selected Codex Labs missions.
- Mentoring and Assessment: data analysis, data science/ML, data engineering mentoring and professional assessment; no business intelligence category.
- Oort region: Be Ledger Ready, Nevermore Extension, Airline Said No, The Midnight Apothecary and Plant Watering Widget.
- No fabricated project start dates, no expectation of listing every achievement, no unrelated portfolio changes.
- An original film-like identity, not a replica of an existing franchise.
- Initial target: one half-day, approximately two hours of Codex implementation, strictly below four hours of Codex work if feasible. Visual quality is an explicit acceptance criterion, not an optional polish task.

## 2. Preparation and governance — completed before Codex

| Step | Outcome |
| --- | --- |
| Concept and scope | Owner approved the curated planetary journey and its eight destinations. |
| Product Bible | Initial Bible validated; canonical v1.2 incorporates only approved factual/naming corrections. |
| Specifications and governance | Experience, art direction, archive data, architecture, assets, quality/testing, delivery plan, rights policy, AGENTS.md, ADRs and four bounded work orders prepared. |
| Archive and provenance | 29 records reviewed and owner-approved; seven initially flagged external evidence links confirmed by the owner. Learning reflections approved. |
| Visual exploration | Texture-only planetary render trials did not meet the cinematic standard. The owner selected the hybrid approach instead. |
| ADR-0002 | One shared real-time Three.js transit scene plus nine pre-authored cinematic opening/arrival WebP plates, with a controlled dark edit between render modes. |
| Assets | Nine approved local cinematic plates; asset manifest and world configuration reviewed. No external runtime image requests. |
| Rights | MIT original code, CC BY 4.0 original documentation, reserved rights where applicable for personal archive and original visuals. Preserve third-party rights; disclose AI-generated artwork. |
| Repository | Owner created the repository, extracted the definitive preparation package, committed/pushed the baseline and launched Codex. |

The original specification favoured distant planetary proxies, restrained stars, small optional plate movement and no warp effect or cockpit. Subsequent owner reviews identified the need for explicitly authorised changes to these rules. See the chronological decisions below.

### Work-order plan

| WO | Scope | Initial allocation | Current status |
| --- | --- | ---: | --- |
| WO-001 | Scaffold, shared renderer, opening-to-AI cinematic flight and first arrival | 35 min | Owner accepted; committed as `72cebdb` |
| WO-002 | Complete all routes, planets, writing twins, Oort region and shared navigation | 35 min | Owner accepted; committed as `db12315` |
| WO-003 | Archive records, exploration interface, responsive and accessible fallbacks | 30 min | Implemented and verified locally; owner acceptance pending; uncommitted |
| WO-004 | Release verification, documentation, licensing and deployment setup | 20 min | Not authorised / not started |
| Total | Initial implementation allocation | 120 min | Revised actual total not yet known |

Governance: read the active WO and its specified read set; implement only authorised changes; test; report evidence; stop for owner approval; commit/push only when explicitly instructed. Do not autonomously start the next WO.

## 3. Development journal

Entries below are in chronological order; sessions without reliable elapsed times are marked unknown.

### 3.1 — WO-001 initial implementation

**Authorisation:** Scaffold and demonstrate the opening-to-AI flight only.

**Implemented (reported by Codex):**

- Minimal Vite and Three.js app.
- Shared renderer and camera path.
- Approved opening and AI plates, controlled dark arrival edit.
- Begin and Skip controls, reduced-motion arrival.
- Structural checks for archive, destinations and assets.
- Key files: `src/main.js`, `src/scene/renderer.js`, `src/scene/voyage.js`, `src/scene/plates.js`.

**Verification (reported):**

- `npm ci`: passed.
- `npm test`: 3 tests passed.
- `npm run check:data`: passed; 8 destinations, 29 records, 9 matching plates.
- `npm run build`: passed; required execution outside the sandbox because Windows denied esbuild access.
- Production dependency audit: 0 vulnerabilities at that time.
- Headless Chrome: desktop 1440×900, phone emulation 390×844; Skip and reduced-motion arrival worked.
- Node used: 24.24.0. Planned Node 22 compatibility was not tested.

**Evidence (local, gitignored):**

- `review/desktop-opening.png`
- `review/desktop-flight.png`
- `review/desktop-ai.png`
- `review/mobile-ai.png`

**Codex reported elapsed time:** 20m 47s.

**Owner review:** The opening image had potential, but the start button looked unattractive. Flight had some pleasing movement but no convincing approach, the sun looked artificial, and the arrival was understated. Requested pronounced acceleration, moving stars/light rays, dramatic planetary scale, more elegant typography and a midnight-blue/dark-purple palette. Two owner screenshots documented the contrast between the opening artwork and the generic real-time flight.

**Decision:** Withhold visual acceptance. Preserve the technical architecture and approved art; authorise a focused cinematic refinement.

### 3.2 — WO-001 focused cinematic refinement

**Authorisation:** Refine existing opening/UI and the common transit renderer; no new dependencies or artwork.

**Implemented (reported):** Improved opening title/control styling, discrete flight overlay, shared star/planet/starfield rendering and transit. Approved plates, data and architecture unchanged.

**Verification (reported):** `npm test` (3 passed), `npm run check:data` and `npm run build` passed. Keyboard Begin with reduced motion and Skip passed in headless Chrome.

**Evidence (local, gitignored):**

- `review/opening-desktop.png`
- `review/acceleration-desktop.png`
- `review/transit-desktop.png`
- `review/approach-desktop.png`
- `review/arrival-desktop.png`
- `review/opening-mobile.png`
- `review/arrival-mobile.png`

**Codex reported elapsed time:** 20m 19s.

**Limitation:** No approved local Space Grotesk font available; system sans-serif fallback used. Software-rendered headless Chrome does not establish physical-device performance.

**Known subtotal:** 41m 06s of elapsed Codex-assistance time across the first two reported sessions.

### 3.3 — Local development server maintenance

**Problem:** `npm run dev` started Vite 7.3.1 but crashed on Windows with `EBUSY` while attempting to watch a locked Chrome cookies database in `review/chrome-profile/Default/Network/Cookies`.

**Diagnosis:** Git ignore and Vite file-watch ignore are separate. A temporary headless Chrome profile under the project root was inadvertently included in Vite's watcher scope.

**Authorised correction:** Exclude `review/` from Vite's watcher, document creation of future browser profiles in the system temporary directory, verify the dev server. Do not change dependencies or visuals.

**Implemented (reported):** `vite.config.js` excludes `review/`; README documents external temporary profiles.

**Verification (reported):** Vite remained running for over 35 seconds despite the existing profile, and the page returned HTTP 200.

**Elapsed time:** Unknown.

**Tutorial lesson:** Keep runtime/browser scratch data outside the repository and explicitly exclude review directories from file watchers. Git ignore alone does not prevent tooling from accessing them. The browser profile and its contents must never be published.

### 3.4 — Second owner visual review

**Observed:** An improved title hierarchy, violet rectangular control and better planet/star rendering, but still too understated. Flight looked like a compact planetary model or orrery instead of a dramatic journey. Star trails were too faint; the button still lacked elegance.

**Owner direction:** Aim higher, with an original, immersive science-fiction warp effect and genuinely memorable portfolio quality. The owner reported that approximately 20% of the weekly ChatGPT allowance had been consumed by this point; not a measured per-project Codex attribution. The owner rejected lowering the visual ambition to save credits.

**Creative lesson:** Vague adjectives such as “cinematic” were not enough to establish observable acceptance criteria. Repeated broad prompts produced incremental changes, not the desired artistic jump. Define concrete shots, timings, composition, lighting and particle behaviour.

**Specification conflict identified:** The original experience specification explicitly prohibited warp/speed lines. The art direction specified restrained stars and system typography. Those requirements conflicted with the revised owner direction and needed formal, narrow supersession.

### 3.5 — WO-001 cinematography refinement (ADR-0003)

**Authorisation:** One reusable procedural cinematic warp layer, intention-driven opening UI and phased flight. Record the revised visual direction as an architectural decision rather than silently overriding approved specifications.

**Revised choreography (target):**

| Time | Phase |
| --- | --- |
| 0–1 s | Departure |
| 1–2.5 s | Acceleration |
| 2.5–4.5 s | High-speed warp |
| 4.5–6 s | Deceleration / destination emergence |
| 6–7.5 s | Planetary approach and authored plate reveal |

**Design:** Depth-projected stars; luminous tapered rays; blue, indigo, violet and silver highlights; mobile density scaling; suppress distracting planet proxies during peak warp. Retain safe trajectories, shared lifecycle, approved artwork, Skip and reduced motion. Display intentional two-line title and rounded capsule Begin control.

**Implemented (reported):**

- `docs/adr/0003-cinematic-flight-direction.md` records authorised visual amendment.
- Shared procedural warp layer with depth-based particles and tapered streaks.
- Phased flight timing and suppression of planetary proxies at peak warp.
- Two-line title and capsule Begin control.
- No dependency, approved asset or archive-data changes.

**Verification (reported):**

- `npm test`: 4 passed.
- `npm run check:data`: passed.
- `npm run build`: passed.
- Browser playback reached arrival in approximately 7.7 seconds after Begin.
- Skip and immediate reduced-motion arrival: passed.

**Evidence (local, gitignored):**

- `review/adr3/opening-desktop.png`
- `review/adr3/acceleration-final.jpg`
- `review/adr3/peak-warp-final.jpg`
- `review/adr3/deceleration-final.jpg`
- `review/adr3/approach-final.jpg`
- `review/adr3/reveal-desktop.png`
- `review/adr3/warp-mobile.png`
- `review/adr3/reveal-mobile.png`

**Elapsed time:** Unknown.

**Reported limitations:** Approach proxy remains more procedural than the authored plate. Exceptional cinematic quality not claimed. Physical-device performance not measured. No approved local Space Grotesk available; Bahnschrift where installed, then system fallbacks.

**Owner gate:** Pending. No WO-001 commit or push, and no WO-002.

### 3.6 — Third owner visual review: spacecraft continuity

**Owner observations:**

1. Opening plate and artwork are good, but the screen feels too static. Gentle floating motion and stars or celestial objects moving in the background would create depth.
2. Warp originates on the right and looks like fireworks instead of forward travel. The vanishing point should be at the exact centre of the viewport, from the viewpoint of a traveller aboard a spacecraft.
3. The transition from the opening artwork to the procedural flight does not feel like the same universe.
4. The cluster of planets in flight does not communicate a coherent journey between known destinations.
5. The arrival feels underwhelming; a destination-reached moment and meaningful exploration context are needed.

The new title and rounded button are visibly improved relative to earlier screenshots.

**New direction proposed in response to owner feedback (implementation not yet reported):**

- A persistent, lightweight spacecraft observation-window frame and subtle instruments across the major scenes, providing a consistent first-person visual identity.
- Opening plate with restrained ambient camera-like drift and layered moving stars, without warping the actual artwork or suggesting that it is real-time 3D terrain.
- Use the existing procedural orbital geometry as an explicitly stylised onboard navigation-computer view, bridging plate and flight intentionally.
- Shared flight states: destination programmed, flight engaged, warp transit, orbital approach, destination reached.
- Route- and progress-driven fictional telemetry (warp intensity, remaining distance in parsecs, voyage progress). Label telemetry as simulated; do not imply scientifically measured flight data. No arbitrary fake readings unrelated to route progress.
- Re-centre warp at the exact viewport centre; continuous perspective flow towards and past the viewer, not off-centre radial fireworks.
- Strengthen arrival reveal with the genuine destination title and exploration context. Full archive/topic interaction remains WO-003; no inert fake controls.
- Preserve the approved plates and archive, shared architecture, accessible navigation, Skip, reduced motion and performance discipline.
- Explicitly record the changed cockpit/telemetry requirements in ADR-0003 or an owner-approved superseding decision: earlier specs prohibited cockpit clutter and faux HUDs. Preserve the canonical Bible and do not silently broaden unrelated scope.

**Status:** Proposed owner-directed amendment. No implementation outcome, test or timing is known yet. The owner must retain the WO-001 visual gate and explicitly authorise a commit before WO-002.

## 4. Budget and acceptance record

| Activity | Reported elapsed Codex time |
| --- | ---: |
| Initial WO-001 implementation | 20m 47s |
| First focused visual refinement | 20m 19s |
| Windows watcher maintenance | Not reported |
| ADR-0003 cinematography refinement | Not reported |
| Spacecraft continuity amendment | Not yet reported |
| **Known minimum elapsed total** | **41m 06s** |

The initial 35-minute WO-001 allocation has been exceeded by the known sessions alone. The real total is higher and must not be inferred from wall-clock timestamps or presented as 41m 06s exactly. The owner reported 20% weekly allowance usage during visual iteration; no conversion from elapsed time to credits is justified.

**Current technical status:** Last reported tests (4), data check and build passed; latest reported Skip and reduced-motion checks passed. Node 22 and hardware/physical-phone performance remain unverified. No release or deployment is claimed.

**Current artistic status:** WO-001 not accepted. The owner judges the complete motion sequence, not merely a successful build or an attractive still image.

**Commit gate:** Only after explicit owner acceptance, review changed files and Git identity, then authorise commit. Suggested WO-001 commit: `feat: establish cinematic orbital rendering`. No app commit/push has been reported at this checkpoint.

## 5. Lessons for the later Codex tutorial

- Prepare a product baseline, a finite content selection, approved assets, explicit decisions and bounded work orders before implementing.
- A visual acceptance gate is as important as unit tests when artistic quality is a core deliverable.
- Separate a visually striking authored plate from its real-time counterpart honestly; hybrid rendering trades free 3D surface rotation for excellent close-up composition.
- A successful build, functional animation and even headless captures do not establish immersive cinematic quality.
- When requirements evolve, name the conflicting specification and authorise a narrow ADR change rather than asking the agent to disregard its own instructions.
- Give concrete acceptance criteria: viewport centre, particle motion direction, shot composition, timing, layout and observable behaviours.
- The collection of planets was technically adequate but visually incoherent. The spacecraft/navigation concept arose from owner review, not from an automatic agent feature expansion.
- Reuse a single rendering/navigation system across all destinations. Avoid seven bespoke implementations.
- Conserve credits through targeted prompts, a single shared implementation, concise reports and no unnecessary dependency changes. Do not sacrifice mandatory verification or artistic requirements.
- Keep temporary screenshots and headless browser profiles untracked; isolate runtime scratch files. Preserve only approved, privacy-safe visual evidence for later publication.
- Record failures, rejected approaches, measured duration and remaining limitations honestly. The final tutorial should explain the collaboration and decision-making, not portray a frictionless one-shot success.

## 6. Evidence preservation and update protocol

Keep this file at the repository root as the living engineering journal. It is an owner-approved addition to the documentation process; it does not authorise new product scope. Preserve the dated history rather than replacing older entries with the latest result.

Before each Codex STOP/report:

1. Append a dated entry for that session, even if it ended with a blocker or failed acceptance.
2. Record the active WO, exact authorisation, the most relevant prompt/requirements, files changed, design decisions, tests actually executed and their outcomes.
3. List evidence paths and environment/device details; distinguish observed results from untested claims.
4. Record elapsed time when available, remaining issues, and status of owner review.
5. After owner feedback, append it separately; record the actual acceptance/commit/push only when confirmed.
6. If the owner changes scope, reference the approved ADR and describe the reason and impact. Do not rewrite prior history.
7. Do not add credentials, private contact details, raw browser profiles, confidential learner/candidate information or unreviewed private links. Review any later public-facing material for privacy.
8. Keep local `review/` screenshots outside Git. To preserve tutorial evidence longer term, select and copy only privacy-safe captures into a separately controlled archive after owner approval. Do not copy browser profiles. Retain meaningful before/after screenshots with stable names and capture dates.

No need to launch a separate expensive Codex run solely for journal updates; include this small task in each current work order or owner-authorised review correction. Where an elapsed time is unavailable until after the report, the owner can append it separately.

### Template for the next entry

```markdown
### YYYY-MM-DD HH:MM CET/CEST — WO-XXX / session title

- Authorisation / objective:
- Scope and relevant specification or ADR:
- Changes (key files):
- Verification (command, observed result, device/environment):
- Visual evidence (local relative paths):
- Blockers / deviations / limitations:
- Elapsed Codex work (if known):
- Owner feedback / decision (after review):
- Commit / push (only if confirmed):
- Status: STOP — awaiting review / accepted / blocked / completed
```

---

**Checkpoint:** Ready to continue documenting WO-001. Pending spacecraft-continuity refinement and owner visual acceptance. Later work orders, release, deployment and tutorial publication are not yet authorised.

### 2026-12-31 21:48 CET — WO-001 / owner-approved four-scene visual refinement

- **Authorisation / owner feedback:** The owner withheld visual acceptance of the prior result and approved `review/cinematic-reference.png` as the primary four-scene benchmark. Requested one persistent observation-window frame, opening depth, simulated navigation, an exactly centred long-ray warp, and a monumental approved arrival plate. WO-001 only; no commit or push.
- **Scope / decision:** Amended ADR-0003 for the approved spacecraft direction. Kept the approved plates, archive, world config, shared camera path and single Three.js renderer. The reference remains a review image, not an interface asset. No Explore button is rendered because its action belongs to WO-003.
- **Changes:** `index.html`, `src/styles.css`, `src/ui.js`, `src/main.js`, `src/navigation.js`, `src/scene/renderer.js`, `src/scene/warp.js`, `docs/adr/0003-cinematic-flight-direction.md`. Added one CSS observation frame across all stages; subtle opening plate and star drift; route-derived SVG orbital display; telemetry from sampled route progress, remaining scene-unit distance and warp envelope; viewport-centred canvas warp rays; arrival status and approved MSc AI capstone context. Navigation display fades through warp and approach. No new dependency or production asset.
- **Verification:** `npm.cmd test` passed 4/4; `npm.cmd run check:data` passed (8 destinations, 29 records, 9 plates); `npm.cmd run build` passed with an existing >500 kB chunk warning. The sandboxed build could not read Vite config (Access denied); the authorised out-of-sandbox rerun passed. Headless Chrome WebGL2/SwiftShader at 1440×900 desktop and 390×844 mobile showed no runtime exceptions. Captured each phase and a 178-frame desktop screencast; sampled the continuous sequence and compared opening, navigation, peak warp, approach and reveal with the approved reference. Observed desktop phase sequence from click to settled in approximately 7.9 seconds. Mobile reduced-motion arrival and Skip both settled directly to the approved plate.
- **Visual evidence (local, ignored):** `review/reference-pass/opening-desktop.png`, `acceleration-desktop.png`, `warp-desktop.png`, `deceleration-desktop.png`, `approach-desktop.png`, `reveal-desktop.png`, `opening-mobile.png`, `warp-mobile.png`, `reveal-mobile.png`, plus `review/reference-pass/sequence/` screencast frames.
- **Limitations / differences:** The original opening and arrival artwork remain much more photorealistic than the procedural Three.js planets. The nav planets and orbit markers are stylised, and the canvas warp rays have sharper edges than the reference's film-like optical glow. The phone layout stacks artwork and text rather than reproducing the wide reference composition. No approved licensed local Space Grotesk file exists in the project; display text uses the stated system fallbacks. Headless SwiftShader captures do not establish physical-device performance or owner visual acceptance.
- **Elapsed Codex work:** Not measured reliably for this turn.
- **Owner decision:** Visual acceptance pending; this entry records the owner's reference approval, not approval of the implementation.
- **Commit / push:** None.
- **Status:** STOP — awaiting owner visual acceptance.

### 2026-12-31 22:52 CET — WO-001 / final cinematic experience integration

- **Authorisation / owner feedback:** The owner rejected the previous visual executions and supplied verified production opening, cockpit and warp artwork as the definitive direction. WO-001 remains the sole active scope; visual acceptance is pending.
- **Decision and changes:** Updated ADR-0003 for the authored three-layer composition. Copied the three verified WebP files into `public/assets/cinematic/`, replacing only the opening plate. Kept all eight destination plates unchanged. `index.html`, `src/styles.css`, `src/main.js`, `src/navigation.js`, and `src/scene/` now keep the transparent cockpit stationary over the external scene, animate the supplied warp texture with two centred overlapping zoom phases, carry the opening panorama through acceleration, and blend into the approved AI plate without exposing the close-up proxy. Replaced the large orbital map with a compact route-driven flight computer. Updated `data/asset_manifest.json`, `scripts/check-data.mjs`, `tests/data.test.js`, `docs/05_ASSET_SPEC.md`, `docs/RIGHTS_POLICY.md`, and `README.md` for the two auxiliary visuals, hashes, rights, validation and fictional parsec scale. No dependency or new artwork was added.
- **Verification:** Production asset dimensions, hashes and transparent cockpit centre matched `review/final-visual-assets/asset-verification.json`. `npm.cmd test` passed 4/4; `npm.cmd run check:data` passed (8 destinations, 29 records, 9 plates, 2 shared visuals); `npm.cmd run build` passed with a >500 kB bundle warning. Headless Chrome/SwiftShader at 1440×900 desktop and 390×844 mobile showed no runtime exceptions. Browser checks observed a stationary 1672×941 cockpit, clear centre, no CSS frame or full-screen map, changing warp phase, no mobile overflow, and 29 non-increasing distance readings ending at 0.00 pc/100%. Begin, Skip and reduced-motion immediate arrival were checked; Begin remains a native focusable button. The full voyage was viewed through continuous captured frames and timed phase captures; the final run settled in approximately 7.7 seconds.
- **Visual evidence (local, ignored):** `review/final-integration/opening-desktop.png`, `acceleration-desktop.png`, `warp-desktop.png`, `deceleration-desktop.png`, `approach-desktop.png`, `reveal-desktop.png`, `opening-mobile.png`, `warp-mobile.png`, `reveal-mobile.png`. Compared desktop opening, peak warp and AI reveal with `review/final-visual-assets/review/opening-composite.png`, `warp-composite.png`, and `arrival-composite.png`. The authored cockpit, panorama, centred warp and destination plate are recognisable in all three scenes; the functional text and telemetry produce small compositional differences.
- **Limitations:** Portrait mobile stacks text below the naturally proportioned cockpit window, so it differs from the wide composites. No approved licensed local Space Grotesk asset is present; system fallback remains. Browser evidence comes from headless SwiftShader, not a physical phone or owner review. The >500 kB build warning remains. No Explore control is shown because WO-003 owns that action.
- **Elapsed Codex work:** Not measured reliably for this session.
- **Owner decision:** Final visual acceptance pending.
- **Commit / push:** None.
- **Status:** STOP — awaiting final owner visual acceptance.
- **Final motion inspection:** Replayed the final build in headless Chrome and captured 105 consecutive screencast frames in `review/final-integration/sequence/` from 0.2 to 7.68 seconds after Begin. Inspected departure, acceleration, peak warp, deceleration, approach and settled frames. The cockpit stayed fixed, authored warp stayed centred, and the destination plate appeared without proxy ghosting or a hard flash in the inspected frames.

### 2026-12-31 23:09 CET — WO-001 / final planetary approach correction

- **Authorisation / owner feedback:** The owner requested removal of clustered procedural planets between warp exit and AI arrival, reuse of the original blue crystalline preparation opening as `ai-approach.webp`, a 2–3 second growing-planet approach, and preservation of the accepted cockpit, panorama, warp and arrival visuals. Visual acceptance remains withheld.
- **Source and decision:** Restored `public/assets/cinematic/ai-approach.webp` byte-for-byte from the repository preparation baseline `HEAD:public/assets/cinematic/opening.webp`; its 73,956 bytes and SHA-256 `c0a4b8ee38ef47c36aa8e90f11b32d7e9843fca67294fdbe277bdaaf7d15716a` match the original manifest. It is a destination-specific auxiliary visual; the revised panorama and eight destination plates are unchanged. Added a reusable image/focal-point approach compositor to the existing flight tick. It zooms the distant AI planet from 1× to 2.15× over 2.65 seconds while the existing route and camera continue. The AI arrival plate crossfades over it, with the cockpit fixed. Procedural world proxies stay hidden during this transition. Voyage duration is approximately nine seconds to accommodate the approach.
- **Changes:** `src/scene/approach.js`, `src/main.js`, `src/scene/renderer.js`, `src/styles.css`, and `index.html` implement the transition. `data/asset_manifest.json`, `scripts/check-data.mjs`, `tests/data.test.js`, `README.md`, `docs/05_ASSET_SPEC.md`, `docs/RIGHTS_POLICY.md`, and ADR-0003 record and validate the reused asset and decision. No dependency or generated artwork was added.
- **Verification:** `npm.cmd test` passed 4/4; `npm.cmd run check:data` passed (8 destinations, 29 records, 9 primary plates, 3 auxiliary visuals); `npm.cmd run build` passed with the existing >500 kB bundle warning. Headless Chrome/SwiftShader at 1440×900 desktop and 390×844 mobile showed no runtime exceptions. Timed browser captures show the planet progressively enlarging, with no clustered 3D proxies in the inspected approach frames. Skip and reduced-motion Begin settled directly to the existing AI arrival plate. The compact flight computer identifies the AI destination and reaches 0.00 pc/100% at arrival.
- **Visual evidence (local, ignored):** `review/approach-correction/desktop-opening.png`, `desktop-warp.png`, `desktop-exit.png`, `desktop-approach-early.png`, `desktop-approach-mid.png`, `desktop-approach-late.png`, `desktop-arrival-blend.png`, `desktop-arrival.png`, and corresponding `mobile-*` captures. The opening panorama, centred warp and detailed AI arrival remain visually intact; the intermediate authored blue planet now supplies the approach.
- **Limitations:** The blue planet approach is an animated authored image, so its detail softens as it enlarges; the crossfade begins before a crude close-up. The source image contains two tiny distant celestial bodies as part of the approved artwork; no procedural cluster is rendered. Captures used headless SwiftShader rather than a physical device. The owner has not yet accepted the visual result.
- **Elapsed Codex work:** Not measured reliably for this correction.
- **Owner decision:** Pending final owner visual review.
- **Commit / push:** None.
- **Status:** STOP — awaiting owner review; WO-002 not started.
- **Continuous sequence evidence:** A final 116-frame desktop screencast of the corrected build is stored in `review/approach-correction/sequence/` (0.19–9.23 seconds after Begin). Inspected frames through warp exit, distant-planet emergence, progressive growth, arrival crossfade and settle. The cockpit stayed stationary and no procedural planet cluster appeared in those inspected frames.

### Owner acceptance — WO-001

Visual experience accepted as sufficient for the
intended DEV challenge and portfolio presentation.

Remaining minor artistic limitations are acknowledged.
No further visual refinement of WO-001 is required.

Shared rendering, cockpit, warp and planetary approach
systems are approved for reuse in subsequent work orders.

### 2027-01-01 — WO-002 implementation and owner review gate

- **Authorisation:** Owner accepted WO-001 and started WO-002 only, supplying seven matching approach images. No commit, push or WO-003 content was authorised.
- **Implementation:** Copied the seven supplied WebP files byte-for-byte into `public/assets/cinematic/`. A single route controller now covers opening, seven planets and the Oort region with Continue, Previous, direct jump, Skip, reduced-motion immediate settle and opening replay. The accepted cockpit, warp, flight computer, arrival plates and shared approach compositor remain in use. The compositor selects each approach by destination ID and supplied focal point; the twins and Oort receive a gentler push. The procedural scene contains seven planet proxies and five irregular Oort bodies. A brief clear passage frames the writing twins and Oort bodies before the authored approach; the Oort camera aims at its five-body region during that passage. No archive records or arrival artwork were changed.
- **Validation:** `npm.cmd test` passed 6/6, including sampled clearance of all ordered opening/direct routes; `npm.cmd run check:data` passed (8 destinations, 29 records, 9 primary plates, 10 auxiliary visuals); `npm.cmd run build` passed with the existing >500 kB chunk warning. The build required authorised execution outside the sandbox after Windows denied Vite config access there. Asset validation checked dimensions, bytes and SHA-256 for all shipped imagery.
- **Browser evidence:** Local ignored `review/wo-002-evidence/` contains all eight desktop destination stills, opening, Earth transit/approach, twin passage/approach, Oort five-body passage/approach, portrait Oort and reduced-motion/Skip arrivals. Headless Chrome/SwiftShader at 1440×900 desktop and 390×844 mobile reported no runtime exceptions. The final state was Oort with Continue disabled; reduced motion settled directly at AI and Skip settled the Earth flight. The desktop twin frame shows both partners; the Oort frame shows five irregular proxies before its five-body plate.
- **Limitations:** The transit bodies remain stylised distant proxies and the headless SwiftShader review is not a physical-device performance measurement. The full archive explanations, achievements, links, learning reflections and text-mode archive belong to WO-003. Owner visual acceptance of the complete voyage is pending.
- **Status:** STOP — awaiting owner review; no commit or push.

### 2027-01-01 — WO-002 final cinematic transition continuity correction

- **Owner feedback and authorisation:** Overall artwork, cockpit, warp and destination views are accepted in direction. Brief procedural planets, twin cluster and five polygonal Oort rocks between those states are rejected. The owner requested continuous authored backgrounds for every standard voyage and controls, without new artwork, dependencies or redesign.
- **Correction:** `src/scene/plates.js` now holds outgoing and incoming decoded plate images concurrently, with the arrival fading over the destination approach before the outgoing plate is retired. `src/main.js` keeps the actual current destination plate, or the opening panorama, beneath warp and approach; it no longer hides that background or uses a dark whole-scene edit at settle. The shared approach image is selected by requested destination ID and revealed only after decode. Skip, reduced motion and failed arrival loading retain an available authored image and navigation. `src/styles.css` keeps the cockpit and HTML separate while hiding the procedural canvas; `src/scene/renderer.js` keeps the route scene active but its proxies invisible. Twin and Oort routes no longer shorten the accepted warp envelope before the authored approach.
- **Verification:** `npm.cmd test` passed 6/6; `npm.cmd run check:data` passed (8 destinations, 29 records, 9 primary plates, 10 auxiliary visuals); `npm.cmd run build` passed outside the sandbox after Windows denied Vite config access inside it. The existing >500 kB chunk warning remains. A local headless Chrome/SwiftShader run at 1440×900 travelled normally through all eight destinations in sequence, then checked Previous, a direct jump, replay, mobile reduced motion and Skip. Across 56 observations, each frame retained an authored background, the procedural canvas stayed hidden, the desktop cockpit top position stayed fixed and Chrome reported no runtime exceptions. All eight final destination plates matched their IDs. The timed browser captures are representative boundary stills; screenshot overhead shifted some later captures beyond their nominal phase labels. After the final settle UI timing change, the browser check was rerun: Oort completed, reduced motion reached AI, Skip reached Earth and no runtime exceptions were reported.
- **Visual evidence (local, ignored):** `review/wo-002-continuity/` contains departure, warp, approach, reveal and arrival captures for each stop, plus previous/direct/replay/mobile checks and `browser-result.json`. Inspected the Oort departure, centred warp and five-body approach, the twin companion approach, the direct-jump blend and arrival plates. No proxy spheres or polygonal rocks appear in the inspected frames. `review/wo-002-evidence/` contains additional Earth, twin and Oort transition frames from the first check.
- **Limitations and owner action:** Browser evidence is from headless SwiftShader, not a physical device. Asset-failure fallback was reviewed in code but not force-failed in the browser. Final visual acceptance remains with the owner. No commit, push or WO-003 work was performed.
- **Status:** STOP — awaiting final owner acceptance of WO-002.

### 1 January 2027 — WO-002 final owner acceptance

Corrected the warp compositing regression directly
through source-code inspection and a targeted Git patch.

Added two regression tests covering warp layer opacity
and continuity during deceleration.

Owner confirmed that the final visual sequence is
satisfactory. WO-002 accepted.

### 1 January 2027 — WO-003 archive and accessible navigation implementation

- **Objective:** Make all eight arrivals substantive archive chapters while retaining the accepted cockpit, artwork, warp and approach continuity.
- **Implementation:** Added one data-driven record renderer for the 29 approved records. It shows record type, precision-preserving date, experience, outcome, learning, grouped items and only supplied HTTPS source links. The eleven writing records display “Medium article / essay”; both writing destinations explain that these are not formal research papers. The configured Mentoring & Assessment subtitle is displayed verbatim. Each arrival opens the first approved record, with selection remembered per destination. Record selection does not start a flight. A collapsible left archive panel preserves artwork; mobile uses a naturally scrolling page. Existing Previous, Continue, direct jump, Skip and Replay remain attached to the one voyage controller.
- **Accessibility:** Added a discoverable text archive and in-session motion control alongside the OS reduced-motion preference. Destination changes use one polite announcement rather than per-frame telemetry. Native controls, visible focus, semantic links and HTTPS `noopener noreferrer` source links remain keyboard accessible. Text mode preserves destination and selected record and has no ongoing render loop. WebGL absence, context loss and arrival-image failure expose the text archive.
- **Verification:** `npm.cmd test` passed 11/11, `npm.cmd run check:data` passed (8 destinations, 29 records, 9 plates, 10 auxiliary visuals), and `npm.cmd run build` passed outside the sandbox after Windows denied Vite config access inside it. The existing >500 kB chunk warning remains. Headless Chrome checked every record and source-link rendering, all eight stops, grouped items, essay labels, Mentoring subtitle, record selection, Previous/Continue/direct navigation, Skip, Replay, mode selection retention and archive collapse. Keyboard Enter and Tab activated the motion and text controls, and the destination announcement matched the selected world. A normal AI-to-Earth flight retained a decoded authored background at four sampled moments with the procedural canvas hidden and no runtime exceptions. Injected WebGL absence, context loss and blocked AI artwork each left the archive available. Desktop 1440×900 and 1366×768, mobile 390px and 320px had no horizontal overflow in the inspected states; the 320px archive used document scrolling rather than a trapped inner region.
- **Visual evidence (local, ignored):** `review/wo-003/ai-1440.png`, `earth-multiple-1440.png`, `oort-1440.png`, `oort-mobile-390.png`, `archive-mobile-320.png`, `text-1366.png`, and `browser-result.json`. The AI, Oort, text and mobile captures were inspected.
- **Limitations and owner action:** Browser checks used headless Chrome, not a physical phone or independent screen-reader session. The source URLs were rendered from the owner-approved dataset but not individually opened in this WO. Owner visual and accessibility acceptance remains pending. No commit, push, deployment or WO-004 work was performed.
- **Status:** STOP — awaiting owner review of WO-003.

### 1 January 2027 — WO-003 final UX integration

- **Owner revision:** The owner validated all 29 revised archive records, their source links and four additional MSc contribution links, the type-specific presentation notes, the local Space Grotesk font and the revised star map reference. The authoritative `data/archive.json` was preserved without further edits.
- **UX decisions:** The cinematic archive now uses a compact record selector only for multi-record destinations, keeps Previous and Next outside the reading area, and retains collapse/reopen in cinematic view. Warp drive and Instant travel use the existing motion preference, including the OS default and manual override. Direct map and text navigation settle immediately; Previous and Next use the accepted cinematic route only in Warp drive mode. The opening, cockpit, warp renderer, approach sequence, transition timing and corrected warp visibility remain unchanged.
- **Star map:** Added an HTML/CSS map of all eight destinations using the supplied opening panorama and individually calibrated crops from the existing approach plates. Its responsive layout, restrained routes, current marker, Oort treatment and Return to voyage follow the approved reference. Replay opening is on the map.
- **Archive:** The shared renderer now presents essays, tutorials, professional work and experiments per the owner-approved notes, preserving grouped items, source links, dates and paragraph breaks. Approved destination introductions appear once per destination, with the Mentoring & Assessment subtitle not repeated. Text archive is a separate editorial presentation with no cockpit, artwork, telemetry or flight terminology.
- **Typography and rights:** Local Space Grotesk Regular is loaded by `@font-face`; its SIL Open Font License stays beside the font and is recorded in `docs/RIGHTS_POLICY.md`. No remote font request or dependency was added.
- **Accessibility and verification:** Native map buttons and controls remain keyboard operable with visible focus. Reduced motion disables decorative movement; Skip remains available during active flight. `npm test` passed 11/11; `npm run check:data` passed for eight destinations, 29 records, nine plates and ten auxiliary visuals; `npm run build` passed outside the sandbox after Windows denied the Vite config read inside it. Headless Chrome checked map navigation, all records and safe rendered links, record retention, Instant travel, Warp drive, Skip, Replay, text mode and responsive 1440×900, 1366×768, 390px and 320px layouts. Injected context loss, absent WebGL and missing AI arrival artwork each retained the text archive. Evidence is under ignored `review/wo-003-final/`.
- **Limitations:** The existing build chunk warning remains. Browser evidence is from headless Chrome/SwiftShader; physical-device performance, independent screen-reader review and owner visual acceptance remain pending. No commit, push or deployment was performed.
- **Status:** STOP — awaiting owner visual acceptance of WO-003.

### 1 January 2027 — WO-003 final owner-requested finishing pass

- **Scope:** Four focused changes after the final UX review, using the supplied source snapshot rather than another Codex execution. No new dependency, destination, archive record or visual asset.
- **Reading view:** Replaced the faint, tiled background with continuous midnight-blue and violet velvet lighting, animated slowly across the full viewport without repeating. Reduced-motion mode retains a static gradient. Renamed the presentation to “Reading view” and the cinematic panel to “2026 milestones”; removed the redundant collapse control and labelled multi-record selection “Select milestone”.
- **Departure:** Animate only the outgoing, already-visible planetary plate from its settled framing to a slightly smaller scale. A blurred edge fill uses that same plate behind the image. Clear the departure state only after the new arrival plate is committed; the accepted warp, approach, renderer, navigation path, timing and destination artwork remain unchanged.
- **Closure:** The last destination now offers “Complete voyage”, opening a static final scene with “Until the next orbit.”, project credit, DEV challenge link, portfolio and repository links, and options to begin again or revisit the star map. Reading mode uses a static gradient instead of artwork. No additional flight or ninth destination is introduced.
- **Verification:** In an isolated copy of the supplied source, Node 24.24.0 tests passed 13/13, including new checks for the ending controls and outgoing-only departure state; `npm run check:data` passed (eight destinations, 29 records, nine plates, ten auxiliary visuals) with the matching approved artwork restored for verification. The modified entry point passed Node syntax checking. Production build was not rerun here: dependencies were absent from the source ZIP and Vite was unavailable in the offline package cache. Browser and actual visual verification remain pending on the owner's working copy.
- **Status:** STOP — awaiting owner application, local build and visual acceptance; no commit, push or deployment performed. WO-004 has not started.

### 1 January 2027 — WO-003 landing and reading refinements

- **Owner feedback:** Make the primary opening control more prominent, stop Reading view from automatically advancing to the first record, strengthen velvet movement and give the final milestone a thematic title rather than an astronomical place name.
- **Implementation:** Enlarged Begin voyage and added a brief, restrained nudge and halo pulse (disabled while interacting or with reduced motion). Switching presentation on the opening screen now retains the original landing and requires the visitor to choose Begin voyage or a map destination. Reading view has a larger, more visibly moving diagonal satin sheen across a fixed, non-repeating background, with a static reduced-motion alternative.
- **Naming:** “Hackathons & Explorations” replaces “The Oort Cloud” as the user-facing milestone title. World labels are shared by the map, arrival and flight computer; the Oort region ID, geometry, five records and visuals are unchanged. Standard Next navigation is consistent across the intermediate stops.
- **Verification:** 13/13 Node tests passed, including extended opening-mode, title and closing-screen assertions. Data and matching asset validation passed (eight destinations, 29 records, nine plates, ten auxiliary visuals). Modified JavaScript entry points passed syntax checks. No browser playback or production build was performed in this isolated source environment because browser and required installed dependencies are unavailable; owner to check on the local Vite application.
- **Status:** Awaiting owner application and visual acceptance; no commit, push or deployment. WO-004 not started.

### 1 January 2027 — Owner-authorised soundtrack addition

- **Creative decision:** After accepting the landing refinements, the owner requested optional continuous music and selected Kevin MacLeod's “Newer Wave” from his Incompetech catalogue (ISRC USUAN2000024; CC BY 4.0). This is an explicit addition to the earlier no-audio scope; no other feature or archive changes were made. The official licensed MP3 is to be supplied by the owner at `public/assets/audio/newer-wave.mp3`.
- **Implementation:** A single looping HTML audio player, independent of Three.js, starts at a visitor's Begin voyage or direct destination selection, without page-load autoplay. Music on/off controls are synchronised across opening, flight, arrival, reading, map and closing screens; the preference is saved locally when available. Audio continues without restarting between destinations. Muting pauses playback, the closing scene fades it out over 1.5 seconds, and replay resets it until a new explicit voyage action. Missing or blocked audio cannot prevent navigation.
- **Rights:** Credit on the closing screen links to the official track and CC BY 4.0. `public/assets/audio/CREDITS.md` records provenance and the asset's separate license. No third-party audio file was retrieved, altered or included in the patch. Owner must supply the official MP3 and include the licensed asset in release validation.
- **Verification:** 16/16 Node tests passed, including three soundtrack-controller tests with mocked media covering interaction, continuity, mute persistence, failure recovery, closing fade and replay. Existing data/visual validation passed (eight destinations, 29 records, nine plates, ten auxiliary visuals). Modified JS files passed syntax checks. The actual soundtrack and browser playback, responsive controls and production build must be checked on the owner's working copy; the MP3 and browser/build dependencies were not present in the isolated source snapshot.
- **Status:** Awaiting owner application, authorized local audio file placement and visual/audio acceptance. No commit, push or deployment; WO-004 not started.

### 1 January 2027 — WO-003 final owner acceptance

The owner validated the cinematic and reading views, star map,
navigation, landing refinements, closing sequence and soundtrack.

WO-003 accepted. Ready for WO-004.

### 1 January 2027 — WO-004 release validation and Pages preparation

- Added `check:release` to freeze the owner-approved archive, world config and asset manifest bytes; it checks eight destinations, 29 records, all 19 WebP assets and their recorded integrity, local font/audio hashes, rights notices and the Pages base path. Browser decoding confirmed all 19 images at recorded dimensions.
- Updated the exact Vite pin from 7.3.1 to 7.3.8 after `npm ci` reported a critical development-server advisory. A fresh `npm ci`, 16 Node tests, `check:data`, `check:release` and production build passed. npm still reports one low-severity transitive development advisory. The existing 500 kB JavaScript chunk warning remains.
- Finalised the public README and separated code, documentation, personal archive, original visuals, font and soundtrack terms in `LICENSE.md`. Prepared a manual-only, least-privilege GitHub Pages workflow that validates and deploys `dist`. No remote action was taken.
- Production preview returned the configured `/2026-a-year-in-orbit/` route and local audio. Headless Chrome checked opening, direct map, Previous/Next, Skip, reading view, 390 px layout, closing, replay, local font, visual decoding and music continuity/pause/resume. Early cold-load capture showed the initial starfield before the opening artwork decoded; the later opening capture displayed the approved panorama. No runtime exceptions were observed. Owner's accepted WO-003 visual and soundtrack review remains separate evidence.
- Physical-device FPS, 200% zoom, independent screen reader, every external source opening, and the public Pages URL remain untested or pending owner publication. The ignored `review/wo-004/` report and captures hold the detailed local matrix. No commit, push or deployment was performed.
- **Status:** STOP — awaiting owner review of WO-004.
