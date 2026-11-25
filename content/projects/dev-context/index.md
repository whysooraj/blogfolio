+++
title = "dev-context"
description = "Local-first development context engine, cross-agent session handoff CLI, and zero-dependency stdio MCP server for Antigravity, Claude Code, Cursor, and Codex."
date = 2026-11-25

[taxonomies]
tags = ["Python", "MCP", "AI Agents", "CLI", "Open Source"]

[extra]
url = "https://github.com/whysooraj/dev-context"
banner = "banner.png"
+++

Local-first development context engine, cross-agent session handoff CLI (`dc`), and zero-dependency stdio MCP server for Antigravity, Claude Code, Cursor, and Codex.

### Why it exists
Whenever you switch repositories or hit an LLM context limit mid-refactor, the next coding agent wakes up blind. Minutes disappear re-running `git status`, scanning recent diffs, rediscovering blockers across sibling repositories, and re-explaining the exact next step. I wanted a sub-second, zero-dependency local layer that persists session state on disk and hands off concrete operational context across any coding agent.

### How it works
- **Pre-Flight Workspace Dashboard (`dc`)**: Runs a parallel Python standard-library scan across `$DEV_CONTEXT_DIR` (recursive depth 3 with `.git` worktree support), surfacing dirty repos, recent commits, active goals, and `ROADMAP.md` tasks with stable 4-character hex IDs.
- **Cross-Agent Session Handoff (`dc resume`)**: Persists objective, lifecycle status, last completed step, blockers, and next concrete action so a fresh agent picks up without redundant discovery prompts (verified end-to-end by `tests/test_blind_agent_handoff.py`).

![Cross-agent handoff sequence from Claude Code through atomic sessions.json to Cursor](/images/projects/dev-context-handoff.png)

- **Built-in Stdio MCP Server (`dev_context_mcp.py`)**: Zero-dependency JSON-RPC 2.0 stdio server exposing 8 primary tools (`get_project_context`, `get_current_goal`, `update_session`, `get_open_tasks`, `get_recent_changes`, `mark_task_status`, `get_next_action`, `get_resume_handoff`) plus 4 backward-compatible legacy aliases.

![dev-context MCP explorer showing all 12 stdio JSON-RPC 2.0 tools](/images/projects/dev-context-mcp.png)

- **Process-Safe Persistence**: Protects `sessions.json` and `ROADMAP.md` with POSIX `fcntl.flock` on Linux/macOS and `msvcrt.locking` on Windows, atomic `.tmp` + `fsync` + `os.replace` writes, and self-healing recovery backups for corrupted state files.
- **Non-Destructive Shell Hooks**: One-line installer wraps `agy`, `claude`, and `codex` in Fish, Bash, or Zsh without modifying underlying binaries.

### What happened
Benchmarked via `benchmarks/benchmark.py` against synthetic Git trees with 15% worktrees and 10% heavy dirty sets (50+ modified/untracked files):
- **10 repos**: 8.96 ms P50 (cold) / 8.60 ms P50 (warm)
- **100 repos**: 70.93 ms P50 (cold) / 76.48 ms P50 (warm)
- **500 repos**: 377.47 ms P50 (cold) / 379.18 ms P50 (warm)
- **1,000 repos**: 743.99 ms P50 (cold) / 765.06 ms P50 (warm)
- **Subprocess timeout resilience**: 45/45 responsive repos discovered in 0.04s when 10% of repos hang.

![Cold discovery latency scaling linearly up to 1,000 repositories](/images/projects/dev-context-benchmarks.png)

### What I'd change
I'd add optional file-watcher caching for multi-thousand-repo monorepo workspaces so repeated cold checks skip clean subtrees whose `.git/index` mtimes have not moved.

### Links
- [GitHub](https://github.com/whysooraj/dev-context)
- [M8ven MCP Listing](https://m8ven.ai/mcp/whysooraj/dev-context)
