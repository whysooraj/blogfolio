+++
title = "Chess.com Brilliant Counter"
description = "Calculates authentic brilliant moves (!!) across lifetime Chess.com game histories using Stockfish 18 dual-NNUE and Cloudflare edge workers."
date = 2026-11-30

[taxonomies]
tags = ["Python", "Stockfish", "Chess", "Cloudflare", "FastAPI"]

[extra]
url = "https://github.com/whysooraj/chess-brilliant-counter"
banner = "banner.png"
+++

Calculates authentic brilliant moves (!!) across lifetime Chess.com game histories using Stockfish 18 dual-NNUE and Cloudflare edge workers without diamond paywalls.

### Why it exists
Chess.com charges monthly subscriptions for Game Review, and its proprietary algorithms often label dubious blunders as 'brilliant' or lock real evaluations behind paywalls. I wanted a transparent, open-source tool that pulls raw PGN archives via the public API and evaluates every sacrifice against Stockfish 18.

### How it works
- **Pass A (Fast Candidate Discovery)**: Quarantines queen deflections, minor piece sacrifices, exchange sacrifices, and pieces intentionally left en-prise.
- **Pass B (Stockfish 18 Deep Verification)**: Dual-position analysis before and after the move. Checks engine best-move agreement, rating-sensitive drop thresholds (< 15-25cp), and refutation checks on opponent accepting the sacrifice.
- **Cloudflare Edge Deployment**: Server-to-server Cloudflare Pages Function proxies Chess.com API calls with custom user-agents to bypass CORS and Cloudflare 403 blocks.
- **Playful Pop UI**: Crafted with Fredoka and Plus Jakarta Sans, featuring live audit metrics and localStorage user sessions.

### What happened
Audited 3,117 games (207,295 plies) for account \`whysooraj\`. Discovered 7 genuine brilliant sacrifices with decisive tactical follow-ups and eliminated over 19,000 unsound material losses. Tested across accounts like \`hikaru\` on the live edge worker in under 2 seconds.

### Links
[Live Site](https://brilliants.pages.dev) · [GitHub Repository](https://github.com/whysooraj/chess-brilliant-counter)
