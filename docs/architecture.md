# Architecture

CommerceCopyFlow uses a small, file-based architecture. The AI agent supplies the reasoning and file operations; the repository supplies business context, standards, templates, and workflow state.

![Architecture](../assets/architecture.svg)

## Layers

### 1. Agent instruction layer

AGENTS.md defines the task lifecycle, source-of-truth hierarchy, workspace boundaries, approval rules, and quality expectations. Client-specific entry files may point to this canonical instruction set.

### 2. Knowledge layer

- Product profiles hold verified facts and approved claims.
- Shared methodologies describe how to structure different copy formats.
- Quality rules define factual, editorial, legal, and platform checks.
- References provide examples without overriding approved product facts.

### 3. Workflow layer

Creation, revision, quality review, and approval are documented separately. This keeps the core operating rules readable and allows individual procedures to evolve without duplicating the whole system.

### 4. Workspace layer

Each contributor has a current task file, personal methods, drafts, deliverables, and archive. Shared knowledge remains separate from personal work.

### 5. Utility layer

Optional scripts export Markdown to Word, generate an SVG workflow diagram, and check the required public project structure on Windows.

## Source-of-truth flow

Product facts are authoritative only when they appear in an approved product profile or an explicitly approved source. A copy example is a style reference, not evidence that a product has the same features.

## Why files instead of a database?

The project is designed to be inspected, versioned, copied, and adapted with ordinary tools. Markdown is easy for people and agents to read, Git tracks changes, and there is no server to deploy.

## Permission model

The contributor workspace convention and agent rules provide logical boundaries. They do not prevent an agent or user from opening another folder. Use filesystem ACLs or separate repositories for enforced isolation.
