+++
title = "Home"
insert_anchor_links = "left"
[extra]
no_header = true
scripts = ["js/home.js"]
socials = [
  { url = "https://github.com/whysooraj", name = "GitHub", icon = "https://simpleicons.org/icons/github.svg" },
  { url = "https://linkedin.com/in/whysooraj", name = "LinkedIn", icon = "https://simpleicons.org/icons/linkedin.svg" }
]
contacts = [
  { url = "mailto:contact@whysooraj.fun", name = "Email", icon = "https://simpleicons.org/icons/gmail.svg" }
]
+++

{{ retro_text(text="whysooraj", tag="h1") }}

I'm **Sooraj**, known on the internet as **whysooraj**.
I like to play games, listen to music, and code.
Currently a quantum research intern at Quantum Nexus Technologies.

---

<ul class="masonry">
  <li>
    <article>
      <h3>About Me</h3>
      <p>I'm from Vizag, India. I've always been drawn to technology and science.</p>
      <p><strong>I am {{ age() }} years old.</strong></p>
      <p>2006, what a year. September 21st — it was a Thursday. A cold night in Vizag. I was extracted successfully, eyes wide open, and my first thought was general relativity and quantum mechanics still haven't been unified — what a shame. Then I cried a lot. Wouldn't you? u_u</p>
    </article>
  </li>

  <li>
    <article>
      <h3>Hyperfixations</h3>
      <ul>
        <li>Quantum computing / physics</li>
        <li>Open source</li>
        <li>Spider-Man (both games platinumed)</li>
        <li>Clash Royale (perpetually mid-tilt)</li>
        <li>Chess (played like code — too fast, mostly winging it)</li>
        <li>Music (answer changes weekly)</li>
      </ul>
    </article>
  </li>

  <li>
    <article>
      <h3>GitHub Contributions</h3>
      {{ github_grid(username="whysooraj", color="#40c463") }}
    </article>
  </li>
</ul>

---

### Online

For me it's currently <time id="clock">00:00</time> <small>(IST)</small>.

{{ online(type="socials") }}
{{ online(type="contacts") }}
