+++
title = "prism"
description = "Deterministic web layout inspection and structural repository intelligence engine for AI coding agents via Model Context Protocol (MCP)."
date = 2026-11-26

[taxonomies]
tags = ["TypeScript", "MCP", "AI Agents", "Playwright", "AST", "Open Source"]

[extra]
url = "https://github.com/whysooraj/prism"
banner = "banner.png"
+++

Deterministic web layout inspection and structural repository intelligence engine for AI coding agents via Model Context Protocol (MCP) and open Agent Skills (`agentskills.io`).

### Why it exists
AI coding agents are notoriously bad at frontend QA and deep codebase navigation because they operate on low-signal approximations. When reviewing web UI, LLMs either get raw uncomputed HTML (missing rendered box dimensions, computed fonts, and colors) or downscaled screenshots where padding shifts, alignment drift, and WCAG contrast violations cannot be mathematically verified. When navigating foreign repositories, they either dump whole files into context (saturating tokens) or use naive string regexes lacking AST symbol understanding.

Prism bridges this gap by turning web pages and codebases into deterministic, queryable facts.

### How it works
- **Chromium Layout & Box-Model Engine**: Uses Playwright to extract exact CSS box models (`padding`, `margin`, `rect`), computed typography tokens, 4/8pt spacing compliance, and WCAG 2.1 AA/AAA contrast ratios with 0 token waste.
- **AST Codebase & Route Analyzer**: Shallow-clones repositories, parses AST symbols, maps HTTP endpoints/routes, and computes blast radius before an agent edits code.
- **Bi-Directional Source Correlation (`find_ui_source`)**: Maps any rendered DOM node back to its exact TSX/JSX source component file and line number with confidence scoring.
- **Regression & Layout Shift Verification (`verify_change`)**: Compares layout trees before and after agent modifications to verify bugfixes, calculate cumulative layout shift (CLS), and flag unintended visual regressions.
- **70+ Agent Integrations**: Auto-configures across Antigravity (`agy`), Claude Code, Cursor, Codex, OpenClaw, Hermes, Cline, Roo Code, and Windsurf via one-line installer.

![Prism UI Inspector and AST Pipeline Preview](/images/projects/prism.png)

### Tools Suite (13 MCP Tools)
Prism exposes a comprehensive JSON-RPC 2.0 tool suite over stdio and SSE:
- `connect_project`: Registers local repo and running dev server to establish an active context session.
- `inspect_page`: Inspects current running app with token-efficient summaries.
- `inspect_website`: Extracts full layout tree, CSS tokens, WCAG contrast audits, and vector wireframe SVGs.
- `capture_screenshots`: Dual-viewport capture (1440x900 desktop and 390x844 mobile).
- `find_ui_source`: Correlates DOM elements to likely JSX/TSX source lines.
- `verify_change`: Detects resolved defects and visual regressions between two states.
- `index_repository`: Fast AST symbol and route extraction.
- `search_codebase`: AST relevance search for functions, classes, and routes.
- `get_file`: Surgical line-sliced retrieval with line numbers.
- `trace_symbol`: Traces definitions, callers, callees, and route handlers.
- `trace_impact`: Depth-3 blast radius analysis with risk scoring.
- `get_context`: Unified token-efficient context packet for any selector/element.
- `explain_architecture`: High-level tech stack and entry-point summary.

### Interactive Playground & ChatGPT Custom Actions
Prism also includes a standalone browser UI inspector (`/ui`) and native OpenAPI 3.1 endpoints (`/openapi.json`), enabling ChatGPT Custom Actions integration on mobile and web.

### Links
- [GitHub](https://github.com/whysooraj/prism)
