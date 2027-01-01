---
layout: default
title: Research & Tools
description: "Research on visual event perception and infant development, with tools for eye tracking and EEG analysis."
permalink: /research/
---

{%- assign research_posts = site.posts | where: "section", "research" -%}

<div class="section-page">
  <header class="section-page-header">
    <p class="hero-kicker">Linguistics · Cognitive Science · Computational Methods</p>
    <h1 class="section-page-title">Research &amp; Tools</h1>
  </header>

  <div class="research-list">
    {%- for post in research_posts -%}
      {% include project_card.html post=post variant="research" %}
    {%- endfor -%}
  </div>
</div>
