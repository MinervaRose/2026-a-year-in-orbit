# ADR-0003 — Cinematic flight direction

Status: Owner-authorised WO-001 visual amendment, 31 December 2026. Visual acceptance remains pending.

## Context

The WO-001 real-time voyage did not meet the owner's cinematic quality gate. The approved opening and arrival plates remain the visual benchmark. The earlier art and experience specifications prohibited warp effects and called for restrained transit, which conflicts with the owner's amended direction.

## Decision

Use the existing shared Three.js scene and camera path with one reusable procedural warp compositor. Standard flight aims for approximately 7.5 seconds: departure (0–1 s), starfield acceleration (1–2.5 s), full-screen warp (2.5–4.5 s), deceleration and destination emergence (4.5–6 s), then planetary approach and a dark edit into the approved plate (6–7.5 s). The compositor uses perspective-projected particles at multiple depths and velocities, luminous tapered tails and heads, and additive silver, blue and violet light. It reduces particle count on mobile and ceases drawing after settle. Planet proxies fade during peak warp and return for approach. The destination grows visibly before the plate reveal; the authored image remains unchanged.

The opening title is composed as “2026” over “A YEAR IN ORBIT” with the existing journey subtitle. The Begin control is a capsule with a restrained indigo-violet treatment. Use a licensed local Space Grotesk asset only if one is available; otherwise use the system fallback.

## Scope and precedence

This decision supersedes the earlier prohibition of warp effects and restrained transit treatment where they conflict. It does not change the canonical Product Bible, approved artwork, archive records, destinations, shared hybrid architecture, or four-work-order methodology. It adds no dependency, generated image, video, audio, external runtime resource, or new work-order feature. Twin and Oort routes must preserve their required visible celestial bodies when their flights are implemented in their authorised work orders.

## Gate

WO-001 requires owner review of the full opening-to-AI animation and captures of departure, acceleration, genuine peak warp, deceleration, approach and plate reveal. Skip, reduced motion and responsive layouts remain required. No visual acceptance is implied by implementation or automated tests.

## Owner-approved spacecraft visual direction — 31 December 2026

The owner approved `review/cinematic-reference.png` as the primary four-scene visual acceptance benchmark for this WO-001 refinement. The image is a direction reference, never an interface asset. Its four compositions establish a continuous slim, bevelled indigo observation-window frame around the opening, navigation, centred warp, and arrival shots. Violet edge illumination remains discreet so the artwork and flight dominate.

The opening retains the approved plate, two-line title and journey subtitle, with a floating image treatment and elegant capsule Begin control. During flight, a simulated orbital navigation display plots the existing shared camera route using approved world positions. Telemetry reports route progress, warp intensity and remaining distance in simulated scene units from that same route; it makes no astronomical distance claim. The navigation display recedes during peak warp. The procedural warp compositor uses the exact viewport centre as its fixed vanishing point, with long layered silver-white, blue and violet rays. Arrival restores the approved AI plate, presents destination status, title and approved MSc AI capstone context, and keeps the observation-window frame. WO-003 owns the Explore action; WO-001 does not display an inactive control.

This owner approval supersedes ADR-0003's earlier restrained transit presentation wherever they differ. It does not authorise a separate navigation engine, replacement artwork, archive changes, extra dependency, or a new work order. Visual acceptance remains withheld until owner review of desktop and mobile evidence and the full animation.

## Final cinematic asset integration — owner direction, 31 December 2026

The owner rejected the previous visual executions and supplied three verified production assets in `review/final-visual-assets/production/`. The actual pixel composites at `review/final-visual-assets/review/` are the definitive visual direction for opening, peak warp and AI arrival. Their source bytes, dimensions, provenance and hashes are recorded in `review/final-visual-assets/asset-verification.json`. The reviewed source package remains local; only its three approved WebP production files are copied into `public/assets/cinematic/`.

Replace the opening plate with the supplied multi-galaxy panorama while retaining its asset ID and path. Preserve the eight approved destination plates unchanged. Record the supplied transparent cockpit and authored warp tunnel as two shared auxiliary visuals outside the nine-plate count. The cockpit is a persistent, stationary foreground over the external universe, below functional HTML; the earlier CSS spacecraft border is removed. The warp tunnel is the primary peak-transit visual. Two centre-anchored zoom phases with overlapping opacity animate its texture while the shared Three.js camera and safe route continue underneath. The prior solid procedural streak compositor and full-screen orbital schematic are retired.

Use a compact flight computer driven by the existing route and phase controller. A fixed fictional scale of **0.1 parsec per scene unit of sampled camera-path travel** drives remaining distance; it decreases to zero on arrival and is documented in the README. Warp intensity comes from the existing envelope; route progress comes from the existing voyage tick. Show destination-programmed, flight-engaged, warp-transit, orbital-approach and destination-reached states without presenting the fictional distance as measured astronomy. During the final approach, blend the approved destination plate above the 3D scene beneath the same cockpit, fading the proxy before it can ghost through the plate. Skip and reduced motion settle directly to the plate.

Keep the opening panorama visible beneath the transparent shared renderer through departure and acceleration so the external universe does not jump to a different visual language at Begin. Bring the authored warp layer over it as speed rises. The flight proxy fades before the destination plate emerges, while the cockpit and flight computer stay in place.

This owner direction supersedes the earlier procedural-only warp, CSS frame, large navigation map and scene-unit telemetry descriptions in this ADR and in earlier visual guidance. The canonical Product Bible, destination imagery, archive data, shared renderer, remaining work orders and rights policy remain unchanged. Production artwork approval does not constitute visual acceptance of the running experience; the owner reviews browser evidence before WO-001 closes.

## Planetary approach correction — owner direction, 31 December 2026

The owner requested a targeted correction between warp exit and AI arrival. Restore the original blue crystalline preparation opening plate byte-for-byte from the repository baseline as `ai-approach.webp`, a destination-specific auxiliary visual. Keep the new multi-galaxy `opening.webp` and all eight destination plates unchanged. Record the reused file's original provenance, checksum and rights in the manifest. The nine primary-plate count remains unchanged.

The shared camera and route continue through a roughly nine-second voyage. As the authored warp fades, a reusable approach compositor shows the distant approved AI planet beneath the stationary cockpit. It eases the image from 1× to 2.15× around the planet's focal point over 2.65 seconds, then crossfades to the detailed approved AI orbital plate. No procedural planet proxy is visible during this interval. The flight computer changes to Orbital approach as the distant plate emerges. The compositor accepts an approved image and focal point for later destination routes; this WO implements only the AI journey. Skip and reduced motion continue to settle directly to the arrival plate. Owner visual acceptance remains pending.

## WO-002 continuation — owner direction, 31 December 2026

After accepting WO-001, the owner supplied seven matching approach images and authorised the complete eight-stop voyage. The existing compositor now selects the target approach by destination ID, retaining the shared cockpit, warp, flight computer and roughly 2.65-second approach. The twin pair and Oort use a smaller push to preserve their companion bodies. Previous, Continue, direct jump, Skip and replay use the shared route controller. These owner-supplied visuals supersede older guidance that allowed only the AI approach; the nine primary plates and archive copy remain unchanged. The running WO-002 voyage remains subject to owner review.

## WO-002 transition continuity correction — owner direction, 1 January 2027

The owner accepted the cinematic artwork, cockpit, warp and destination views but rejected brief exposure of procedural planets and Oort proxy rocks between them. The visible voyage now keeps the actual current destination plate (or opening panorama) beneath departure and the authored warp. The decoded destination-specific approach fades over that background and grows toward the decoded arrival plate. A second plate image fades the arrival over the approach; the outgoing image is retired only after the arrival is fully visible. The cockpit and functional HTML remain separate foreground layers. The Three.js camera and route continue to update internally, while its canvas and proxy meshes remain invisible in the cinematic presentation. Twin and Oort flights use the same warp envelope as other routes, with their supplied companion-body and five-body approach artwork. Skip, reduced motion and failed image loading retain an available authored background and navigation. This refines compositing only; the approved artwork, warp texture, route geometry and archive remain unchanged. Final owner acceptance is pending.
