# Team management

## Shared and personal knowledge

Shared knowledge should contain stable, reusable standards:

- approved product profiles
- shared writing methodologies
- quality rules
- approved reference examples
- reusable templates

Personal workspaces should contain:

- current task state
- personal methods
- drafts
- approved deliverables
- archives

## Workspace lifecycle

1. Copy workspace/_template/ to workspace/<contributor>/.
2. Create a contributor-specific current-task.md from the template.
3. Keep drafts and deliverables in the contributor workspace.
4. Capture learning in methods/.
5. Submit proposals for shared methodology only when a rule is repeatable and supported by examples.
6. Have an administrator review and merge accepted proposals.

## Identity helper

On Windows, tools/identity.ps1 can bind a local machine to a contributor workspace. It stores only a machine identifier and contributor name under workspace/_local/identities/. This directory is ignored by Git.

The identity helper is a convenience for selecting a default workspace. It is not authentication and does not enforce filesystem access.

## Enforcing real access control

If contributors must not read or modify one another's files, use one of these approaches:

- separate operating-system accounts with filesystem ACLs
- separate private repositories
- a controlled shared drive with access permissions

Do not rely on an AI instruction file as a security boundary.

## Shared methodology review

A proposal should explain the context, the before/after change, why it works, the evidence, and its limitations. Administrators should reject rules that depend on unsupported product claims or are too specific to one isolated example.
