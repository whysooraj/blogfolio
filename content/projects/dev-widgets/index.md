+++
title = "dev-widgets"
description = "Minimal, functional Android home-screen widgets built with Jetpack Glance and Material 3: Summer 2027 Internship Radar, LeetCode Daily, GitHub Pulse, Hacker News, RSS, and Project Idea Keeper."
date = 2026-12-16

[taxonomies]
tags = ["Android", "Kotlin", "Jetpack Glance", "Widgets", "Open Source"]

[extra]
url = "https://github.com/whysooraj/dev-widgets"
banner = "banner.png"
+++

Minimal, functional Android home-screen widgets built with Jetpack Glance and Material 3.

### Included Widgets
- **Summer 2027 Internship Radar**: Streams `SimplifyJobs/Summer2027-Internships` (`listings.json`) via `android.util.JsonReader` without loading the full JSON array into memory, showing active role counts, category filters, and tap-to-apply rows.
- **LeetCode Daily & Contest**: Fetches the daily coding challenge via LeetCode GraphQL with difficulty badge, optional user streak/solved count, and next Weekly Contest countdown.
- **GitHub Pulse**: Renders a 28-day contribution dot-matrix, today count, current streak, and yearly total.
- **Hacker News Top**: Displays top stories with point counts and domains.
- **RSS Feed Viewer**: Parses RSS 2.0 and Atom feeds via `XmlPullParser` with a configurable feed URL.
- **Project Idea Keeper**: Local quick-capture widget with a `+ New` dialog activity and tap-to-checkoff state.

### Links
- [GitHub](https://github.com/whysooraj/dev-widgets)
- [APK Builds (GitHub Actions)](https://github.com/whysooraj/dev-widgets/actions)
