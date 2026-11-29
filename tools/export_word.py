#!/usr/bin/env python
"""Export a Markdown copy draft to a basic Word document.

Supported Markdown: headings, bullet lists, numbered lists, blockquotes,
horizontal rules, and fenced code blocks. Markdown remains the source of truth.
"""
from __future__ import annotations
import argparse
import re
from pathlib import Path
from docx import Document
from docx.shared import Pt

def add_inline_text(paragraph, text: str) -> None:
    text = re.sub(r"\*\*(.*?)\*\*", r"\1", text)
    text = re.sub(r"(?<!\*)\*(.*?)\*(?!\*)", r"\1", text)
    text = re.sub(r"~~(.*?)~~", r"\1", text)
    paragraph.add_run(text)

def export_markdown(source: Path, output: Path) -> Path:
    lines = source.read_text(encoding="utf-8-sig").splitlines()
    document = Document()
    normal = document.styles["Normal"]
    normal.font.name = "Aptos"
    normal.font.size = Pt(10.5)
    in_code = False
    code_lines: list[str] = []
    fence = chr(96) * 3
    for raw in lines:
        line = raw.rstrip()
        stripped = line.strip()
        if stripped.startswith(("~~~", fence)):
            if in_code:
                paragraph = document.add_paragraph()
                run = paragraph.add_run("\n".join(code_lines))
                run.font.name = "Consolas"
                run.font.size = Pt(9)
                code_lines.clear()
                in_code = False
            else:
                in_code = True
            continue
        if in_code:
            code_lines.append(line)
            continue
        if not stripped:
            continue
        if stripped in {"---", "***", "___"}:
            document.add_paragraph("—" * 24)
            continue
        heading = re.match(r"^(#{1,6})\s+(.+)$", stripped)
        if heading:
            level = min(len(heading.group(1)), 4)
            paragraph = document.add_heading(level=level)
            add_inline_text(paragraph, heading.group(2))
            continue
        if stripped.startswith(">"):
            paragraph = document.add_paragraph(style="Quote")
            add_inline_text(paragraph, stripped.lstrip("> ").strip())
            continue
        bullet = re.match(r"^[-*+]\s+(.+)$", stripped)
        if bullet:
            paragraph = document.add_paragraph(style="List Bullet")
            add_inline_text(paragraph, bullet.group(1))
            continue
        numbered = re.match(r"^\d+[.)]\s+(.+)$", stripped)
        if numbered:
            paragraph = document.add_paragraph(style="List Number")
            add_inline_text(paragraph, numbered.group(1))
            continue
        paragraph = document.add_paragraph()
        add_inline_text(paragraph, stripped)
    if in_code and code_lines:
        paragraph = document.add_paragraph()
        run = paragraph.add_run("\n".join(code_lines))
        run.font.name = "Consolas"
        run.font.size = Pt(9)
    output.parent.mkdir(parents=True, exist_ok=True)
    document.save(output)
    return output

def main() -> None:
    parser = argparse.ArgumentParser(description="Export Markdown to Word DOCX.")
    parser.add_argument("source", type=Path, help="Source Markdown file")
    parser.add_argument("-o", "--output", type=Path, help="Output DOCX path")
    args = parser.parse_args()
    source = args.source.expanduser().resolve()
    if not source.is_file():
        raise FileNotFoundError(f"Markdown source not found: {source}")
    if source.suffix.lower() != ".md":
        raise ValueError("Source file must use the .md extension.")
    output = args.output.expanduser().resolve() if args.output else source.with_suffix(".docx")
    result = export_markdown(source, output)
    print(f"Exported: {result}")

if __name__ == "__main__":
    main()
