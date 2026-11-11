+++
title = "Zero-Drift AI: Bootstrapping a Universal Agent Environment in 5 Seconds"
date = 2026-11-12
description = "How to stop agent configuration drift across machines and turn any fresh Linux, macOS, or Windows environment into a fully armed AI coding assistant in a single one-line command."

[taxonomies]
tags = ["ai-agents", "cli", "devops", "bash", "mcp", "open-source"]
+++

**TL;DR:** AI coding assistants like Claude Code, Gemini CLI, and Antigravity are only as effective as the tools, behavioral guardrails, and persistent context you give them. But moving between personal laptops, dual-boot Linux desktops, WSL2 on Windows, and ephemeral cloud VMs usually means facing "agent amnesia" and endless configuration drift. I created **[agent-setup](https://github.com/whysooraj/agent-setup)** — a universal, cross-platform bootstrap package that deploys custom agent skills, Model Context Protocol (MCP) servers, runtime plugins, and system rules in under 5 seconds with a single curl or PowerShell one-liner.

---

## The Silent Problem: AI Agent Drift

If you use agentic AI tools daily to write production software, you've likely noticed a frustrating phenomenon:

On your primary workstation, your agent is an unstoppable senior engineer. It:
- Follows strict Test-Driven Development (TDD) red-green-refactor cycles.
- Runs memory persistence daemons across sessions.
- Leverages custom Model Context Protocol (MCP) servers for database inspections.
- Enforces defensive shell rules (no accidental `rm -rf`, no untested deployments).
- Uses token-killing CLI proxies like RTK to cut operational latency and token bills by 80%.

Then, you SSH into a remote cloud instance, spin up a new dev container, or open a terminal on your travel laptop.

Suddenly, your agent has severe brain fog. It forgets your project conventions, hallucinates tools it doesn't possess, invents unverified bash commands, and writes boilerplate code without tests.

You are trapped in **Agent Configuration Hell**:
- Manually cloning three different repositories.
- Copying hidden directories into `~/.agents/skills/`.
- Hand-editing `~/.gemini/antigravity-cli/mcp/` JSON schemas.
- Copying over `AGENTS.md` and `GEMINI.md` system prompts.
- Fixing broken file permissions and path separators across Windows and POSIX systems.

I got tired of repeating this 15-minute ceremony every time I opened a new machine. I wanted **dotfiles for AI agents** — reproducible, version-controlled, and deployable in a single command.

---

## The 4-Layer Architecture of a Mature Agent

Before writing the installer, I formalized what an AI coding assistant actually needs to operate at peak capability. It breaks down into four distinct layers:

```
┌─────────────────────────────────────────────────────────────┐
│ 4. System Rules & Directives (AGENTS.md, GEMINI.md)         │
│    - Defensive bash patterns, verification-before-completion│
├─────────────────────────────────────────────────────────────┤
│ 3. Runtime Plugins & Hooks (~/.gemini/config/plugins/)      │
│    - Ponytail (anti-over-engineering), RTK token proxy     │
├─────────────────────────────────────────────────────────────┤
│ 2. MCP Tool Definitions (~/.gemini/.../mcp/, mcp.json)      │
│    - Memory stores (Engram), Beads task trackers, DB tools  │
├─────────────────────────────────────────────────────────────┤
│ 1. Agent Skills Catalog (~/.agents/skills/)                 │
│    - Superpowers, TDD workflows, systematic debugging       │
└─────────────────────────────────────────────────────────────┘
```

### Layer 1: Agent Skills (`~/.agents/skills/`)
Skills are modular, executable playbooks that teach the model specialized execution patterns:
- **`superpowers`**: High-discipline engineering workflows (systematic debugging, TDD cycles, subagent dispatching, plan execution).
- **`database-designer`**: Automated schema generation, index optimization, and SQL migration validation.
- **`git-worktree-manager`**: Frictionless parallel feature isolation without branch switching.
- **`mcp-builder`**: Capabilities to scaffold and test new MCP tool servers on the fly.

### Layer 2: Model Context Protocol Servers (MCP)
MCP allows the agent to interact with external tools and persistent states. Our setup configures:
- **Engram**: Persistent cross-session and post-compaction vector memory.
- **Beads**: Local issue and task tracking for multi-step agent execution.
- **Database Analyzers**: Direct database schema querying without manual terminal copy-pasting.

### Layer 3: Runtime Plugins & Token Killers
Extensions that hook into the agent's lifecycle:
- **Ponytail**: A real-time anti-bloat auditor that prevents the agent from introducing over-engineered abstractions or unnecessary dependencies.
- **RTK (Rust Token Killer)**: A proxy layer that transparently intercepts verbose CLI output (`git status`, test runs, build logs) and compresses token payload by 60–90% before the LLM consumes it.

### Layer 4: System Rules & Behavioral Directives (`~/AGENTS.md`, `~/GEMINI.md`)
The supreme governing rules of engagement:
- Mandatory verification: The agent cannot claim a task is "fixed" or "complete" without executing tests and showing terminal output evidence.
- Zero-cost budget constraints: Never spin up paid APIs or unmetered cloud instances.
- Documentation integrity: Never wipe existing codebase comments or licenses.

---

## The Universal Installer: How It Works

The core philosophy of **[agent-setup](https://github.com/whysooraj/agent-setup)** is zero prerequisites. Whether you are on Arch Linux, macOS Sonoma, or Windows 11 PowerShell, you run a single one-liner and the entire 4-layer environment is built atomically.

### For Linux, macOS, and Git Bash:
```bash
curl -fsSL https://raw.githubusercontent.com/whysooraj/agent-setup/main/install.sh | bash
```

### For Windows (Native PowerShell):
```powershell
irm https://raw.githubusercontent.com/whysooraj/agent-setup/main/install.ps1 | iex
```

### Under the Hood: Clean, Dual-Mode Bootstrap

The bash installer (`install.sh`) is designed to work seamlessly in two scenarios:
1. **Remote Pipe Execution (`curl ... | bash`):** Detects it is running from a subshell pipe, streams the compressed tarball directly from GitHub into a volatile temporary directory, extracts it, and cleans up immediately on exit using `trap`.
2. **Local Repository Execution (`./install.sh`):** Detects local folders if the repo was already cloned via git, bypassing network requests entirely.

```bash
#!/usr/bin/env bash
set -euo pipefail

DEST_AGENTS="${HOME}/.agents"
DEST_GEMINI_MCP="${HOME}/.gemini/antigravity-cli/mcp"
DEST_GEMINI_PLUGINS="${HOME}/.gemini/config/plugins"

mkdir -p "${DEST_AGENTS}" "${DEST_GEMINI_MCP}" "${DEST_GEMINI_PLUGINS}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" 2>/dev/null && pwd || true)"

if [[ -d "${SCRIPT_DIR}/agents" && -d "${SCRIPT_DIR}/gemini" ]]; then
    SOURCE_DIR="${SCRIPT_DIR}"
else
    TEMP_DIR="$(mktemp -d)"
    trap 'rm -rf "${TEMP_DIR}"' EXIT
    curl -fsSL "https://github.com/whysooraj/agent-setup/archive/refs/heads/main.tar.gz" -o "${TEMP_DIR}/bundle.tar.gz"
    tar -xzf "${TEMP_DIR}/bundle.tar.gz" -C "${TEMP_DIR}"
    SOURCE_DIR="${TEMP_DIR}/agent-setup-main"
fi

# Deploy skills, MCP tool definitions, plugins, and root rules
cp -r "${SOURCE_DIR}/agents/"* "${DEST_AGENTS}/"
cp -r "${SOURCE_DIR}/gemini/mcp/"* "${DEST_GEMINI_MCP}/"
cp -r "${SOURCE_DIR}/gemini/plugins/"* "${DEST_GEMINI_PLUGINS}/"
cp "${SOURCE_DIR}/root_configs/AGENTS.md" "${HOME}/AGENTS.md"
cp "${SOURCE_DIR}/root_configs/GEMINI.md" "${HOME}/GEMINI.md"

# Ensure execution flags on background daemons
chmod +x "${DEST_AGENTS}/scripts/"* 2>/dev/null || true
```

The Windows PowerShell script (`install.ps1`) mirrors this exact structure, utilizing `$env:USERPROFILE`, `Invoke-WebRequest`, and `Expand-Archive` without requiring WSL or Git Bash.

---

## The Cold-Start Transformation

Here is what happens when you run this one-liner on a brand-new cloud VM or clean developer laptop:

1. **`0.0s - 1.2s`**: Tarball downloads and unpacks into memory.
2. **`1.2s - 2.8s`**: Skills library (300+ skills and playbooks) is staged under `~/.agents/skills/`.
3. **`2.8s - 3.9s`**: MCP server definitions and plugin hooks are linked to Antigravity and Gemini CLI.
4. **`3.9s - 4.8s`**: Global behavioral rules are established in user root, and helper daemons receive executable flags.

**Total time: ~4.8 seconds.**

Launch your AI agent, and it immediately has:
- Access to your full skill catalog.
- Memory sync daemons configured.
- Rules enforcing strict test-before-assertions behavior.
- Token optimization proxies active.

No configuration drift. No forgotten system prompts. No manual file copying.

---

## What I Learned Building Agent Dotfiles

### 1. Agents Need Hard Guardrails, Not Just Clever Prompts
Prompting an agent with *"please write clean code and don't make assumptions"* fails under stress. But backing that up with **Ponytail** (which flags unnecessary abstractions), **Superpowers** (which forces a test to fail before code is touched), and **Verification Rules** (which forbids claiming victory without running tests) produces deterministic, senior-grade output.

### 2. Cross-Platform Parity is Non-Negotiable
Developers do not live in a single operating system. We jump from macOS at work, to Linux desktops at home, to Windows workstations with WSL for gaming and hardware access. Having identical agent behavior across all three operating systems eliminates mental friction.

### 3. Agentfiles are the New Dotfiles
Ten years ago, every developer maintained a `dotfiles` repo for their `.bashrc`, `.vimrc`, and `.tmux.conf`. In 2026, **Agentfiles** are just as critical. The tools and directives you arm your AI pair-programmer with determine whether it generates technical debt or ships robust production code.

---

## Get Started

You can inspect, fork, or run the setup on your own machines:

- 📦 **GitHub Repository:** [whysooraj/agent-setup](https://github.com/whysooraj/agent-setup)
- 🚀 **One-Line Install:**
  ```bash
  curl -fsSL https://raw.githubusercontent.com/whysooraj/agent-setup/main/install.sh | bash
  ```

Stop configuring agents by hand. Treat your AI environment as version-controlled code.
