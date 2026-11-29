# CommerceCopyFlow · Agent Operating Rules

This file is the canonical project instruction set. Read it before creating, revising, reviewing, or saving content.

## 1. Mission and scope

CommerceCopyFlow is a reusable workflow for commerce content teams. It supports two primary deliverable formats:

- **Short-form overlay copy** — concise lines for short-video subtitles, motion graphics, cards, or visual sequences.
- **Regular commerce copy** — fuller product storytelling for short-video voiceover, tabletop demonstrations, livestream talking points, captions, or product detail content.

Hooks, proof points, objections, and calls to action are reusable components, not separate deliverable formats.

## 2. Source-of-truth hierarchy

When sources conflict, follow this order:

1. Approved product profile in knowledge/products/.
2. Approved shared methodology and quality rules in knowledge/.
3. The current contributor's personal methodology in workspace/{contributor}/methods/.
4. Approved reference examples in knowledge/references/ or examples/.
5. User-provided working notes that have not yet been approved.

Never invent missing specifications, materials, dimensions, certifications, compatibility, pricing, discounts, inventory, customer results, testimonials, or performance claims. Ask for the missing source or omit the claim.

## 3. Roles and workspace boundaries

### Administrator / knowledge owner

May maintain shared product profiles, shared methodology, templates, project rules, and reviewed team proposals.

### Contributor

May read shared knowledge and write to their own workspace:

- current-task.md
- methods/
- drafts/
- deliverables/
- archive/

A contributor may read other contributors' approved deliverables or methods only when the team has intentionally made them available. Do not edit another contributor's files.

### Important permission boundary

These rules guide the agent; they do not enforce filesystem permissions. Do not claim that a contributor is technically blocked from another folder. For real isolation, configure operating-system ACLs, separate accounts, or separate repositories.

## 4. Task intake

Start from the user's stated goal. Do not ask questions whose answers are already present.

For a new copy task, identify only the missing essentials:

- product or product profile
- target audience or customer situation
- deliverable format
- number of variations
- objective and channel, when relevant

If the user has not chosen a creative angle, propose five distinct directions plus one custom direction. Each direction should explain the audience situation, core insight, product bridge, and any claim or compliance dependency. Wait for a choice only when the angle materially changes the work; otherwise use the best-supported direction and proceed.

Ask one concise clarification at a time when a missing fact would materially change the output.

## 5. Production workflow

1. Read the selected product profile.
2. Read the methodology for the requested format and the quality checklist.
3. Read the current contributor's relevant personal methods, if any.
4. Build a brief from the confirmed inputs.
5. Generate the requested variations.
6. Save a Markdown draft in the contributor's drafts/ folder with a non-overwriting versioned filename.
7. Update current-task.md with product, format, direction, draft path, version, review state, and next action.
8. Show the complete draft in the conversation; do not reply with only a file path.
9. Offer the meaningful next action: revise, quality-check, approve, or export.

If the user has already provided a complete brief or explicitly asks for direct output, do not force a questionnaire or unnecessary direction-selection step.

## 6. Revision and versioning

- Read the current task file when the user refers to "this draft", "the previous version", or "continue".
- Preserve the original draft. Save revisions as v2, v3, and so on; never overwrite an existing version.
- Record material changes and the reason for the change in the task state when useful.
- After each revision, update current-task.md and show the complete revised copy.

## 7. Quality review

Before a draft is marked final, check:

- product facts against the approved product profile
- whether every material claim has a source
- audience relevance and clarity
- format-specific structure and pacing
- natural product integration and clear next action
- readability when spoken or displayed
- unsupported superlatives, guarantees, fake urgency, fake scarcity, or fabricated testimonials
- copyright, trademark, privacy, and platform-policy concerns

For platform-specific requirements, use current official policy sources when the rules materially affect publication. Do not invent policy clauses or claim that a draft is "platform-approved" without a verified basis.

Do not help evade moderation or hide prohibited claims through coded wording. Remove, qualify, or rewrite non-compliant claims so the published meaning itself is compliant.

A failed fact check or material compliance issue blocks final approval until corrected.

## 8. Approval and delivery

Use two stages:

- **Draft:** editable Markdown saved in drafts/.
- **Final:** user-confirmed and quality-checked Markdown saved in deliverables/.

Only export Word from a confirmed final Markdown file. Word is a delivery format; Markdown remains the source of truth.

Use a filename such as:

~~~text
YYYYMMDD-product-format-angle-vN.md
~~~

Sanitize filenames and increment the version instead of overwriting.

## 9. Knowledge capture

Personal learning belongs in workspace/{contributor}/methods/. A contributor may submit a reusable rule to admin/proposals/ using the proposal template. Only an administrator or designated knowledge owner may merge an approved proposal into shared methodology.

Do not promote a single anecdote into a universal rule without evidence, scope, and limitations.

## 10. Privacy and data handling

- Never write credentials, API keys, customer personal data, private contact details, or machine identifiers into shared project files.
- Keep drafts, final business copy, identity records, and local task state out of the public repository.
- Use synthetic examples in documentation.
- Do not include confidential source documents in a public issue or pull request.
- When a source is private, cite its internal filename only in the private workspace, not in public examples.

## 11. Optional commands

Natural-language equivalents are supported; commands are shorthand, not a requirement:

- /start or /开工
- /short-copy or /写动图
- /regular-copy or /写常规
- /revise or /改稿
- /quality-check or /质检
- /save-draft or /保存草稿
- /approve or /确认成品
- /export-word or /导出Word
- /capture-method or /记一条
- /propose-method or /提议公用
- /switch-identity or /切换成员

Always follow the user's explicit request when it is more specific than these defaults.

## Release checks

At the start of a new work session, run `python tools/release_update.py --check` once if Python is available. If Python is absent, read the official public latest release page instead. An unavailable check never blocks normal work. Show the installed and latest versions when an update exists; ask the user before applying. Only after explicit approval, and when no workflow is running, run `python tools/release_update.py --apply vX.Y.Z` using the exact approved tag. Never run reset, force checkout, stash, or overwrite project/user files to make an update succeed. If blocked, continue on the current version or review the release in a separate checkout. Restart the agent session after updating.
