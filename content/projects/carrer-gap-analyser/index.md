+++
title = "CareerCompass AI"
description = "An intelligent full-stack platform designed to analyze career skills gaps, leveraging NLP and asynchronous processing to deliver personalized learning roadmaps."
date = 2026-03-30

[taxonomies]
tags = ["Python", "Next.js", "Clerk", "NLP"]

[extra]
url = "https://github.com/whysooraj/carrer-gap-analyser"
banner = "banner.png"
+++

An intelligent full-stack platform designed to analyze career skills gaps, leveraging NLP and asynchronous processing to deliver personalized learning roadmaps.

### Why it exists
I built this for myself. Career planning is full of noise, and finding the exact missing skills between where you are and where you want to be usually means reading 50 job descriptions. I wanted an AI tool to audit my skill profile and outline the roadmap for me.

### How it works
- Utilizes NLP parser algorithms to parse resumes and identify current skills.
- Runs comparative match analysis against scraped job market profiles to identify gaps.
- Triggers asynchronous roadmapping tasks using Python queue processing.
- Handles user dashboard authentication and layouts seamlessly with **Clerk Auth** and **Next.js**.

### What happened
I was tired of wondering what skills I lacked, so I started writing a simple script to compare my resume with job specs. That script quickly ballooned into a full-stack tool. It's a project that solves a problem I actually face, and it's what I use when mapping out my own next learning curve.

### What I'd change
I'd integrate direct job application API feeds so the system can suggest active listings matching the user's newly bridged skill profile.

### Links
[GitHub](https://github.com/whysooraj/carrer-gap-analyser)
