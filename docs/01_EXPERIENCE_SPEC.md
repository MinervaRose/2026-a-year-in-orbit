# 01 — Experience specification
Version 0.3 · Approved implementation specification, 31 December 2026 · Artwork, archive and destination naming approved · Runtime tests pending

## Experience contract
A first-person scripted space voyage through an original fictional planetary system. The screen is the viewport; no cockpit clutter, free flight or physics simulation. Visitors proceed at their own speed and may skip any flight. No forced timer, automatic advance, audio or blocking splash. Use real-time 3D for travel and supplied, art-directed cinematic frames for the close orbital experiences (ADR-0002).

## Journey
| Stop | Destination ID | Visitor experience |
|---|---|---|
| Opening | opening | Deep-space establishing shot: distant mineral AI world and star, with Begin voyage. |
| 1 | ai | Approach and reveal the spectacular cobalt/obsidian world; one capstone record. |
| 2 | earth-space | Sweeping oceans and immense weather systems; four training collections. |
| 3 | research | Jade mineral basins and dramatic geology; two research records. |
| 4 | writing-reason | Cool crystalline twin, warm companion visible beyond the horizon; five analytical Medium articles/essays. |
| 5 | writing-reflection | Distinct real-time twin crossing, then reverse orbital plate with cool companion visible; six records containing seven Medium articles/essays. |
| 6 | engineering | Volcanic calderas and fiery grazing light; three Codex missions. |
| 7 | education | Mentoring & Assessment: radiant glacial formations; three professional records. |
| 8 | oort | Five icy bodies through a deep-space journey and one cinematic region frame; five records. |

Seven planets, one outer region, eight archive stops. The opening is not a stop. The twin pair is not an extra destination. Astronomical distances are compressed and fictional.

## Choreography
One persistent real-time scene and deterministic state machine; every settled stop has an authored plate. Initial target timings (total typical transit 4–6 s; user can skip):
| Phase | Duration | Direction |
|---|---:|---|
| Opening / departure | 0.6–1.2 s | Establishing or previous orbital plate eases very slightly and fades through dark into a prepared distant 3D view. No abrupt unexplained flashes. |
| Transit | 2–3 s | First-person forward motion, stable world-coordinate stars and visible distant target; acceleration/deceleration, no speed lines or warp effects. |
| Approach / reveal | 1–1.8 s | Decelerate before proxy becomes a large generic sphere; fade through brief dark to the destination plate and gently settle framing. |
| Orbit | visitor-paced | Beautiful full-screen plate; stable readable text. Optional one restrained 2D framing move, not rotation or true parallax. No continuous animation after settle. |
| Twin passage | 3–5 s total | Fly past the cooler twin toward warmer one, both proxies visible if feasible with safe clearance. Controlled plate edit reveals the reverse view; both plates show the partner. |
| Oort arrival | 4–5 s total | Reduce key illumination modestly; five irregular bodies appear at different depths before the cinematic region plate. |

Use monotonic timing, interpolation and quaternion orientation, clamp frame delta after tab suspension. Never fly through any body. The intentional dark plate↔3D edit is approved (ADR-0002); it is not photorealistic uncut geometry. Preserve direction, palette, destination name and forward momentum across the cut. Display only destination name/progress and Skip flight until settled. The archival selection is committed exactly once. If a target image has not decoded, keep navigation usable and the dark/3D view until it is ready; never trap the visitor in an endless loading state. An asset failure is reported and the record stays accessible.

## Screen states and interaction
- **Opening:** supplied establishing image, title, short descriptor, one clear Begin voyage action and accessible mode control. Do not autoplay on load. Text mode can start immediately.
- **Travel:** archive collapses; destination name and Skip flight remain. No concurrent flights; controls stay focusable. Skip immediately settles, including while an image is loading.
- **Orbit:** supplied plate is the principal visual subject; show destination title, owner-approved subtitle if supplied, compact list and selected record, default first approved record. Grouped record sub-items labelled; evidence links open new tab. Record selection never triggers a flight.
- **Oort:** list maps to five object records; the plate has five principal bodies, not mandatory precision picking. No separate landings or additional objects/stops.
- **Previous/Continue:** available at settled stops. Destination menu direct jumps to any stop using the same controller. Backward/direct jumps need not traverse other stops.
- **Finale:** Explore again and return to beginning. No future 2027 planet or invented content.
Destination subtitle (when configured) is readable in settled and text archive views, under the destination title; not repeated per record or during flight. Record hierarchy: title, experience, outcome, what I learned, date if known, evidence link(s); for writing, the visible category “Medium article / essay” and the destination description explicitly distinguish essays from formal research papers. No fake HUD counters or repeated headings.

## Responsive and accessible modes
- Desktop: full-bleed plate with subject on the right, readable compact archive panel on **left** (owner-approved visual approach; practical layout selected to match actual artwork). Collapse with labelled control. A dark overlay only behind readable text; do not darken the entire image. Keep partner planets and principal subject visible when panel is open.
- Mobile: artwork / viewport and title at top, compact navigation then naturally scrolling archive panel, not a trapped bottom sheet. Preserve important subject via per-plate focal position; use a wider letterboxed image region rather than cropping a twin or Oort body. No precision taps.
- All actions are conventional HTML buttons/links with visible focus, meaningful labels, no focus trap, and keyboard operability. Announce destination changes with a polite live region, not frame updates.
- Respect prefers-reduced-motion initially. Persistent in-session motion toggle: immediate plate settle, no transit animation or framing move. Explicit Text archive switch exposes all content without GPU/plates. Modes remain reversible.
- WebGL2 unavailable, context loss or asset failure: retain navigation and record selection; where possible show the supplied plate without 3D motion (and concise status); text archive always functional. No blocking error screen. Preserve selected record on resize, mode change and recovery.
- No new navigation framework, game interface or required gestures.

## Approval gates
WO-001 demonstrates the actual opening plate, real 3D flight and AI arrival plate, at desktop and phone viewport; owner approves compositing, timing, image fidelity and readable framing before WO-002. A generic globe in lieu of the plate, pixelation, harsh visual cut or obscured principal image fails. One targeted correction is preferred. Full review in Quality & Testing.
