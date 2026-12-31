# ADR-0001 — Shared cinematic rendering and scripted camera
Status: Historically accepted on 31 December 2026; superseded in its texture-first orbital and framing decisions by owner-approved ADR-0002. Retained as decision history, not current implementation instruction.

## Context

The principal achievement must be a visually compelling, first-person cinematic archive while preserving a half-day schedule and efficient Codex credits. Seven worlds share the same interaction and rendering requirements, including a binary pair and an outer region. Unrestricted travel is outside the product baseline.

## Decision

Use one Vite/vanilla ES-module/Three.js WebGL2 application, persistent scene and camera, shared planet factory, local crafted albedo maps, procedural starfield and lightweight atmosphere, a data-driven compressed layout and deterministic scripted camera trajectories. Use standard DOM navigation, reduce-motion settle and a functional text archive for fallback. No additional runtime dependency unless explicitly justified and approved. Pin compatible stable versions in WO-001 instead of mandating unknown future package releases.

Treat the hero world as the definitive engine acceptance gate, not a separate throwaway prototype. Only after owner visual review, reuse it for all worlds. The binary pair and Oort composition differ by config and lightweight shared geometry rather than their own engines.

## Alternatives considered

- Full physics/game engine/free flight: increased scope and testing, violates baseline.
- Pure 2D static backgrounds and cut sequences: easy but undermines continuous spatial travel and immersion; fallback only.
- React or comprehensive game frameworks: needless extra dependencies for this focused single-view experience.
- WebGPU and advanced multipass post-processing: potentially rich visuals but unnecessary compatibility/implementation complexity for this schedule.
- Pre-rendered full videos: high-visual-quality potential but large assets, weak interactive framing, extra production and difficulty skipping/revisiting. Optional external submission demo only.

## Consequences

Compressed distances and lighting are artistic approximations; no astronomical precision is claimed. Realism depends strongly on quality and compatibility of pre-authored textures and composition. WebGL2 availability must be checked, with functional fallback. Keep shader/material design lean and test visual output, not merely compilation. If high quality cannot be achieved within the agreed constraints, escalate to owner rather than substituting a generic catalogue or exceeding budget.
