from __future__ import annotations

import json
from pathlib import Path

import matplotlib.patches as patches
import matplotlib.pyplot as plt
import networkx as nx
import pandas as pd
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import cm, inch
from reportlab.platypus import (
    Image,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
RESULTS_DIR = ROOT / "results"
OUT_PDF = ROOT / "StudyBuddy_OTML_Mini_Project_Report.pdf"

TEAM = [
    ("K Rakshita Raju", "1BM23AD031"),
    ("Jyeshta Shetty", "1BM24AD0023"),
    ("Maseera Arafat", "1BM24AD026"),
]

GITHUB_URL = "https://github.com/Jyeshtashetty/study-buddy-memory"


def generate_architecture_diagram(out_path: Path) -> None:
    fig, ax = plt.subplots(figsize=(10, 4.8), dpi=200)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 5)
    ax.axis("off")

    def box(x, y, w, h, title, sub, fc="#E8F0FE", ec="#1A73E8"):
        rect = patches.FancyBboxPatch(
            (x, y), w, h, boxstyle="round,pad=0.12,rounding_size=0.15",
            facecolor=fc, edgecolor=ec, linewidth=1.6
        )
        ax.add_patch(rect)
        ax.text(x + w / 2, y + h * 0.64, title, ha="center", va="center", fontsize=10, fontweight="bold", color="#1F2937")
        ax.text(x + w / 2, y + h * 0.28, sub, ha="center", va="center", fontsize=7.8, color="#4B5563")

    def arrow(x1, y1, x2, y2, label=""):
        ax.annotate("", xy=(x2, y2), xytext=(x1, y1),
                    arrowprops=dict(arrowstyle="->", color="#4B5563", lw=1.5))
        if label:
            ax.text((x1 + x2) / 2, (y1 + y2) / 2 + 0.14, label, ha="center", va="bottom", fontsize=7.5, color="#374151", style="italic")

    # Top pipeline: Ingestion & Conflict Resolution
    box(0.3, 3.2, 2.0, 1.1, "30 Chat Sessions", "10-week learner history\n(incl. small-talk noise)", "#F3F4F6", "#6B7280")
    box(2.9, 3.2, 2.2, 1.1, "Fact Extractor", "Gemini 3.1 Flash-Lite\nFilters noise, tags topic", "#E8F0FE", "#1A73E8")
    box(5.7, 3.2, 2.2, 1.1, "Conflict Resolver", "ADD / UPDATE / IGNORE\nSupersedes stale facts", "#FEF3C7", "#D97706")
    box(8.3, 3.2, 1.4, 1.1, "Qdrant Store", "bge-small-en\n384-d + user_id", "#DCFCE7", "#16A34A")

    arrow(2.35, 3.75, 2.85, 3.75, "transcript")
    arrow(5.15, 3.75, 5.65, 3.75, "candidates")
    arrow(7.95, 3.75, 8.25, 3.75, "upsert")

    # Bottom pipeline: Query, Graph Readiness & Response
    box(0.3, 0.7, 2.0, 1.1, "Learner Query", "Recall, update check,\nabstention, or drill", "#F3F4F6", "#6B7280")
    box(2.9, 0.7, 2.2, 1.1, "Active Retrieval", "Top-k active facts +\npreferences/goals", "#DCFCE7", "#16A34A")
    box(5.7, 0.7, 2.2, 1.1, "Topic Graph", "NetworkX DAG\nPrerequisite readiness", "#FCE7F3", "#DB2777")
    box(8.3, 0.7, 1.4, 1.1, "Study Buddy", "Gemini / Lyzr\nTailored reply", "#E8F0FE", "#1A73E8")

    arrow(2.35, 1.25, 2.85, 1.25, "query")
    arrow(5.15, 1.25, 5.65, 1.25, "skills")
    arrow(7.95, 1.25, 8.25, 1.25, "context")
    arrow(9.0, 3.15, 4.0, 1.85, "active only (status='active')")

    plt.tight_layout()
    fig.savefig(out_path, dpi=200, bbox_inches="tight")
    plt.close(fig)


def generate_topic_graph_diagram(out_path: Path) -> None:
    from src.topic_graph import build_cs_topic_graph

    g = build_cs_topic_graph()
    mastered = {"arrays_hashmaps", "binary_search", "recursion", "stacks_queues", "linked_lists", "graph_bfs_dfs", "heaps", "1d_dp", "big_o", "post_order_traversal", "trees"}
    struggles = {"rotated_binary_search", "backtracking", "dijkstra", "2d_dp", "lru_cache", "sql_window_functions"}

    fig, ax = plt.subplots(figsize=(10, 5.2), dpi=200)
    pos = nx.spring_layout(g, seed=42, k=1.4)
    node_colors = [
        "#22C55E" if n in mastered else ("#F97316" if n in struggles else "#94A3B8")
        for n in g.nodes()
    ]
    nx.draw_networkx_edges(g, pos, ax=ax, edge_color="#64748B", arrows=True, arrowsize=14, width=1.3)
    nx.draw_networkx_nodes(g, pos, ax=ax, node_color=node_colors, node_size=1350, edgecolors="#1E293B", linewidths=1.2)
    nx.draw_networkx_labels(g, pos, ax=ax, font_size=7.2, font_weight="bold", font_color="#0F172A")

    legend_handles = [
        patches.Patch(color="#22C55E", label="Mastered (after updates)"),
        patches.Patch(color="#F97316", label="Active Struggle"),
        patches.Patch(color="#94A3B8", label="Foundation / Neutral"),
    ]
    ax.legend(handles=legend_handles, loc="upper left", frameon=True, fontsize=8.5)
    ax.set_title("CS Topic Prerequisite Graph (Green = Mastered, Orange = Active Struggle)", fontsize=11, fontweight="bold")
    ax.axis("off")
    plt.tight_layout()
    fig.savefig(out_path, dpi=200, bbox_inches="tight")
    plt.close(fig)


def generate_benchmark_chart(out_path: Path) -> None:
    df = pd.DataFrame(json.loads((RESULTS_DIR / "eval_report.json").read_text(encoding="utf-8")))
    summary = (
        df.groupby("system_name")
        .agg(
            pass_rate=("passed", lambda s: round(s.mean() * 100, 1)),
            avg_tokens=("total_tokens", lambda s: round(s.mean(), 1)),
        )
        .reset_index()
    )
    order = [
        "Custom Structured Memory + Graph",
        "Full-History Baseline",
        "Naive Vector (All Messages)",
        "Lyzr Agent Studio",
    ]
    summary["system_name"] = pd.Categorical(summary["system_name"], categories=order, ordered=True)
    summary = summary.sort_values("system_name")

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.5, 4.0), dpi=200)
    short_names = ["Custom\n+ Graph", "Full-History\nBaseline", "Naive\nVector", "Lyzr Agent\nStudio"]
    bar_colors = ["#1A73E8", "#6B7280", "#F59E0B", "#8B5CF6"]

    bars1 = ax1.bar(short_names, summary["pass_rate"], color=bar_colors, width=0.55)
    ax1.set_ylim(0, 105)
    ax1.set_ylabel("Pass Rate (%)")
    ax1.set_title("16-Question Accuracy (%)", fontweight="bold")
    ax1.grid(axis="y", linestyle="--", alpha=0.4)
    for b in bars1:
        ax1.text(b.get_x() + b.get_width() / 2, b.get_height() + 2, f"{b.get_height():.1f}%", ha="center", fontsize=8.5, fontweight="bold")

    bars2 = ax2.bar(short_names, summary["avg_tokens"], color=bar_colors, width=0.55)
    ax2.set_ylim(0, 2900)
    ax2.set_ylabel("Avg Total Tokens / Turn")
    ax2.set_title("Token Cost per Turn (Lower is Better)", fontweight="bold")
    ax2.grid(axis="y", linestyle="--", alpha=0.4)
    for b in bars2:
        ax2.text(b.get_x() + b.get_width() / 2, b.get_height() + 50, f"{b.get_height():.0f}", ha="center", fontsize=8.5, fontweight="bold")

    plt.tight_layout()
    fig.savefig(out_path, dpi=200, bbox_inches="tight")
    plt.close(fig)


def build_pdf() -> Path:
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    fig_arch = RESULTS_DIR / "fig_architecture.png"
    fig_graph = RESULTS_DIR / "fig_topic_graph.png"
    fig_bench = RESULTS_DIR / "fig_benchmark.png"

    generate_architecture_diagram(fig_arch)
    generate_topic_graph_diagram(fig_graph)
    generate_benchmark_chart(fig_bench)

    styles = getSampleStyleSheet()
    title_center = ParagraphStyle("TitleCenter", parent=styles["Normal"], fontName="Times-Bold", fontSize=14, leading=18, alignment=TA_CENTER)
    sub_center = ParagraphStyle("SubCenter", parent=styles["Normal"], fontName="Times-Roman", fontSize=11, leading=15, alignment=TA_CENTER)
    bold_center = ParagraphStyle("BoldCenter", parent=styles["Normal"], fontName="Times-Bold", fontSize=11.5, leading=15, alignment=TA_CENTER)
    italic_center = ParagraphStyle("ItalicCenter", parent=styles["Normal"], fontName="Times-Italic", fontSize=10.5, leading=14, alignment=TA_CENTER)
    chapter_style = ParagraphStyle("Chapter", parent=styles["Normal"], fontName="Times-Bold", fontSize=15, leading=20, alignment=TA_CENTER, spaceAfter=12)
    h1_style = ParagraphStyle("H1", parent=styles["Normal"], fontName="Times-Bold", fontSize=12.5, leading=16, spaceBefore=10, spaceAfter=6)
    h2_style = ParagraphStyle("H2", parent=styles["Normal"], fontName="Times-Bold", fontSize=11, leading=15, spaceBefore=8, spaceAfter=4)
    body = ParagraphStyle("Body", parent=styles["Normal"], fontName="Times-Roman", fontSize=11, leading=16, alignment=TA_JUSTIFY, spaceAfter=7)
    bullet = ParagraphStyle("Bullet", parent=body, leftIndent=18, firstLineIndent=-10, spaceAfter=4)
    caption = ParagraphStyle("Caption", parent=styles["Normal"], fontName="Times-Bold", fontSize=9.5, leading=12, alignment=TA_CENTER, spaceBefore=4, spaceAfter=10)
    code_style = ParagraphStyle("Code", parent=styles["Normal"], fontName="Courier", fontSize=8.5, leading=11, backColor=colors.HexColor("#F3F4F6"), leftIndent=12, rightIndent=12, spaceBefore=4, spaceAfter=8)

    def make_table(data, col_widths=None):
        t = Table(data, colWidths=col_widths, repeatRows=1)
        t.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#DCE6F1")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.black),
            ("FONTNAME", (0, 0), (-1, 0), "Times-Bold"),
            ("FONTNAME", (0, 1), (-1, -1), "Times-Roman"),
            ("FONTSIZE", (0, 0), (-1, -1), 9.5),
            ("LEADING", (0, 0), (-1, -1), 13),
            ("GRID", (0, 0), (-1, -1), 0.6, colors.HexColor("#64748B")),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 6),
            ("RIGHTPADDING", (0, 0), (-1, -1), 6),
            ("TOPPADDING", (0, 0), (-1, -1), 4),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ]))
        return t

    def draw_page_chrome(canvas, doc):
        canvas.saveState()
        w, h = A4
        page_num = canvas.getPageNumber()
        if page_num == 1:
            # Cover page border
            canvas.setStrokeColor(colors.black)
            canvas.setLineWidth(1.5)
            canvas.rect(1.3 * cm, 1.3 * cm, w - 2.6 * cm, h - 2.6 * cm)
        elif page_num == 2:
            # Certificate border
            canvas.setStrokeColor(colors.black)
            canvas.setLineWidth(1.5)
            canvas.rect(1.3 * cm, 1.3 * cm, w - 2.6 * cm, h - 2.6 * cm)
        elif 3 <= page_num <= 8:
            roman = ["i", "ii", "iii", "iv", "v", "vi"][page_num - 3]
            canvas.setFont("Times-Roman", 10)
            canvas.drawCentredString(w / 2, 1.4 * cm, roman)
        else:
            # Main chapters header and footer
            canvas.setFont("Times-Bold", 9.5)
            canvas.drawRightString(w - 2.0 * cm, h - 1.3 * cm, "STUDYBUDDY: AGENTIC-MEMORY AI TUTOR")
            canvas.setStrokeColor(colors.HexColor("#7C2D12"))
            canvas.setLineWidth(2.0)
            canvas.line(2.0 * cm, h - 1.55 * cm, w - 2.0 * cm, h - 1.55 * cm)

            canvas.setFont("Times-Bold", 9.5)
            canvas.drawString(2.0 * cm, 1.4 * cm, "Dept. of AI & DS, BMSCE")
            canvas.drawRightString(w - 2.0 * cm, 1.4 * cm, f"Page {page_num - 8}")
        canvas.restoreState()

    story = []

    # --- PAGE 1: COVER PAGE ---
    story.append(Spacer(1, 0.3 * cm))
    story.append(Paragraph("VISVESVARAYA TECHNOLOGICAL UNIVERSITY", title_center))
    story.append(Spacer(1, 0.2 * cm))
    story.append(Paragraph('“Jnana Sangama”, Belgaum-590018.', bold_center))
    story.append(Spacer(1, 0.9 * cm))
    story.append(Paragraph("OPTIMISATION TECHNIQUES IN MACHINE LEARNING<br/>(23AI5PEOTM) MINI PROJECT REPORT", bold_center))
    story.append(Spacer(1, 0.4 * cm))
    story.append(Paragraph("ON", sub_center))
    story.append(Spacer(1, 0.4 * cm))
    story.append(Paragraph("StudyBuddy: An Optimised Agentic-Memory AI Tutor<br/>That Remembers Across Sessions", ParagraphStyle("ProjTitle", parent=title_center, fontSize=15, leading=20)))
    story.append(Spacer(1, 0.5 * cm))
    story.append(Paragraph("Submitted in Partial fulfilment for the V Semester, BE, Artificial Intelligence &amp; Data Science", italic_center))
    story.append(Spacer(1, 0.6 * cm))
    story.append(Paragraph("Submitted by:", bold_center))
    story.append(Spacer(1, 0.25 * cm))
    team_tbl = Table([[n, u] for n, u in TEAM], colWidths=[6.5 * cm, 4.0 * cm])
    team_tbl.setStyle(TableStyle([
        ("FONTNAME", (0, 0), (-1, -1), "Times-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 11),
        ("ALIGN", (0, 0), (0, -1), "LEFT"),
        ("ALIGN", (1, 0), (1, -1), "LEFT"),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    story.append(team_tbl)
    story.append(Spacer(1, 0.9 * cm))
    story.append(Paragraph("Under the Guidance of:", bold_center))
    story.append(Spacer(1, 0.25 * cm))
    story.append(Paragraph("<b>Prof. Hitha S</b><br/>Assistant Professor<br/>Dept. of AI &amp; DS", sub_center))
    story.append(Spacer(1, 1.4 * cm))
    story.append(Paragraph("<b>2026-2027</b>", bold_center))
    story.append(Spacer(1, 0.3 * cm))
    story.append(Paragraph("DEPARTMENT OF ARTIFICIAL INTELLIGENCE &amp; DATA SCIENCE", sub_center))
    story.append(Spacer(1, 0.3 * cm))
    story.append(Paragraph("<b>BMS College of Engineering</b>", title_center))
    story.append(Paragraph("Bull Temple Road, Basavanagudi, Bengaluru-560019", bold_center))
    story.append(Paragraph("(Autonomous Institute under Visvesvaraya Technological University, Belagavi and Approved by AICTE, New Delhi,<br/>NAAC Accredited with ‘A++’ Grade)", ParagraphStyle("SmallC", parent=sub_center, fontSize=8.5, leading=11)))
    story.append(PageBreak())

    # --- PAGE 2: CERTIFICATE ---
    story.append(Spacer(1, 0.4 * cm))
    story.append(Paragraph("BMS College of Engineering", ParagraphStyle("H", parent=title_center, fontSize=16)))
    story.append(Paragraph("Bull Temple Road, Basavanagudi, Bengaluru-560019", bold_center))
    story.append(Paragraph("(Autonomous Institute under Visvesvaraya Technological University, Belagavi and Approved by AICTE, New Delhi,<br/>NAAC Accredited with ‘A++’ Grade)", ParagraphStyle("SmallC2", parent=sub_center, fontSize=8.5, leading=11)))
    story.append(Spacer(1, 0.4 * cm))
    story.append(Paragraph("Department of Artificial Intelligence &amp; Data Science", ParagraphStyle("Dept", parent=sub_center, fontSize=13)))
    story.append(Spacer(1, 1.2 * cm))
    story.append(Paragraph("<u>CERTIFICATE</u>", ParagraphStyle("Cert", parent=title_center, fontSize=15)))
    story.append(Spacer(1, 0.8 * cm))
    story.append(Paragraph(
        "Certified that the mini project work entitled <b>“StudyBuddy: An Optimised Agentic-Memory AI Tutor That Remembers Across Sessions”</b> "
        "carried out by <b>K Rakshita Raju (1BM23AD031), Jyeshta Shetty (1BM24AD0023), and Maseera Arafat (1BM24AD026)</b>, "
        "bonafide students of BMS College of Engineering, in partial fulfillment for the award of Bachelor of Engineering in "
        "Artificial Intelligence &amp; Data Science of the Visvesvaraya Technological University, Belgaum during the year 2026-27. "
        "It is certified that all corrections/suggestions indicated for internal assessment have been incorporated in the report "
        "deposited in the department library.",
        body,
    ))
    story.append(Spacer(1, 3.0 * cm))
    sig_tbl = Table([
        [
            Paragraph("Signature of the Guide<br/><b>Prof. Hitha S</b><br/>Asst. Prof. Dept. of AI &amp; DS<br/>BMSCE, Bengaluru.", sub_center),
            Paragraph("Signature of the HOD<br/><b>Dr. Seemanthini K</b><br/>Prof. &amp; Head, Dept. of AI &amp; DS<br/>BMSCE, Bengaluru.", sub_center),
        ]
    ], colWidths=[7.5 * cm, 7.5 * cm])
    story.append(sig_tbl)
    story.append(PageBreak())

    # --- PAGE 3 (i): DECLARATION ---
    story.append(Paragraph("DECLARATION", chapter_style))
    story.append(Paragraph(
        "We the undersigned students of 5<sup>th</sup> semester, Department of Artificial Intelligence &amp; Data Science, "
        "BMS College of Engineering, declare that the mini project entitled <b>“StudyBuddy: An Optimised Agentic-Memory AI Tutor That Remembers Across Sessions”</b>, "
        "is a bonafide work of us and our project is neither a copy nor by any means a modification of any other engineering project.",
        body,
    ))
    story.append(Paragraph(
        "We also declare that this mini project was not entitled for submission to any other university in the past "
        "and shall remain the only submission made and will not be submitted by us to any other university in the future.",
        body,
    ))
    story.append(Spacer(1, 0.8 * cm))
    dec_rows = [["Name", "USN", "Signature"]] + [[n, u, "………………………"] for n, u in TEAM]
    dec_tbl = Table(dec_rows, colWidths=[6.0 * cm, 4.5 * cm, 4.5 * cm])
    dec_tbl.setStyle(TableStyle([
        ("FONTNAME", (0, 0), (-1, 0), "Times-Bold"),
        ("FONTNAME", (0, 1), (-1, -1), "Times-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 10.5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 12),
    ]))
    story.append(dec_tbl)
    story.append(PageBreak())

    # --- PAGE 4 (ii): ACKNOWLEDGEMENT ---
    story.append(Paragraph("ACKNOWLEDGEMENT", chapter_style))
    for p in [
        "The satisfaction and euphoria that accompany the successful completion of any task would be incomplete without the mention of the people who made it possible, whose constant guidance and encouragement crowned our effort with success.",
        "We are grateful to our institution, <b>BMS College of Engineering</b>, with its ideals and inspirations for having provided us with the facilities, which has made this project a success.",
        "We earnestly thank <b>Dr. Bheemsha, Principal</b>, BMS College of Engineering, for facilitating academic excellence in the college and providing us with the congenial environment to work in, which helped us in completing this project.",
        "We wish to extend our profound thanks to <b>Dr. Seemanthini K</b>, Prof. and Head, <b>Department of Artificial Intelligence &amp; Data Science, BMSCE</b>, for giving us the consent to carry out this project.",
        "We would like to express our sincere thanks to our guide <b>Prof. Hitha S, Assistant Professor, Department of Artificial Intelligence &amp; Data Science, BMSCE</b>, for the able guidance and valuable advice at every stage, which helped us in the successful completion of the project.",
        "We would like to thank all the teaching and non-teaching staff for their valuable advice and support.",
        "We would like to express our sincere thanks to our parents and friends for their support.",
    ]:
        story.append(Paragraph(p, body))
    story.append(Spacer(1, 0.8 * cm))
    for n, _ in TEAM:
        story.append(Paragraph(f"<b>{n}</b>", ParagraphStyle("RightB", parent=body, alignment=TA_RIGHT, leftIndent=8 * cm)))
    story.append(PageBreak())

    # --- PAGE 5 (iii): ABSTRACT ---
    story.append(Paragraph("ABSTRACT", chapter_style))
    story.append(Paragraph(
        "Conversational AI tutors often lose track of what a learner knows across separate study sessions. "
        "Stuffing the entire chat history into every prompt works for short conversations, but token cost and latency grow linearly with every session, "
        "while naive vector retrieval over raw chat messages retrieves small-talk noise and outdated struggles after a learner has already mastered a topic.",
        body,
    ))
    story.append(Paragraph(
        "This project, <b>StudyBuddy</b>, implements and evaluates an optimised agentic-memory architecture that extracts durable learner facts "
        "(struggles, mastered topics, preferences, and goals), resolves contradictions through explicit <b>ADD / UPDATE / IGNORE</b> decisions, "
        "stores versioned facts in Qdrant filtered by <i>user_id</i> and active status, and ranks next practice problems using a directed CS Topic Prerequisite Graph.",
        body,
    ))
    story.append(Paragraph(
        "Evaluated across 30 realistic longitudinal study sessions (including 6 small-talk noise sessions and 6 knowledge updates) and a 16-question benchmark "
        "covering Recall, Knowledge Updates, Abstention, and Practice Recommendation, our Custom Structured Memory + Topic Graph achieves <b>81.2%</b> accuracy—"
        "matching the Full-History Baseline (<b>81.2%</b>) while cutting average token usage by <b>3.42x</b> (<b>733.8</b> vs. <b>2,508.8</b> tokens/turn) "
        "and achieving <b>100% (4/4)</b> abstention accuracy, outperforming both Naive Vector Retrieval (<b>75.0%</b>) and Lyzr Agent Studio (<b>62.5%</b>).",
        body,
    ))
    story.append(PageBreak())

    # --- PAGE 6 (iv): CONTENTS ---
    story.append(Paragraph("CONTENTS", chapter_style))
    toc_data = [
        ["DECLARATION", "i"],
        ["ACKNOWLEDGEMENT", "ii"],
        ["ABSTRACT", "iii"],
        ["LIST OF FIGURES", "v"],
        ["LIST OF TABLES", "vi"],
        ["1  INTRODUCTION", "1"],
        ["2  REQUIREMENT ANALYSIS", "3"],
        ["3  SOFTWARE REQUIREMENT SPECIFICATION", "4"],
        ["4  ANALYSIS AND DESIGN", "5"],
        ["5  IMPLEMENTATION", "8"],
        ["6  TESTING AND RESULTS", "11"],
        ["7  CONCLUSION", "14"],
        ["REFERENCES", "15"],
    ]
    toc_tbl = Table(toc_data, colWidths=[12.0 * cm, 2.5 * cm])
    toc_tbl.setStyle(TableStyle([
        ("FONTNAME", (0, 0), (-1, -1), "Times-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 10.5),
        ("ALIGN", (1, 0), (1, -1), "RIGHT"),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.append(toc_tbl)
    story.append(PageBreak())

    # --- PAGE 7 (v): LIST OF FIGURES ---
    story.append(Paragraph("LIST OF FIGURES", chapter_style))
    lof_data = [
        ["Figures", "Page No."],
        ["Figure 4.1: StudyBuddy agentic-memory system architecture", "5"],
        ["Figure 4.2: CS Topic Prerequisite Graph (Mastered vs. Active Struggles)", "7"],
        ["Figure 6.1: Accuracy (%) and Average Tokens/Turn across all 4 systems", "12"],
    ]
    story.append(make_table(lof_data, [12.5 * cm, 2.5 * cm]))
    story.append(PageBreak())

    # --- PAGE 8 (vi): LIST OF TABLES ---
    story.append(Paragraph("LIST OF TABLES", chapter_style))
    lot_data = [
        ["Tables", "Page No."],
        ["Table 3.1: Hardware requirements", "4"],
        ["Table 3.2: Software requirements", "4"],
        ["Table 4.1: 30-session dataset and 16-question evaluation suite", "5"],
        ["Table 5.1: Memory conflict-resolution actions (ADD / UPDATE / IGNORE)", "9"],
        ["Table 6.1: Overall benchmark comparison across 4 architectures", "11"],
        ["Table 6.2: Per-category pass rate across Recall, Updates, Abstention & Drills", "12"],
    ]
    story.append(make_table(lot_data, [12.5 * cm, 2.5 * cm]))
    story.append(PageBreak())

    # --- CHAPTER 1: INTRODUCTION ---
    story.append(Paragraph("CHAPTER 1<br/><br/>INTRODUCTION", chapter_style))
    story.append(Paragraph("1.1 Overview", h1_style))
    story.append(Paragraph(
        "Personalized tutoring requires continuity across time. When a student mentions on Monday that they struggle with recursion, "
        "an effective study buddy should remember that weakness on Friday—and equally important, once the student says “I finally get recursion now,” "
        "the tutor must update its internal model so it stops drilling basic recursion.",
        body,
    ))
    story.append(Paragraph(
        "StudyBuddy is a multi-architecture AI tutor built with Google Gemini, Qdrant, FastEmbed, NetworkX, Lyzr Agent Studio, and Streamlit. "
        "It compares four memory designs on the exact same 30-session longitudinal learner history and 16-question evaluation suite.",
        body,
    ))
    story.append(Paragraph("1.2 Motivation", h1_style))
    for b in [
        "Full-history prompting quickly hits context bloat: 30 short sessions already consume ~2,509 tokens per turn.",
        "Saving every raw message into a vector database pollutes retrieval with small talk (coffee, themes, greetings) and stale contradictions.",
        "Learners need transparency and control: the ability to inspect active vs. superseded facts and delete any stored memory.",
    ]:
        story.append(Paragraph(f"• {b}", bullet))
    story.append(Paragraph("1.3 Problem Statement", h1_style))
    story.append(Paragraph(
        "Design and optimise a cross-session agentic memory system for an AI study buddy that maximises factual recall, knowledge-update accuracy, "
        "and honest abstention while minimising per-turn token cost, and benchmark it against full-history, naive vector, and Lyzr Agent Studio baselines.",
        body,
    ))
    story.append(Paragraph("1.4 Objectives", h1_style))
    for b in [
        "Build a 30-session longitudinal learner dataset with preferences, struggles, 6 noise sessions, and 6 explicit knowledge updates.",
        "Implement structured fact extraction and ADD/UPDATE/IGNORE conflict resolution backed by Qdrant filtered by user_id.",
        "Model CS topic prerequisites as a directed graph to rank next practice problems by readiness.",
        "Benchmark all 4 architectures on accuracy, abstention, tokens per turn, and latency, and expose a 4-tab Streamlit UI.",
    ]:
        story.append(Paragraph(f"• {b}", bullet))
    story.append(Paragraph("1.5 Scope & 1.6 Organisation of the Report", h1_style))
    story.append(Paragraph(
        "The system focuses on CS/Python technical interview preparation using local Qdrant persistence and Gemini/Lyzr inference. "
        "Chapter 2 analyses requirements, Chapter 3 specifies hardware/software, Chapter 4 details the optimisation formulation and design, "
        "Chapter 5 covers implementation, Chapter 6 presents measured results, and Chapter 7 concludes.",
        body,
    ))
    story.append(PageBreak())

    # --- CHAPTER 2: REQUIREMENT ANALYSIS ---
    story.append(Paragraph("CHAPTER 2<br/><br/>REQUIREMENT ANALYSIS", chapter_style))
    story.append(Paragraph("2.1 Data Available", h1_style))
    story.append(Paragraph(
        "We constructed a reproducible 30-session dataset (data/learner_sessions.json) for learner ananya_cs spanning 10 weeks, "
        "covering onboarding preferences (Python, visual step-by-step examples, 15-minute evening drills, 1-line hints first), "
        "6 small-talk noise sessions, and 6 knowledge updates (recursion, binary search, linked list reversal, 1D DP, post-order traversal, Big-O). "
        "A companion 16-question suite (data/eval_questions.json) tests Recall (5), Knowledge Updates (5), Abstention (4), and Practice Recommendation (2). "
        "An external LongMemEval oracle runner (src/longmemeval_runner.py) is also included.",
        body,
    ))
    story.append(Paragraph("2.2 Functional & Non-Functional Requirements", h1_style))
    for b in [
        "<b>Functional:</b> Extract durable facts, resolve contradictions (ADD/UPDATE/IGNORE), filter strictly by user_id, view/delete memories, and recommend prerequisite-ready drills.",
        "<b>Non-Functional:</b> Reproducible local Qdrant storage, resilient multi-model Gemini fallback on 429/503/504 errors, honest abstention on unseen facts, and < 800 tokens/turn.",
    ]:
        story.append(Paragraph(f"• {b}", bullet))
    story.append(Paragraph("2.3 Key Challenges & Ethics", h1_style))
    story.append(Paragraph(
        "Key challenges include preserving partial updates (e.g., 1D DP mastered while 2D DP remains a struggle), preventing small-talk pollution, "
        "and handling transient cloud LLM spikes. All learner data is synthetic, and users have full visibility and delete control over stored memories.",
        body,
    ))
    story.append(PageBreak())

    # --- CHAPTER 3: SRS ---
    story.append(Paragraph("CHAPTER 3<br/><br/>SOFTWARE REQUIREMENT SPECIFICATION", chapter_style))
    story.append(Paragraph("3.1 Hardware Requirements", h1_style))
    story.append(Paragraph("Table 3.1: Hardware requirements", caption))
    story.append(make_table([
        ["Purpose", "Hardware"],
        ["Development & Testing", "Laptop with x86_64 CPU, 16 GB RAM; no GPU required"],
        ["Running StudyBuddy", "Any system running Python 3.12 with internet access for Gemini / Lyzr APIs"],
    ], [4.5 * cm, 10.5 * cm]))
    story.append(Spacer(1, 0.4 * cm))
    story.append(Paragraph("3.2 Software Requirements", h1_style))
    story.append(Paragraph("Table 3.2: Software requirements", caption))
    story.append(make_table([
        ["Component", "Software / Version"],
        ["Language & Runtime", "Python 3.12.10, uv package manager"],
        ["LLM & Agent Platforms", "google-genai (Gemini 3.1 Flash-Lite / 3.5 Flash fallback), Lyzr Agent Studio"],
        ["Vector Database & Embeddings", "qdrant-client 1.21.0 (local persistent mode), fastembed 0.10.0 (BAAI/bge-small-en-v1.5)"],
        ["Graph & Evaluation", "networkx 3.7, pandas 3.1.2, pydantic 2.14.4, matplotlib"],
        ["User Interface", "streamlit 1.69.0 (4-tab interactive web app)"],
    ], [5.0 * cm, 10.0 * cm]))
    story.append(PageBreak())

    # --- CHAPTER 4: ANALYSIS AND DESIGN ---
    story.append(Paragraph("CHAPTER 4<br/><br/>ANALYSIS AND DESIGN", chapter_style))
    story.append(Paragraph("4.1 System Architecture", h1_style))
    story.append(Paragraph(
        "Figure 4.1 illustrates the two-stage architecture. During ingestion, Gemini extracts structured facts and resolves conflicts against active Qdrant memories. "
        "During inference, only active facts for the target user_id are retrieved and combined with the Topic Prerequisite Graph.",
        body,
    ))
    story.append(Image(str(fig_arch), width=15.5 * cm, height=7.4 * cm))
    story.append(Paragraph("Figure 4.1: StudyBuddy agentic-memory system architecture", caption))

    story.append(Paragraph("4.2 Data & Optimisation Formulation", h1_style))
    story.append(Paragraph("Table 4.1: 30-session dataset and 16-question evaluation suite", caption))
    story.append(make_table([
        ["Component", "Size", "Purpose"],
        ["Longitudinal Sessions", "30 sessions", "Preferences, struggles, 6 noise chats, 6 updates"],
        ["Recall Questions", "5", "Language, hint style, goals, SQL, strengths"],
        ["Knowledge Update Questions", "5", "Verify mastered topics are no longer flagged as weak"],
        ["Abstention Questions", "4", "Verify honest 'I don't know' on GPA, OS midterm, DB, C++/Rust"],
        ["Practice Recommendation", "2", "Verify prerequisite-aware drill selection"],
    ], [5.5 * cm, 2.5 * cm, 7.0 * cm]))
    story.append(Spacer(1, 0.3 * cm))
    story.append(Paragraph(
        "We formulate memory selection as a constrained optimisation problem: maximise answer accuracy A(M) across Recall, Knowledge Updates, and Abstention, "
        "subject to per-turn token budget T(M) ≤ B (here B = 800 tokens) and active-only consistency (no superseded facts in context).",
        body,
    ))
    story.append(Image(str(fig_graph), width=15.0 * cm, height=7.8 * cm))
    story.append(Paragraph("Figure 4.2: CS Topic Prerequisite Graph (Mastered vs. Active Struggles)", caption))
    story.append(PageBreak())

    # --- CHAPTER 5: IMPLEMENTATION ---
    story.append(Paragraph("CHAPTER 5<br/><br/>IMPLEMENTATION", chapter_style))
    story.append(Paragraph("5.1 Project Structure", h1_style))
    story.append(Paragraph(
        f"Source code is hosted at: <b>{GITHUB_URL}</b>. Key modules: src/dataset.py (30 sessions & 16 eval questions), "
        "src/baselines.py (Full-History & Naive Vector), src/memory_agent.py (Structured Memory + Conflict Resolution), "
        "src/topic_graph.py (NetworkX DAG), src/comparisons.py (Lyzr & Mem0), src/evaluate.py, and app.py (Streamlit UI).",
        body,
    ))
    story.append(Paragraph("5.2 Conflict Resolution (ADD / UPDATE / IGNORE)", h1_style))
    story.append(Paragraph("Table 5.1: Memory conflict-resolution actions", caption))
    story.append(make_table([
        ["Action", "Trigger Condition", "Qdrant State Change"],
        ["ADD", "New durable fact not covered by active memories", "Insert new point with status='active'"],
        ["UPDATE", "Supersedes/updates an existing fact (e.g. recursion mastered)", "Mark target_fact_id status='superseded'; insert new active fact"],
        ["IGNORE", "Duplicate or small-talk noise", "No write to Qdrant"],
    ], [2.5 * cm, 6.5 * cm, 6.0 * cm]))
    story.append(Spacer(1, 0.3 * cm))
    story.append(Paragraph("5.3 Resilient Multi-Model Inference & Lyzr Integration", h1_style))
    story.append(Paragraph(
        "GeminiClient (src/llm.py) enforces a 30s HTTP timeout and automatic fallback across Gemini 3.1 Flash-Lite, 3.5 Flash-Lite, 3.5 Flash, and 2.5 Flash-Lite "
        "on transient 429/503/504 errors. LyzrStudyBuddy (src/comparisons.py) integrates Lyzr Agent Studio's /v3/inference/chat/ endpoint with batched session seeding.",
        body,
    ))
    story.append(PageBreak())

    # --- CHAPTER 6: TESTING AND RESULTS ---
    story.append(Paragraph("CHAPTER 6<br/><br/>TESTING AND RESULTS", chapter_style))
    story.append(Paragraph("6.1 Overall Benchmark Comparison", h1_style))
    story.append(Paragraph(
        "After ingesting all 30 sessions, Custom Structured Memory stored <b>46 total facts</b> (<b>28 active</b>, <b>18 superseded</b>), "
        "cleanly filtering out small-talk sessions. Table 6.1 and Figure 6.1 summarize the measured results across all 16 evaluation questions.",
        body,
    ))
    story.append(Paragraph("Table 6.1: Overall benchmark comparison across 4 architectures", caption))
    story.append(make_table([
        ["System Architecture", "Pass Rate", "Avg Tokens / Turn", "Median Latency (ms)"],
        ["Custom Structured Memory + Graph", "81.2% (13/16)", "733.8", "1,258.9"],
        ["Full-History Baseline", "81.2% (13/16)", "2,508.8", "1,833.6"],
        ["Naive Vector (All Messages)", "75.0% (12/16)", "645.6", "1,185.8"],
        ["Lyzr Agent Studio", "62.5% (10/16)", "50.9 (char-est.)", "4,400.6"],
    ], [6.2 * cm, 2.8 * cm, 3.2 * cm, 2.8 * cm]))
    story.append(Spacer(1, 0.3 * cm))
    story.append(Image(str(fig_bench), width=15.5 * cm, height=5.9 * cm))
    story.append(Paragraph("Figure 6.1: Accuracy (%) and Average Tokens/Turn across all 4 systems", caption))

    story.append(Paragraph("6.2 Per-Category Breakdown", h1_style))
    story.append(Paragraph("Table 6.2: Per-category pass rate", caption))
    story.append(make_table([
        ["System", "Recall (5)", "Updates (5)", "Abstention (4)", "Practice Rec (2)"],
        ["Custom Structured Memory + Graph", "5/5 (100%)", "2/5 (40%)", "4/4 (100%)", "2/2 (100%)"],
        ["Full-History Baseline", "5/5 (100%)", "3/5 (60%)", "3/4 (75%)", "2/2 (100%)"],
        ["Naive Vector (All Messages)", "5/5 (100%)", "2/5 (40%)", "3/4 (75%)", "2/2 (100%)"],
        ["Lyzr Agent Studio", "5/5 (100%)", "3/5 (60%)", "0/4 (0%)", "2/2 (100%)"],
    ], [5.4 * cm, 2.3 * cm, 2.3 * cm, 2.6 * cm, 2.4 * cm]))
    story.append(Spacer(1, 0.3 * cm))
    story.append(Paragraph(
        "<b>Key Finding:</b> Custom Structured Memory + Graph achieved <b>100%</b> on Recall, Abstention, and Practice Recommendation while reducing prompt tokens by <b>3.42x</b> "
        "compared to Full-History. Remaining misses on Knowledge Updates occurred where keyword-strict grading expected exact phrasing (e.g., 'no') despite semantically accurate answers.",
        body,
    ))
    story.append(PageBreak())

    # --- CHAPTER 7: CONCLUSION ---
    story.append(Paragraph("CHAPTER 7<br/><br/>CONCLUSION", chapter_style))
    story.append(Paragraph("7.1 Conclusion", h1_style))
    for b in [
        "Structured fact extraction + ADD/UPDATE/IGNORE conflict resolution matches Full-History accuracy (81.2%) at 3.42x lower token cost (733.8 vs. 2,508.8 tokens/turn).",
        "Explicit active-only filtering and abstention instructions raised Abstention accuracy to 100% (4/4), outperforming Full-History (75%) and Lyzr (0%).",
        "Modeling CS topic prerequisites with NetworkX enables readiness-aware practice recommendations (e.g., recommending Dijkstra after heaps and BFS/DFS are mastered).",
    ]:
        story.append(Paragraph(f"• {b}", bullet))
    story.append(Paragraph("7.2 Limitations & Future Work", h1_style))
    for b in [
        "Replace keyword-based evaluation with LLM-as-a-judge / semantic entailment scoring for nuanced knowledge updates.",
        "Run the full 500-question LongMemEval benchmark and add multi-user authentication in the Streamlit UI.",
    ]:
        story.append(Paragraph(f"• {b}", bullet))
    story.append(PageBreak())

    # --- REFERENCES ---
    story.append(Paragraph("REFERENCES", chapter_style))
    refs = [
        "[1] Google Gemini API & google-genai SDK Documentation. https://ai.google.dev/",
        "[2] Qdrant Vector Database Documentation. https://qdrant.tech/documentation/",
        "[3] FastEmbed: Lightweight Local Embeddings (BAAI/bge-small-en-v1.5). https://github.com/qdrant/fastembed",
        "[4] Lyzr Agent Studio Documentation. https://docs.lyzr.ai/",
        "[5] Wu, D. et al. LongMemEval: Benchmarking Chat Assistants on Long-Term Interactive Memory. ICLR 2025.",
        "[6] NetworkX: Network Analysis in Python. https://networkx.org/",
    ]
    for r in refs:
        story.append(Paragraph(r, body))

    doc = SimpleDocTemplate(
        str(OUT_PDF),
        pagesize=A4,
        leftMargin=2.0 * cm,
        rightMargin=2.0 * cm,
        topMargin=2.0 * cm,
        bottomMargin=2.0 * cm,
    )
    doc.build(story, onFirstPage=draw_page_chrome, onLaterPages=draw_page_chrome)
    return OUT_PDF


if __name__ == "__main__":
    pdf_path = build_pdf()
    print(f"Generated PDF: {pdf_path}")
