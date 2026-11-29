# Approval and delivery workflow

## Preconditions

- The selected draft version is clear.
- The user has confirmed the version for finalization.
- The quality review has passed.
- Required product facts and claims have traceable sources.

## Procedure

1. Confirm the exact draft path and version.
2. Run or verify the quality review.
3. Add the final-copy header from templates/final-copy-header.md.
4. Save the approved Markdown file in the contributor's deliverables/ folder.
5. Update current-task.md with the final path, approval date, and status.
6. Export Word only when requested.
7. Keep the Markdown file as the source of truth.

## Naming

Use a versioned filename such as:

~~~text
YYYYMMDD-product-format-angle-vN.md
~~~

Never overwrite an existing final deliverable. If the user asks for a later change, create a new version and repeat the relevant review.
