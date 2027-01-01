# 05 — Visual asset specification
Version 0.2 · Hybrid cinematic decision approved 31 December 2026 · Individual artwork approved · Runtime gate pending

## Strategy
Nine original authored photographic-style cinematic WebP plates, one for the existing opening state and eight for the existing archive destinations, generated and prepared before Codex. A shared, lightweight real-time transit renderer uses compact, distant coloured/procedural proxy spheres and Oort irregular bodies; no required albedo, bump, cloud or other external map. Earlier map-first test assets are excluded. The authored plates are the definitive visual quality benchmark, not placeholders or images mapped onto spheres. No pre-rendered video, audio, external fetching, commercial film/game assets or additional asset classes.

## Plate contract
| Resource | Required | Format / budget |
|---|---|---|
| Opening frame | Yes | Near 16:9 WebP, native 1672×941. |
| Seven planetary arrival frames | Yes | Near 16:9 WebP, native 1672×941; unique scene per world. |
| One Oort region frame | Yes | Near 16:9 WebP, native 1672×941; five principal bodies. |
| Starfield, sun, distant proxies and Oort geometry | In-engine | Lightweight shared geometry/material; no binary artwork required. |

The actual files are under public/assets/cinematic/ and enumerated by data/asset_manifest.json schemaVersion 2. Do not add a texture requirement or generate substitutes in Codex. Keep all original PNG source images private; only optimized WebP files ship. All files decoded, dimensions/hashes/byte sizes computed in preparation. Aim ≤1 MB per plate and ≤9 MB total visuals. Initial compressed transfer ≤3 MB including app, opening and first world. Never upscale merely to meet a size threshold. Use local image elements with src via Vite BASE_URL, opening image priority, next image preload/decode only as needed. Avoid fetching all plates during startup. Set a proper aspect ratio/size to avoid layout shift.

Display plate with object-fit cover on appropriate wide desktop, focal positioning from config, conservative scale ≤1.04; avoid cutting off the twins, Oort objects or principal planet. Mobile uses shorter landscape/letterboxed region rather than cropping important detail. Text over dark negative space on desktop left; normal-flow archive on mobile. No actual 3D parallax, dynamic shadows or planetary rotation is implied in a plate. Tag these as authored artwork in credits, not screenshots of a running application.

## Manifest
Per entry: assetId, worldId (null only for opening), kind=cinematic-plate, path, required, status (ready/planned), width, height, sizeBytes, sourceType, creator, sourceUrl when applicable, licence/rights statement, attribution, aiGenerated, sha256. Ready means the bytes exist and technical checks/provenance are recorded. The root releaseApproved flag is true following the owner's explicit approval of the actual visuals and publication rights. Release checks verify hashes/bytes and browser image decoding/dimensions; no bespoke image decoder. Rights policy reserves applicable rights in original artwork to extent held, identifies AI involvement, does not claim that output is public domain or copyright ownership. No unlicensed third-party imagery. Generate public credits in WO-004.

Current technical inventory: nine WebP plates, total 2,286,674 bytes; no optional maps. Owner artwork approval received; actual rendering/browser acceptance pending. First-load goal is a target until measured. 

## WO-001 owner-approved final visual integration, 31 December 2026

The owner's final WO-001 instruction and ADR-0003 supersede this specification's earlier exclusion of additional visual asset classes. The opening plate is now the supplied 1672×941 multi-galaxy panorama at its existing ID/path. The eight destination plates retain their approved bytes. Two additional 1672×941 WebP files are shared auxiliary visuals: `cockpit-overlay.webp` (transparent stationary foreground) and `warp-tunnel.webp` (animated authored transit texture). They are recorded separately from the nine primary plates in `data/asset_manifest.json`; checksums, byte counts, dimensions, AI provenance and approval metadata are validated for all eleven shipped WebP files. The cockpit's transparent centre was verified in the owner-supplied asset package.

The revised opening and two shared assets are original AI-generated visuals supplied for this project. They remain subject to `docs/RIGHTS_POLICY.md`: rights are reserved to the extent held by the owner, with no blanket copyright claim or third-party licence inferred. Browser composition and motion remain subject to owner visual acceptance.

## WO-001 planetary approach correction

The original blue crystalline opening artwork from the preparation baseline is reused byte-for-byte as `ai-approach.webp`. It is one destination-specific auxiliary approach visual, not a tenth primary opening/destination plate. The current panorama remains the opening and all eight destination artworks remain unchanged. The manifest validates its baseline hash, dimensions and provenance. The approved cockpit and warp remain the two shared auxiliary visuals.

## WO-002 approach artwork

Seven owner-supplied 1672×941 WebP approach images extend the accepted AI compositor to Earth & Space, Research & Discovery, both writing worlds, Engineering & Creation, Mentoring & Assessment and Oort. The nine primary plates, AI approach, cockpit, warp and opening retain their approved bytes. The manifest records all ten auxiliary visuals separately with dimensions, bytes, SHA-256, provenance, rights and focal positions. WO-002 uses the approved approach images as authored distant views; the twin and Oort compositions receive a gentler enlargement to retain the companion and five icy bodies. This owner-approved cinematic direction supersedes the earlier prohibition on these additional authored approach images.
