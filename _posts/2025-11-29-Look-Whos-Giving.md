---
layout: post
title: "Look Who's Giving: Infant Event Parsing of Give & Show Events"
date: 2025-11-29 10:00:00 -0500
period: "2025-2026"
section: research
categories: research development eye-tracking lcn-lab
permalink: /research/infant-event-parsing/
venue: "LCN Lab · CDS 2026 (Montreal)"
tag_label: "Developmental · Eye-Tracking"
thumbnail: /media/infant_eye-tracking_v2.jpg
guided_replay: true
description: "When someone gives a toy to another person, where do infants look? We compared how infants aged 7 to 11 months moved their eyes between faces, bodies and the toy when someone gave it or simply showed it."
featured: true
---

<div class="project-summary">
  <div class="summary-meta-grid">
    <div><span class="meta-label">Lab</span><span class="meta-value">Language and Cognitive Neuroscience Lab (Teachers College, Columbia University)</span></div>
    <div><span class="meta-label">Venue</span><span class="meta-value">Cognitive Development Society (CDS) 2026 Poster (Montreal)</span></div>
    <div><span class="meta-label">Methods</span><span class="meta-value">Eye tracking with infants aged 7 to 11 months and adults, gaze-transition analysis, <a href="/research/eye-track-ml/">Eye-Track ML</a> AOI coding</span></div>
  </div>
  <div class="action-links">
    <a class="btn-link" href="/media/CDS-poster.pdf" target="_blank" rel="noopener">CDS 2026 Poster (PDF)</a>
    <a class="btn-link" href="https://docs.google.com/document/d/1z3gO30xdPWrcsX5qYWvljeWNdxxwHL-vcqHfk6ucMcI/edit?tab=t.0" target="_blank" rel="noopener">CDS 2026 Abstract</a>
  </div>
</div>

## Overview

How do infants begin to understand who does what to whom, even before they can describe these events in words? When one person gives another person a toy, what do infants pay attention to? Does this change when the person shows the toy instead?

Using eye-tracking data from infants aged 7 to 11 months and adults processed through our [Eye-Track ML](/research/eye-track-ml/) computer-vision pipeline, we quantified frame-by-frame gaze transitions between **faces**, **bodies**, and the **toy** during **GIVE** and **SHOW** videos:

- **Younger infants (7 months)** prioritized **Toy ↔ Body** transitions, closely tracking the physical motion path of the object.
- **Older infants (10 to 11 months) and adults** shifted toward **Face ↔ Toy** and **Face ↔ Face** transitions, linking social agents with the transferred object.
- **Give vs. Show asymmetry:** For **GIVE**, infants approach adult-like Face ↔ Face gaze patterns by 10 to 11 months. For **SHOW**, which involves inferring communicative intent, infants do not reach adult levels by 11 months.
- **Inverted controls:** Turning the videos upside down eliminated this developmental shift, indicating semantic event parsing rather than low-level visual salience.

Taken together, these findings trace a developmental transition from tracking object physics to constructing relational event structures that support verb learning.

---

## Eye-Tracking Visualizations

{% include guided-replay.html %}

---

## Related Tools

- **Automated AOI Coding Pipeline:** [Eye-Track ML](/research/eye-track-ml/) (YOLOv11 + SAM2.1 workflow developed for this dataset).
- **Interactive Gaze Inspection:** [Infant Event Representations Heatmap Viewer](/research/heatmap-viewer/).
