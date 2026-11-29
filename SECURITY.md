# Security and privacy

CommerceCopyFlow is a local-first set of project instructions, templates, and optional utilities. It does not provide an authentication service or enforce filesystem permissions.

## Keep private data private

Do not commit:

- API keys, passwords, tokens, or private keys
- customer or employee personal information
- unpublished product plans, prices, campaigns, or supplier details
- personal contributor workspaces, drafts, or final business deliverables
- local machine identifiers or identity records
- confidential source documents

The repository includes ignore rules for common local workspace files, but contributors must review staged files before publishing.

## Workspace isolation

Agent instructions are behavioral guidance, not a security boundary. For enforced access control, use filesystem ACLs, separate user accounts, or separate repositories.

## Reporting a vulnerability

Do not publish secrets or sensitive data in a public issue. Contact the repository maintainers privately through the contact method listed on the GitHub repository.
