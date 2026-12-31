# 06 — Quality, validation and testing
Version 0.2 · Approved quality specification, 31 December 2026 · Archive and artwork approved · Runtime/release tests pending

## Acceptance order

1. **Cinematic:** owner approves the opening and hero plate, compositing, framing and real-time flight quality.
2. **Functional:** route/record navigation is correct and resilient.
3. **Integrity:** only approved public-safe 2026 content, data and asset licences.
4. **Accessible and performant:** useful interaction on the agreed devices and graceful fallback.
5. **Delivery:** reproducible build, verified Pages URL, valid submission links.

A working text list alone is not the desired final hybrid cinematic product; it is required fallback. Conversely, beautiful visuals do not excuse inaccessible or incorrect records.

## Test matrix

| ID | Check | Requirement / evidence |
|---|---|---|
| V01 | Hero opening, AI orbital close-up | Owner visual review: opening plate and AI arrival plate clearly visible at native-quality framing; compelling real-time transit and controlled dark edit; believable relief/illumination; no cartoon proxy replacing plate, distracting pixelation or obscured subject. |
| V02 | Approach/departure motion | Smooth acceleration/deceleration, no collision, inversion, hard unexplained jump, scale/lighting mismatch at plate edit, flicker or loading freeze; check AI→Earth and at least one later pair at full viewport. |
| V03 | All destination plates | Seven visually distinct photographic-style planets; correct matching artwork, no missing/duplicate plate or important crop. Inspect all eight destination screenshots; binary pair visible in both reverse plates and in its dedicated passage. |
| V04 | Oort scene | Five principal bodies at once in plate and five corresponding distinct scene proxies, no extra planet; five records accessible by list. |
| F01 | Journey | Opening → Begin → all 8 destination stops in order → return/replay; select each planned approved record once including grouped items. |
| F02 | Navigation | Previous, Continue, destination menu/direct jump, repeated transitions, skip at each phase, rapid click prevention; never double advance or leave a stale currentId. |
| F03 | Pure route tests | Sample all ordered planet/Oort route pairs outside world surfaces with clearance, plus opening and twin crossing; finite positions/quaternions, monotonic progression, valid start/end, exactly-once completion, no stuck state. |
| F04 | Failure modes | Missing plate, WebGL2 unavailable, renderer context loss, suspended/resumed tab, resize during flight: same archive remains reachable; no fatal JS error. Simulate explicitly, distinguish untested from passed. |
| D01 | Data validation | `npm run check:data`: valid schema, IDs, counts, dates, types, URL schemes, group membership and record lengths. |
| D02 | Release data & assets | `npm run check:release`: owner approval flags, zero draft/hold records in published data, approved worlds config; required ready images exist and dimensions/hash/size/rights verified; no unknown content or protected files. |
| D03 | Source links | Open each provided public link at review/deployment (or explicitly label and omit inaccessible link after owner confirmation). Do not attribute a course's date from an unrelated page. |
| A01 | Keyboard | Tab, Shift-Tab, Enter/Space activate all controls, visible focus, logical focus order and no trap; native link behaviour and useful labels. |
| A02 | Reduced motion & fallback | Respect OS preference and manual mode switch; destination plate settles instantly; no flight or ongoing drift. Plate-only navigation works without WebGL; full text mode independent of visuals; switching modes preserves current record. |
| A03 | Layout | Desktop ~1440×900, standard laptop ~1366×768, narrow phone ~390×844, smallest width 320px. No clipping, overlapping text, horizontal scroll or hover-only actions. At 200% zoom functions remain reachable. |
| A04 | Legibility | Ordinary text at least 4.5:1 contrast, large text 3:1, clear focus indicators; controls usable with touch. |
| P01 | Performance | Target median ≥45 FPS on agreed laptop and ≥30 on representative phone during real-time flight after required plate preloads, measured across at least two flights (~10s), not DevTools CPU emulation alone. Record browser/device/DPR/scene and real measurement. If not achieved, use permitted DPR/mesh reduction and retest, or obtain owner's acceptance with limitation. |
| P02 | Startup and transfer | No blocking record navigation. Target ≤3 MB compressed first load including opening/AI plates; ≤9 MB compressed total visuals; cold desktop first usable UI target ≤3s on a typical connection (record actual test conditions, not universal guarantee). |
| P03 | Resources | No unbounded RAF, listeners, material/image growth or repeated network downloads when revisiting. Pause inactive tabs, text mode and settled plates; no unnecessary GPU render loop. Test 3 back-and-forth transitions. |
| R01 | Build & deployment | Clean npm ci, npm test, check:data, check:release, npm run build; preview at expected base; production Pages link opens, static assets load with no 404 or uncaught errors, fallback still works. |
| R02 | Repo hygiene | Lockfile, correct ignore rules and licence/credit notices, no secret files, private metadata, build artifacts, caches or unexpected tracked output. Owner review of intended tracked files. |
| R03 | Submission | Correct DEV template/tag, public source repository, deployment or visual demonstration link, true description of technical approach and AI usage, accurate maturity/reflection. |

Use Node built-in unit tests for deterministic data, path and state logic. Test UI manually in browser; use already available browser test harness only if supported without unnecessary dependencies. A minimum test set covers the success path and failures; no broad framework or expensive exhaustive visual snapshots. Collect representative screenshots at actual viewport size; report pass/fail/not tested with reasons. Synthetic benchmarks and screenshots do not prove the real-device experience. If a browser or device unavailable, state that explicitly and have owner check that device before acceptance.

**Stop conditions:** any critical navigation/data/privacy error, unverified public source used as if verified, missing required assets, loss of core cinematic experience, or unauthorized scope/rights change blocks release acceptance. If time runs short, simplify optional effects first; do not skip required review. No claims of guarantees or passed tests without observations.

## Evidence locations

Local-only `review/` for screenshots, test notes and performance evidence. Never commit screenshots with private data. Final README can include owner-approved screenshots; retain a small final release report separately. Acceptance review is owner-led before the next work order. Do not let automated tests replace direct visual inspection.
