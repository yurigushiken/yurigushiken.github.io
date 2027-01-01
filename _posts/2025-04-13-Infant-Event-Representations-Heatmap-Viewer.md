---
layout: post
carousel: true
title: "Infant Event Representations Heatmap Viewer"
date: 2025-04-13 10:00:00 -0400
period: "2025"
section: research
categories: research tools visualization lcn-lab
permalink: /research/heatmap-viewer/
venue: "LCN Lab · Web Analysis Tool"
tag_label: "Visualization · Tool"
thumbnail: /media/2025-04-13%20overlay-gif%20Recording%202025-04-13%20200426_1.gif
description: "Side-by-side heatmaps show where infants of different ages and adults look as they watch the same scene."
featured: true
---

<div class="project-summary">
  <div class="summary-meta-grid">
    <div><span class="meta-label">Lab</span><span class="meta-value">Language and Cognitive Neuroscience Lab (Teachers College, Columbia University)</span></div>
    <div><span class="meta-label">Purpose</span><span class="meta-value">Simultaneous visualization of age-stratified eye-tracking heatmaps overlaid on dynamic event stimuli</span></div>
    <div><span class="meta-label">Earlier Prototype</span><span class="meta-value"><a href="#version-history">LCN Multi-Video Synchronization Tool</a> (frame stepping at 1/30 second)</span></div>
  </div>
</div>

## Overview

We built a viewer that layers gaze patterns over videos of people interacting. It lets us compare where infants of different ages and adults look at the same moment in a scene.

Inspired by Universal Design for Learning (UDL) principles emphasizing multiple means of representation, the tool turns dense eye-tracking coordinates into intuitive visual comparisons while keeping participant data private.

---

## Interface & Age-Group Heatmaps

We developed the viewer for our study of how infants represent events, a follow-up to Gordon (2003).

<div class="swiper heatmapSwiper2 media-swiper">
  <div class="swiper-wrapper">
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/2025-04-13%20overlay-gif%20Recording%202025-04-13%20200426_1.gif" alt="Heatmap Overlay Viewer desktop interface">
        <p class="media-caption">Desktop view (recording shown in place of the live app to protect participant data privacy).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/2025-04-13%20overlay-gif20250413_200549.gif" alt="Heatmap Overlay Viewer smartphone view">
        <p class="media-caption">Responsive mobile view.</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/lcn-heatmap-gwo-adult-man.png" alt="Adult Heatmap (AOI: man)">
        <p class="media-caption">Adult Heatmap (AOI: man).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/lcn-heatmap-gwo-7months-man.png" alt="7 Months Heatmap (AOI: man)">
        <p class="media-caption">7 Months Heatmap (AOI: man).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/lcn-heatmap-gwo-eight-man.png" alt="8 Months Heatmap (AOI: man)">
        <p class="media-caption">8 Months Heatmap (AOI: man).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/lcn-heatmap-gwo-nine-man.png" alt="9 Months Heatmap (AOI: man)">
        <p class="media-caption">9 Months Heatmap (AOI: man).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/lcn-heatmap-gwo-ten-man.png" alt="10 Months Heatmap (AOI: man)">
        <p class="media-caption">10 Months Heatmap (AOI: man).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/lcn-heatmap-gwo-eleven-man.png" alt="11 Months Heatmap (AOI: man)">
        <p class="media-caption">11 Months Heatmap (AOI: man).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/lcn-heatmap-gwo-all-heat-man.png" alt="All Infants Heatmap (AOI: man)">
        <p class="media-caption">All Infants Aggregate Heatmap (AOI: man).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/lcn-heatmap-gwo-all-man.png" alt="All Participants Heatmap (AOI: man)">
        <p class="media-caption">All Participants Aggregate Heatmap (AOI: man).</p>
      </div>
    </div>
  </div>
  <div class="swiper-button-next"></div>
  <div class="swiper-button-prev"></div>
  <div class="swiper-pagination"></div>
</div>

<div thumbsSlider="" class="swiper heatmapSwiper media-thumbs">
  <div class="swiper-wrapper">
    <div class="swiper-slide"><img src="/media/2025-04-13%20overlay-gif%20Recording%202025-04-13%20200426_1.gif" alt="Desktop thumb"></div>
    <div class="swiper-slide"><img src="/media/2025-04-13%20overlay-gif20250413_200549.gif" alt="Mobile thumb"></div>
    <div class="swiper-slide"><img src="/media/lcn-heatmap-gwo-adult-man.png" alt="Adult thumb"></div>
    <div class="swiper-slide"><img src="/media/lcn-heatmap-gwo-7months-man.png" alt="7m thumb"></div>
    <div class="swiper-slide"><img src="/media/lcn-heatmap-gwo-eight-man.png" alt="8m thumb"></div>
    <div class="swiper-slide"><img src="/media/lcn-heatmap-gwo-nine-man.png" alt="9m thumb"></div>
    <div class="swiper-slide"><img src="/media/lcn-heatmap-gwo-ten-man.png" alt="10m thumb"></div>
    <div class="swiper-slide"><img src="/media/lcn-heatmap-gwo-eleven-man.png" alt="11m thumb"></div>
    <div class="swiper-slide"><img src="/media/lcn-heatmap-gwo-all-heat-man.png" alt="All infants thumb"></div>
    <div class="swiper-slide"><img src="/media/lcn-heatmap-gwo-all-man.png" alt="All participants thumb"></div>
  </div>
</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.Swiper) return;
    var swiperThumbs = new Swiper(".heatmapSwiper", {
      speed: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300,
      spaceBetween: 8,
      slidesPerView: 5,
      freeMode: true,
      watchSlidesProgress: true,
    });
    new Swiper(".heatmapSwiper2", {
      speed: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300,
      spaceBetween: 16,
      navigation: {
        nextEl: ".heatmapSwiper2 .swiper-button-next",
        prevEl: ".heatmapSwiper2 .swiper-button-prev",
      },
      pagination: {
        el: ".heatmapSwiper2 .swiper-pagination",
        clickable: true,
      },
      thumbs: { swiper: swiperThumbs },
      loop: true,
      keyboard: { enabled: true },
    });
  });
</script>

## Version History

- **Version 2 (Current):** Unified heatmap overlay viewer allowing direct toggle of age-group gaze distributions atop each stimulus video.
- **Version 1 (Prototype):** Earlier multi-video synchronization tool (LCN Video Comparison Tool) built with Yuexin Li supporting customizable 1×1 to 2×3 playback grids and 1/30-second frame stepping.
