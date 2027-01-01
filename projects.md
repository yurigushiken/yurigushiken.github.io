---
layout: default
title: Selected Projects & Writing
description: "Selected work on Thai grammar and language learning, cognition and AI, interactive image generation and 3D mapping."
permalink: /projects/
---

{%- assign project_posts = site.posts | where: "section", "projects" -%}

<div class="section-page">
  <header class="section-page-header">
    <p class="hero-kicker">Essays · Language Study · Interactive Systems</p>
    <h1 class="section-page-title">Selected Projects &amp; Writing</h1>
    <p class="section-page-lead">
      A course paper on Thai grammar, an essay on how we talk to AI, a long-running experiment in learning Thai, and two projects that turn movement and maps into images.
    </p>
  </header>

  <div class="compact-grid">
    {%- for post in project_posts -%}
      {% include project_card.html post=post variant="secondary" %}
    {%- endfor -%}
  </div>
</div>
