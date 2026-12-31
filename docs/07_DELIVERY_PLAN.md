# 07 — Delivery plan
Version 0.3 · Approved delivery plan, 31 December 2026 · Pre-Codex preparation complete

## Objective

A single submission-ready release in a half-day, with <4 hours of Codex work and a working target around 2 hours. Preparation is deliberate so Codex executes the approved design rather than spending credits on ideation, unrelated searches or iteration. Timing is aspirational, not guaranteed.

## Before opening Codex

- Bible v1.2 contains the owner-authorised factual corrections and destination naming/subtitle to the approved v1.0 baseline; owner validated architecture and scope, and explicitly approved hybrid refinement ADR-0002 on 31 December 2026.
- COMPLETED: owner approved the complete 29-record archive, exact wording/learning reflections, evidence and world identities/configuration. Archive releaseApproved=true, all records approved, no omissions; all seven previously flagged links opened successfully for the owner.
- Nine local cinematic plates prepared, technically verified, and enumerated in manifest v2 (opening + eight destinations); owner approved actual images and publication; releaseApproved=true. No binary maps required.
- Rights policy approved on 31 December 2026: MIT original code, CC BY 4.0 original documentation, reserved rights for personal archival copy and original visual assets; preserve third-party terms. See RIGHTS_POLICY.md. Each asset has its recorded provenance/rights in the supplied verified manifest.
- NEXT: extract the definitive ZIP contents directly into the local clone of the private repository; the ZIP contains AGENTS.md, .gitignore, docs/, data/ and public/assets/cinematic/ at its root. No private review/ materials or source PNGs. Confirm repo root and clean intended content; check Git author/committer identity through current repo configuration without exposing private email or rewriting history. Do not push secrets or review notes. Create the initial preparation-only commit after checking the extracted files and repository Git identity.
- Owner controls repository visibility and public deploy. Do not assume remote or Pages access already configured.

## Work orders and time boxes

| Order | Output | Codex target |
|---|---|---:|
| WO-001 | Scaffold, shared 3D transit renderer, plate compositor, definitive first-world arrival | 35 min |
| WO-002 | Whole hybrid voyage including twins, Oort and all nine authored plates | 35 min |
| WO-003 | Approved 29-or-fewer records, interface and fallback | 30 min |
| WO-004 | Targeted final checks, reproducible build, public-ready docs and deployment setup | 20 min |
| **Total** | Implementation target excluding owner review/preparation/deployment waiting | **120 min** |

These are allocation budgets, not automatic timeouts. Owner checks progress after each. If total Codex work approaches 4 hours or issue resolution would consume substantial credits, stop and decide the minimum corrective path. No speculative “enhancement” WOs. Do one sharply bounded visual adjustment after the hero review if needed. If visual quality cannot be achieved honestly, report the limitation and decide with the owner whether to simplify or pause submission.

## Controlled gates

1. Owner starts a single WO with its exact path; Codex reads AGENTS and that WO's read set. No blanket “build whole project” prompt.
2. Implement only current deliverables. Local tests and visual evidence required as stated; acknowledge blockers early.
3. Concise report: files, checks and outcomes (with actual evidence), unresolved issues, scope/decision deviations and suggested commit message. No unsolicited huge logs or summaries of unchanged docs.
4. Owner reviews and authorises commit; use one reviewable commit per completed WO (split only if owner requests). Do not commit or push unasked. Preserve prior validated work. Suggested commit labels are in WOs.
5. Owner explicitly starts next WO. No autonomous advance.

## Deployment and submission

After WO-004 local validation, owner approves public visibility, Pages settings and publication. Use official GitHub Actions static Vite build workflow; verify expected project base path, no secret/config needed. Owner performs or explicitly authorises remote action. Verify production application and public repository link. Add a single validated link/tab on existing minervarose.github.io only in an explicitly owner-authorised separate step; leave unrelated pages unchanged.

DEV submission: use Build Your 2026 Archive template and #newyearchallenge (template also includes #devchallenge); show project, demo/deployed link, public repository, hybrid technical approach (real-time 3D travel + authored AI-generated cinematic plates, not an entirely real-time 3D surface), data provenance, original visual design, AI-assisted engineering, truthful limitations. No sponsor category unless explicitly elected. Include suitable owner-approved public screenshot or a short optional demo video; deployment link meets the requirement independently. No registration fee. One individual entry; no purchase necessary; contest deadline 17 Jan 2027 23:59 PST / 18 Jan 2027 08:59 CET. Owner reviews post before publication; do not publish on their behalf automatically. See original official links in the Bible.

## Credit discipline

Keep prompts focused on the active WO. Avoid rerunning unchanged expensive operations. Use targeted inspection, short implementation reports and no bulk repo scans or dependency additions. Prefer one shared system, no repetitive bespoke implementations; do not trade away mandatory tests or factual quality to reduce tokens.
