---
layout: default
title: Teaching
description: "Guest lectures, classroom machine learning lessons, oral assessment and educational technology projects."
permalink: /teaching/
---

{%- assign teaching_posts = site.posts | where: "section", "teaching" -%}

<div class="section-page">
  <header class="section-page-header">
    <p class="hero-kicker">Graduate Methods · K-12 Computer Science · Instructional Design</p>
    <h1 class="section-page-title">Teaching</h1>
    <p class="section-page-lead">
      I teach students how to build and test models, explain their code, and use eye tracking to study behavior. These projects range from elementary school lessons to a graduate guest lecture.
    </p>
  </header>

  <div class="compact-grid">
    {%- for post in teaching_posts -%}
      {% include project_card.html post=post variant="compact" %}
    {%- endfor -%}
  </div>
</div>
