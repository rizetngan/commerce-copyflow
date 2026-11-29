# Getting started

## Requirements

- An AI agent that can read and edit files in a project folder.
- Python 3.10+ only if you want to use the optional utilities.
- Windows PowerShell 5.1+ only for the optional identity and health-check scripts.

The core workflow does not require a model API key, hosted backend, database, or web service.

## 1. Create your working copy

Clone the repository or select **Use this template** on GitHub. Open the resulting folder in your AI agent.

## 2. Load project instructions

AGENTS.md is the canonical instruction file. If your client does not load it automatically, add it to the client's project instructions or use the provided CLAUDE.md / GEMINI.md entry file where supported.

Do not assume that every client handles instruction files identically. Confirm the client's project-rule mechanism before relying on automatic loading.

## 3. Add your first product profile

1. Copy templates/product-profile.md into knowledge/products/.
2. Name the file using a short, stable product identifier.
3. Fill in only confirmed information.
4. Add source references for specifications, materials, performance, compatibility, certifications, prices, and other material claims.
5. Record any claims that must not be used.

If product information is incomplete, leave the field blank or mark it as pending verification. Do not ask the agent to fill gaps from imagination.

## 4. Create a contributor workspace

Copy workspace/_template/ to workspace/your-name/.

Keep personal task state and working files local. The repository's .gitignore excludes common contributor drafts and task state; verify the ignore rules before committing.

## 5. Start a copy task

Give the agent a direct instruction, for example:

~~~text
Start a new CommerceCopyFlow task.
Product: Demo Modular Desk Organizer
Format: regular commerce copy
Quantity: 3
Audience: people working at a small home desk
Objective: explain the use case and invite the viewer to view the product details
~~~

The agent should read the product profile, methodology, and quality checklist, then prepare creative directions or proceed with a clearly specified angle.

## 6. Review and approve

Ask the agent to revise or run the quality checklist. Once facts and claims are checked, confirm the final version. The approved Markdown file is the source of truth; export Word only when needed.

## 7. Optional utilities

Install the optional dependencies:

~~~powershell
python -m pip install -r requirements.txt
~~~

Export Word:

~~~powershell
python tools/export_word.py workspace/your-name/deliverables/example.md
~~~

Generate the workflow diagram:

~~~powershell
python tools/generate_diagram.py
~~~

On Windows, run the structure check:

~~~powershell
powershell -ExecutionPolicy Bypass -File tools/health_check.ps1
~~~

## First-use checklist

- [ ] AGENTS.md is loaded by the agent.
- [ ] At least one approved product profile exists.
- [ ] A contributor workspace has been created.
- [ ] Private workspace paths are ignored by Git.
- [ ] A draft is saved before a final deliverable is approved.
