# CommerceCopyFlow

**AI-powered commerce copywriting workflow for teams.**

CommerceCopyFlow turns scattered prompts and one-off AI conversations into a reusable content production system. It connects product knowledge, creative direction, writing standards, quality checks, approval, and team learning in a file-based workspace that can be used with an AI agent capable of reading and editing project files.

[简体中文](README.zh-CN.md) · [![License: MPL-2.0](https://img.shields.io/badge/Code-MPL--2.0-blue.svg)](LICENSE) [![Content: CC BY 4.0](https://img.shields.io/badge/Docs-CC%20BY%204.0-blue.svg)](CONTENT-LICENSE) · [Getting started](docs/getting-started.md) · [Architecture](docs/architecture.md) · [Workflow](docs/workflow.md)

![CommerceCopyFlow cover](assets/cover.svg)


## Interactive demo

The Chinese batch workspace walks through a sample brief, creative directions, template drafts, editing, a local rule check, human approval, Markdown delivery, and optional reuse of a saved writing structure. The earlier manuscript desk remains available in English. Neither demo calls a live model.

[**Live Demo**](https://rizetngan.github.io/commerce-copyflow/) · [Demo source](demo/index.html) · [English Copy Desk](demo/en.html) · [Pages deployment status](https://github.com/rizetngan/commerce-copyflow/actions/workflows/demo-pages.yml)

To try locally, download the repository and open `demo/index.html` in a modern browser. The demo is published through GitHub Pages using GitHub Actions.


## Why CommerceCopyFlow?

Most AI copywriting workflows start from an empty chat. Product facts are pasted repeatedly, writing standards drift between contributors, and useful editing experience disappears when a conversation ends.

CommerceCopyFlow provides a shared operating model:

- **Product knowledge as the source of truth** — maintain structured product facts, audiences, benefits, evidence, constraints, and approved claims.
- **Repeatable creative workflows** — move from brief and direction selection to drafts, revisions, checks, approval, and delivery.
- **Reusable writing methodology** — keep short-form overlay copy and regular video or product copy as distinct formats.
- **Persistent task state** — resume the current draft and next action across agent sessions.
- **Team knowledge evolution** — keep individual methods separate and promote proven practices into shared standards through review.
- **Local-first assets** — keep product data and content files in a workspace you control.

## The production loop

![CommerceCopyFlow workflow](assets/workflow.svg)

1. Select a product and define the audience, format, quantity, and objective.
2. Read the approved product profile and relevant writing methodology.
3. Explore creative directions and choose one.
4. Generate and save a versioned Markdown draft.
5. Review product accuracy, claims, structure, readability, and platform requirements.
6. Approve the final version and optionally export it to Word.
7. Capture reusable learning in a personal method file; promote it to shared standards only after review.

## Core capabilities

| Capability | What it does |
|---|---|
| Product knowledge | A structured, source-backed profile for each product |
| Creative briefing | A consistent brief for audience, pain point, angle, format, and CTA |
| Copy production | Short-form overlay copy and regular commerce copy |
| Revision workflow | Versioned drafts and explicit change requests |
| Quality assurance | Fact, claim, structure, readability, IP, and compliance checks |
| Task continuity | A current-task file that records the active draft and next step |
| Team workspaces | Separate personal drafts, deliverables, methods, and archives |
| Knowledge governance | Review personal proposals before adding shared methodology |
| Utilities | Markdown-to-Word export, workflow diagram generation, and workspace health check |

## Quick start

### 1. Get the project

Clone the repository or use **Use this template** on GitHub.

```bash
git clone https://github.com/rizetngan/commerce-copyflow.git
cd commerce-copyflow
```

### 2. Open the folder in your AI agent

Use an agent that can read and edit local project files. The canonical project instructions are in **AGENTS.md**.

If your agent does not automatically load AGENTS.md, add it to that agent's project instructions. See [Getting started](docs/getting-started.md) for setup guidance.

### 3. Add a product profile

Copy **templates/product-profile.md** into **knowledge/products/** and replace the example fields with verified product information. Record the source for every material claim. Do not ask the agent to invent missing product facts.

### 4. Create a contributor workspace

Copy **workspace/_template/** to **workspace/your-name/**, then update the contributor's current-task file when work begins. Keep personal drafts and business data out of the public repository.

### 5. Start a task

Tell your agent to start a CommerceCopyFlow task, or use the commands documented in [commands.md](docs/commands.md). The agent should collect only missing essentials, load the relevant product profile and methodology, recommend creative directions, and save a versioned draft.

## Agent-assisted setup

After cloning the repository, open its folder in an AI agent that can read and edit local files. Give it this task:

```text
Set up CommerceCopyFlow in this project folder.

1. Read AGENTS.md, docs/getting-started.md, docs/workflow.md and docs/commands.md before changing files.
2. Check the existing workspace and Git status. Preserve existing work; do not overwrite product profiles, drafts or contributor data.
3. If this is a new workspace, copy workspace/_template/ to workspace/<contributor-name>/ and explain which folders hold drafts, deliverables, methods and archives.
4. Help me create a product profile from information and source documents I provide. Keep unverified fields blank or mark them pending; never invent product facts, specifications, claims or certifications.
5. Check that private product data, customer information, credentials and personal workspace files are excluded from Git before any commit.
6. Ask only for the missing task essentials, then start with /start. Save a versioned Markdown draft and wait for my approval before marking a deliverable final.
7. Do not install optional utilities unless I ask to export Word or run a local health check.
```

The core workflow needs only an AI agent with local file access. Python utilities are optional; see [Getting started](docs/getting-started.md).

## Repository map

- **AGENTS.md** — canonical operating rules for the project.
- **knowledge/** — shared product profiles, writing methods, and quality rules.
- **workflows/** — creation, revision, review, and approval procedures.
- **templates/** — reusable product, brief, draft, task, and method templates.
- **workspace/_template/** — starter structure for each contributor.
- **admin/** — shared knowledge governance and proposal review.
- **tools/** — optional local utilities.
- **examples/** — clearly fictional demonstration data.
- **docs/** — setup, architecture, workflow, commands, and team guidance.

## Optional tools

Python 3.10 or later is recommended for the utilities.

~~~powershell
python -m pip install -r requirements.txt
~~~

Export a Markdown deliverable to Word:

~~~powershell
python tools/export_word.py path/to/final-copy.md
~~~

Generate the workflow diagram:

~~~powershell
python tools/generate_diagram.py
~~~

Run the workspace health check on Windows:

~~~powershell
powershell -ExecutionPolicy Bypass -File tools/health_check.ps1
~~~

These utilities are optional. The core workflow is based on project instructions and Markdown files.

## Design principles

1. **Facts before persuasion.** Product claims must be traceable to approved source information.
2. **Workflow before prompt collections.** A prompt is useful only when it fits a repeatable process.
3. **Draft before final.** Drafts are versioned; final deliverables require an explicit approval step.
4. **Personal learning before shared rules.** A single contributor's preference does not automatically become a team standard.
5. **Compliance, not circumvention.** Check the current rules of the target platform and remove or rewrite non-compliant claims. Do not attempt to bypass moderation.
6. **Lightweight by default.** Reuse the capabilities of the AI agent; no hosted service, database, or model API is required.

## Privacy and safe publishing

This repository contains templates and synthetic examples only. Before publishing or sharing a customized copy, remove private product data, customer information, unpublished campaigns, personal workspaces, machine identifiers, credentials, and generated deliverables.

The workspace rules guide agent behavior; they are **not operating-system access controls**. Use filesystem permissions or separate repositories when contributors must be technically prevented from reading or changing one another's files.

## Licensing

First-party utility source code, workflow definitions, knowledge files, templates, examples and workspace templates are licensed under [MPL-2.0](LICENSE), so distributed modifications to those core files remain under MPL. Original documentation text and explanatory diagrams in `docs/` and the README are licensed under [CC BY 4.0](CONTENT-LICENSE). The cover artwork, brand identifiers and third-party materials are excluded. Optional dependency licenses are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The previous MIT grant is not retroactively revoked for copies obtained before this change.

## Workflow updates

The agent checks for new stable releases once at session start. Manual check: `python tools/release_update.py --check`. After explicit approval, use `python tools/release_update.py --apply vX.Y.Z` with the exact displayed tag. Official Git clones use fast-forward only; edited tracked files, forks, template copies, protected paths and divergent histories are not overwritten. If blocked, review the release separately. No project data, credentials or output is sent to GitHub. Python is optional for CommerceCopyFlow; when absent, check the release page directly.
