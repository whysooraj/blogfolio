+++
title = "Home"
insert_anchor_links = "left"
[extra]
no_header = true
scripts = ["js/home.js"]
socials = [
  { url = "https://github.com/whysooraj", name = "GitHub", icon = "https://unpkg.com/simple-icons@13.0.0/icons/github.svg" },
  { url = "https://linkedin.com/in/whysooraj", name = "LinkedIn", icon = "https://unpkg.com/simple-icons@13.0.0/icons/linkedin.svg" }
]
contacts = [
  { url = "mailto:whysooraj.official@gmail.com", name = "Email", icon = "https://unpkg.com/simple-icons@13.0.0/icons/gmail.svg" }
]
+++

<div class="hero-wrapper snap-section">
<div class="hero-container">
<div class="hero-content">

{{ retro_text(text=["w","h","y","s","o","o","r","a","j"], tag="h1") }}

I'm **Sooraj**, known on the Internet as **whysooraj**.

Looking for SWE and AI roles, technologist and developer.
I create software, simulate physics, and build tools.

</div>

{{ retro_avatar(src="images/avatar.jpg", alt="whysooraj Avatar", size="180px", rotation="-6deg", border="#D10028") }}

</div>
</div>

<div class="scroll-indicator" onclick="document.getElementById('about-me').scrollIntoView({behavior: 'smooth'})">
{{ axie_icon() }}
{{ arrow_note(target="about-me", text="Pssst... There's more.", start_dir="right", end_dir="top", color="accent") }}
</div>

---

<div id="about-me" class="portfolio-grid">
<div class="portfolio-column">
<article>
<img src="/images/banner_nebula.jpg" alt="Space Nebula Banner">
<h3>About Me</h3>
<p>I'm from Vizag, India. I've always been drawn to technology and science.</p>
<p><strong>I am {{ age() }} years old.</strong></p>
<p>2006, what a year. September 21st — it was a Thursday. A cold night in Vizag. I was extracted successfully, eyes wide open, and my first thought was general relativity and quantum mechanics still haven't been unified — what a shame. Then I cried a lot. Wouldn't you? u_u</p>
</article>

<article class="fancy-list">
<h3>✨ Hyperfixations:</h3>
<ul>
<li>Quantum computing / physics</li>
<li>Open source</li>
<li>Spider-Man (both games platinumed)</li>
<li>Clash Royale (perpetually mid-tilt)</li>
<li>Chess (played like code — too fast, mostly winging it)</li>
<li>Music (answer changes weekly)</li>
</ul>
</article>
</div>

<div class="portfolio-column">
<article>
<div id="mini-desktop">
<div class="desktop-icons">
<div class="desktop-icon" data-window="bio-window">
<div class="icon-sprite bio-icon">📝</div>
<span>bio.txt</span>
</div>
<div class="desktop-icon" data-window="qsim-window">
<div class="icon-sprite qsim-icon">⚛️</div>
<span>q-sim.exe</span>
</div>
<div class="desktop-icon" data-window="clicker-window">
<div class="icon-sprite clicker-icon">🎮</div>
<span>game.exe</span>
</div>
</div>

<div class="desktop-window" id="bio-window" style="left: 45px; top: 15px; display: none;">
<div class="window-titlebar">
<span>bio.txt - Notepad</span>
<div class="window-controls">
<button class="close-btn">×</button>
</div>
</div>
<div class="window-body">
<p>Hello! I am Sooraj.</p>
<p>Looking for SWE and AI roles — I love building web apps, playing games, and engineering AI tools.</p>
<p>Type of guy to spend 3 hours automating a 5-second task.</p>
</div>
</div>

<div class="desktop-window" id="qsim-window" style="left: 55px; top: 35px; display: none;">
<div class="window-titlebar">
<span>Quantum Simulator 1.0</span>
<div class="window-controls">
<button class="close-btn">×</button>
</div>
</div>
<div class="window-body">
<p>Qubit State:</p>
<div style="font-weight: bold; text-align: center; margin: 10px 0; font-size: 1.1rem;" id="qubit-state">|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩</div>
<div style="display: flex; gap: 5px; justify-content: center;">
<button id="btn-measure" style="padding: 2px 8px; font-family: monospace; font-size: 0.7rem; cursor: pointer;">Measure Qubit</button>
<button id="btn-reset" style="padding: 2px 8px; font-family: monospace; font-size: 0.7rem; cursor: pointer;">Superposition</button>
</div>
<div id="measure-result" style="text-align: center; margin-top: 10px; font-weight: bold; color: #000080;"></div>
</div>
</div>

<div class="desktop-window" id="clicker-window" style="left: 65px; top: 55px; display: none;">
<div class="window-titlebar">
<span>Quantum Clicker</span>
<div class="window-controls">
<button class="close-btn">×</button>
</div>
</div>
<div class="window-body" style="text-align: center;">
<p>Coherence Score: <span id="coherence-score" style="font-weight: bold;">0</span>%</p>
<button id="btn-cohere" style="padding: 4px 10px; font-family: monospace; font-size: 0.75rem; cursor: pointer; margin: 5px 0;">Pulse Laser</button>
<p style="font-size: 0.65rem; color: #666;" id="cohere-status">Keep coherence high!</p>
</div>
</div>

<div class="desktop-taskbar">
<button class="start-button">
<span style="font-size: 0.85rem;">💻</span> Start
</button>
<div class="taskbar-clock" id="taskbar-time">00:00</div>
</div>
</div>

<h3>👾 Research & Interfacing</h3>
<p>My interest in technology and nature drives me to build projects that bridge the gaps between classical computing, quantum simulation, and code.</p>
<p>I honestly enjoy coding, solving problems, and debugging edge cases. It's like a puzzle I get to solve every day, and I love seeing ideas come to life through code.</p>
</article>

<article>
<h3>GitHub Contributions</h3>
{{ github_grid(username="whysooraj", color="#40c463") }}
</article>
</div>
</div>

---

### 📝 Read the blogs here

Articles, technical write-ups, and engineering notes on System 1 AI decision engines, universal agent setups, and quantum computing experiments:

- **[Building an Instant Sub-35ms Local File Organizer with Laya Engine](/blog/building-sub-35ms-laya-file-organizer/)** — Zero-cloud local file triage without LLM latency or token costs.
- **[Zero-Drift AI: Bootstrapping a Universal Agent Environment in 5 Seconds](/blog/zero-drift-universal-agent-setup/)** — Taming agent drift across Linux, macOS, and Windows with a one-line setup.
- **[Why I'm Ditching LLMs for System 1 Decision Engines](/blog/why-im-ditching-llm-classifiers-for-laya/)** — Non-autoregressive classification with Jev & Laya.
- **[VibeThinker-3B: Reasoning vs Agency](/blog/vibethinker-3b-reasoning-vs-agency/)** — Benchmarking compact reasoning models.

<div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem; margin-bottom: 1.5rem;">
  <a class="link" href="/blog/" style="padding: 0.35rem 0.85rem; border: 1px solid var(--accent-color); border-radius: 999px; text-decoration: none; font-size: 0.85rem; font-weight: 600;">📖 All Blog Posts &rarr;</a>
  <a class="link" href="/projects/" style="padding: 0.35rem 0.85rem; border: 1px solid var(--accent-color); border-radius: 999px; text-decoration: none; font-size: 0.85rem; font-weight: 600;">🚀 Projects</a>
  <a class="link" href="/nanolog/" style="padding: 0.35rem 0.85rem; border: 1px solid var(--accent-color); border-radius: 999px; text-decoration: none; font-size: 0.85rem; font-weight: 600;">⚡ Nanolog</a>
</div>

---

### Online

For me it's currently <time id="clock">00:00</time> <small>(IST)</small>.

{{ online(type="socials") }}
{{ online(type="contacts") }}
