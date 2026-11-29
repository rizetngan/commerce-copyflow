#!/usr/bin/env python
"""Generate CommerceCopyFlow workflow and architecture SVG diagrams."""
from __future__ import annotations
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def box(x: int, y: int, width: int, height: int, title: str, subtitle: str, accent: str) -> str:
    return f"""
    <rect x="{x}" y="{y}" width="{width}" height="{height}" rx="12" fill="#182335" stroke="{accent}" stroke-width="1.5"/>
    <text x="{x + width / 2}" y="{y + 31}" text-anchor="middle" class="title">{escape(title)}</text>
    <text x="{x + width / 2}" y="{y + 54}" text-anchor="middle" class="sub">{escape(subtitle)}</text>
    """

def workflow_svg() -> str:
    nodes = [
        (35, "Brief", "Audience · objective", "#60a5fa"),
        (235, "Knowledge", "Verified product facts", "#2dd4bf"),
        (435, "Direction", "Five angles + custom", "#a78bfa"),
        (635, "Draft", "Versioned Markdown", "#f59e0b"),
        (835, "Review", "Facts · claims · format", "#fb7185"),
        (1035, "Delivery", "Approved copy · Word", "#34d399"),
    ]
    parts = []
    for x, title, subtitle, color in nodes:
        parts.append(box(x, 105, 160, 76, title, subtitle, color))
    for i in range(len(nodes) - 1):
        x1 = nodes[i][0] + 160
        x2 = nodes[i + 1][0] - 10
        parts.append(f'<path d="M{x1} 143 H{x2}" stroke="#718096" stroke-width="2" fill="none" marker-end="url(#arrow)"/>')
    parts.append('<path d="M915 194 V235 H715 V194" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="6 5" fill="none" marker-end="url(#arrowPurple)"/>')
    parts.append('<text x="815" y="257" text-anchor="middle" class="sub">Revision loop · preserve previous versions</text>')
    parts.append('<path d="M1115 194 V282 H315 V194" stroke="#2dd4bf" stroke-width="1.5" stroke-dasharray="6 5" fill="none" marker-end="url(#arrowTeal)"/>')
    parts.append('<text x="715" y="305" text-anchor="middle" class="sub">Capture personal learning · review before promoting shared standards</text>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1230 335" role="img" aria-labelledby="title desc">
    <title id="title">CommerceCopyFlow workflow</title><desc id="desc">A commerce copy workflow from brief and product knowledge through creative direction, draft, review, and delivery, with revision and knowledge loops.</desc>
    <defs>
      <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#718096" stroke-width="1.2"/></marker>
      <marker id="arrowPurple" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#a78bfa" stroke-width="1.2"/></marker>
      <marker id="arrowTeal" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#2dd4bf" stroke-width="1.2"/></marker>
      <style>
        .title {{ font: 600 16px 'Segoe UI', sans-serif; fill: #f8fafc; }}
        .sub {{ font: 12px 'Segoe UI', sans-serif; fill: #aab7c8; }}
      </style>
    </defs>
    <rect width="1230" height="335" rx="18" fill="#0f1724"/>
    {''.join(parts)}
    </svg>"""

def architecture_svg() -> str:
    layers = [
        ("Agent instruction", "AGENTS.md · task rules · approval gates", "#818cf8"),
        ("Shared knowledge", "Product profiles · methodology · quality rules", "#2dd4bf"),
        ("Production workflow", "Brief · creation · revision · review · delivery", "#f59e0b"),
        ("Contributor workspace", "Task state · personal methods · drafts · finals", "#fb7185"),
        ("Local utilities", "Word export · SVG diagrams · health check", "#60a5fa"),
    ]
    parts = []
    for i, (title, subtitle, color) in enumerate(layers):
        y = 55 + i * 112
        parts.append(box(160, y, 880, 78, title, subtitle, color))
        if i < len(layers) - 1:
            parts.append(f'<path d="M600 {y + 78} V{y + 105}" stroke="#64748b" stroke-width="2"/>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 620" role="img" aria-labelledby="title desc">
    <title id="title">CommerceCopyFlow architecture</title><desc id="desc">Five layers: agent instructions, shared knowledge, production workflow, contributor workspace, and local utilities.</desc>
    <style>.title {{ font: 600 18px 'Segoe UI', sans-serif; fill: #f8fafc; }} .sub {{ font: 13px 'Segoe UI', sans-serif; fill: #aab7c8; }}</style>
    <rect width="1200" height="620" rx="20" fill="#0f1724"/>
    <text x="600" y="32" text-anchor="middle" class="sub">A lightweight, file-based operating system for AI-assisted commerce content</text>
    {''.join(parts)}
    </svg>"""

def main() -> None:
    assets = ROOT / "assets"
    assets.mkdir(exist_ok=True)
    diagrams = [("workflow.svg", workflow_svg()), ("architecture.svg", architecture_svg())]
    for name, content in diagrams:
        normalized = "\n".join(line.rstrip() for line in content.splitlines()) + "\n"
        (assets / name).write_text(normalized, encoding="utf-8")
    print(f"Generated: {assets / 'workflow.svg'}")
    print(f"Generated: {assets / 'architecture.svg'}")

if __name__ == "__main__":
    main()
