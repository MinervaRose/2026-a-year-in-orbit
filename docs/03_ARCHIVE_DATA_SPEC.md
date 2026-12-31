# 03 — Archive data specification
Version 0.3 · Owner-approved archive, 31 December 2026 · All 29 records and links approved

## Canonical editorial model

`data/archive.json` is the only archive-record dataset read by the application. `data/worlds.json` defines world labels, optional owner-approved destination subtitles, order and rendering settings. For Mentoring & Assessment (internal ID education), use the supplied subtitle as written; no extra subtitle is added to other destinations. No remote data collection, raw Git metadata, feeds, database, AI generation, or runtime credentials. Work orders must not rewrite factual content or generate missing evidence.

The planned maximum is 29 records: 24 on seven planets + 5 in Oort. Four Earth & Space collections hold eight individual achievements. The writing twins hold twelve 2026 Medium articles/essays in eleven records. They are independent articles, essays, interpretations or reflections; not formal research papers, peer-reviewed research or academic publications. Keep them separate from Research & Discovery. The capstone, defence and academic outcome form one record. Other groupings or new records require owner approval. If any record cannot be verified in time, hold or remove it rather than replace it with invented material. 2025 titles in the Bible remain excluded.

## JSON contract (schemaVersion 1)

Root fields: `schemaVersion` integer 1; `archiveYear` integer 2026; `releaseApproved` boolean; `records` array. The delivered dataset is approved: releaseApproved=true and all 29 included records individually approved. Any future change requires owner authorisation; a false flag or unapproved record blocks release. Nothing confidential belongs even in the preview data. Held records must be omitted from the release payload.

Each record:

| Field | Type / constraints | Display |
|---|---|---|
| id | unique stable kebab-case string | internal only |
| worldId | one world ID from worlds.json | groups in navigation |
| type | capstone, training, research, essay, tutorial, professional, experiment | essay must display “Medium article / essay”; other labels optional |
| title | string, 1–180 chars | record title |
| date | null or {value, precision, kind} | optional, precision-preserving |
| experience | string, 25–450 chars | what was explored |
| outcome | string, 15–350 chars | result / documented maturity |
| learned | string, 15–350 chars | proposed evidence-grounded learning reflection |
| items | array of {title, date, sources} | grouped records; empty for single artefacts |
| sources | array of {label, url} | only verified public HTTPS sources at release |
| reviewStatus | draft, hold, approved | internal guard, not a public badge |

Date format: precision year (`2026`), month (`2026-MM`), or day (`2026-MM-DD`); kind publication, completion, training, archive-release, activity or milestone. No coercion to full dates. Grouped records may omit a record-level date and give dated items. Use null when no documented date. Year-only is acceptable when the owner explicitly confirms a 2026 milestone. No project start dates inferred from Git activity.

Items are content entries, not additional spatial objects. Item-level evidence follows the same URL rules. All text is plain text inserted safely using textContent rather than innerHTML. Sources are external links opened using rel="noopener noreferrer"; no embeds, remote fetching or iframe. Do not render empty dates/links. The owner can approve a record without a public URL when the factual information is verified and privacy warrants omission.

The two writing destinations must visibly identify the records as “Medium articles and essays, not formal research papers.” Show the essay type label on all eleven writing records in both hybrid and text modes. Render the mentoring records as Data Science & Machine Learning (Data Scientist learners) and Data Analysis & Data Engineering (Data Analyst and Data Engineer learners); do not infer further roles.

## Editorial workflow

1. The supplied JSON is the final owner-approved archive. It includes Medium titles and dated links, selected training evidence from the Learning Atlas, and explicit owner-confirmed selection. Reflection sentences are interpretive; they are not claims of subjective experiences beyond the available evidence.
2. The sources have been reviewed against the owner's public materials and the owner confirmed all seven originally flagged links. Private review notes are retained outside the repository. No Codex fact-finding or content rewrite is requested. Never link to private accounts, IDs or unreviewed materials.
3. The owner validated the final text, eligibility, grouping and privacy on 31 December 2026. All 29 records have reviewStatus=approved and releaseApproved=true; no records withheld. Preserve these flags and data unless an explicit owner-authorised correction requires review again.
4. Codex validates and renders; it does not act as the author, fact-checker or publisher. A separate release check stops a production submission if draft/hold data remain or a supplied URL is invalid.

## Learning reflections

Use one concise first-person sentence only when the evidence supports the experience; use “This exploration reinforced…” when the claim is a conceptual insight rather than a human-reported personal feeling. No fabricated competencies, results, deployments, credentials, completion dates, emotions or trainee outcomes. Individual project/publication records should name actual scope/maturity.

## Validation

- Unique record IDs; only known world IDs.
- Date shapes valid for the specified precision, calendar-valid and in 2026.
- Type and reviewStatus enumerations.
- All required text strings non-empty and within size limits; item/source arrays valid; reject unsafe URL schemes.
- Maximum 29 records; expected planned counts 1,4,2,5,6,3,3,5 per destination respectively. Approved release can contain fewer only if the owner approved the omissions; no additions.
- Product copy uses group sub-items in display and all approved record IDs reachable via both hybrid visual and text fallback.
- `npm run check:data` reports structural issues without dumping private data. `npm run check:release` additionally checks release approval, only approved records and complete asset manifest; owner performs external link smoke check. No network-dependent test for unsupplied URLs.
