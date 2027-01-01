---
layout: post
carousel: true
title: "Eye-Track ML: Automated Computer-Vision Coding for Eye-Tracking Videos"
date: 2025-01-04 12:00:00 -0500
period: "2025"
section: research
categories: research tools automation lcn-lab
permalink: /research/eye-track-ml/
venue: "LCN Lab · Columbia AI Summit & Data Science Day 2025"
tag_label: "Computer Vision · Tool"
thumbnail: /media/infant_event-representations-original-video-gif.gif
description: "A computer vision pipeline that automates the analysis of eye-tracking videos, identifying what infants look at frame by frame using object detection, segmentation, and rule-based verification."
featured: true
---

<div class="project-summary">
  <div class="summary-meta-grid">
    <div><span class="meta-label">Developers</span><span class="meta-value">Mischa Gushiken &amp; Yuexin Li · Language and Cognitive Neuroscience Lab</span></div>
    <div><span class="meta-label">Evaluation results</span><span class="meta-value">100% event classification accuracy after rule-based verification · 94.24% object labeling accuracy with 10 px mask dilation</span></div>
    <div><span class="meta-label">Poster authors</span><span class="meta-value">Mischa Gushiken, Yuexin Li, Jean Ee Tang, Peter Gordon</span></div>
    <div><span class="meta-label">Presentations</span><span class="meta-value">Columbia AI Summit (Mar 2025) · Columbia Data Science Day (Apr 2025) · <a href="/teaching/guest-lecture-bbsn-5022/">BBSN 5022 Guest Lecture</a></span></div>
  </div>
  <div class="action-links">
    <a class="btn-link" href="/media/poster-eye-track-ml.pdf" target="_blank" rel="noopener">Download Poster (PDF)</a>
    <a class="btn-link" href="/research/infant-event-parsing/">Infant Event Parsing Study</a>
  </div>
</div>

## Overview

Our lab's [Infant Event Representations study](/research/infant-event-parsing/) produced 72 eye-tracking videos covering more than six hours and 600,000 frames. Coding the areas of interest (AOIs) by hand in ELAN or Datavyu would have taken hundreds of hours.

My lab partner, Yuexin Li, and I developed **Eye-Track ML**, a multi-stage computer-vision and rule-verified pipeline combining **YOLOv11** (object detection and event classification) with **SAM2.1** (pixel-accurate segmentation masks). The pipeline creates participant CSV files and annotated videos for human review.

On the evaluation data, our system classified events correctly **99.18%** of the time. That rose to **100%** after the system checked its predictions against a set of rules. It labeled objects correctly **94.24%** of the time when we expanded each object outline by 10 pixels. Human reviewers corrected about **6%** of all data points.

---

## Visual Outputs & Conference Presentations

<div class="swiper eyetrackSwiper media-swiper">
  <div class="swiper-wrapper">
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/infant_event-representations-original-video-gif.gif" alt="Original infant eye-tracking video">
        <p class="media-caption">Input: original eye-tracking video (<a href="https://youtu.be/45lbqvLpGYQ" target="_blank" rel="noopener">watch original on YouTube</a>).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/infant_event-representations-v2-gif.gif" alt="Annotated Eye-Track ML output visualization">
        <p class="media-caption">Output: annotated frame-by-frame AOI &amp; event visualization (<a href="https://youtu.be/M90Rbu8EGZc" target="_blank" rel="noopener">watch annotated video on YouTube</a>).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/infant_eye-tracking_datasheet.png" alt="Generated participant eye-tracking datasheet CSV">
        <p class="media-caption">Output: analysis-ready participant CSV datasheet (1 of 72).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/poster-eye-track-ml.jpg" alt="Eye-Track ML Conference Poster">
        <p class="media-caption">Eye-Track ML poster (<a href="/media/poster-eye-track-ml.pdf" target="_blank" rel="noopener">Download PDF</a>).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/columbiaAIsummeit-20250304_133837.jpg" alt="Presenting Eye-Track ML at Columbia AI Summit">
        <p class="media-caption">Presenting Eye-Track ML at the Columbia AI Summit (March 2025).</p>
      </div>
    </div>
    <div class="swiper-slide">
      <div class="media-slide-card">
        <img src="/media/2025-04-02%2020250402_142105.jpg" alt="Yuexin Li presenting Eye-Track ML at Columbia Data Science Day">
        <p class="media-caption">Yuexin Li presenting Eye-Track ML at Columbia Data Science Day (April 2025).</p>
      </div>
    </div>
  </div>
  <div class="swiper-button-next"></div>
  <div class="swiper-button-prev"></div>
  <div class="swiper-pagination"></div>
</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.Swiper) return;
    new Swiper(".eyetrackSwiper", {
      speed: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300,
      spaceBetween: 16,
      navigation: {
        nextEl: ".eyetrackSwiper .swiper-button-next",
        prevEl: ".eyetrackSwiper .swiper-button-prev",
      },
      pagination: {
        el: ".eyetrackSwiper .swiper-pagination",
        clickable: true,
      },
      loop: true,
      keyboard: { enabled: true },
    });
  });
</script>

---

## Pipeline Architecture (9-Stage Workflow)

1. **`0_1024resizer.py` · Video Preprocessing:** Extracts frames from `.avi` recordings with `ffmpeg` and pads them to a uniform 1024×1024 resolution.
2. **`1_inference_restore.py` · Detection & Segmentation:** Runs YOLOv11 bounding-box detection (gaze dot, toys, faces, hands, bodies) refined with SAM2.1 segmentation masks, saving structured JSON and annotated inspection frames.
3. **`2_video_classify.py` · Event Classification:** Classifies every frame into high-level experimental event segments (`detections_summary.csv`).
4. **`3_correct_event_labels.py` · Rule-Based Event Refinement:** Enforces temporal coherence across trials and chapters (approach, interaction, departure), outputting `detections_summary_corrected.csv`.
5. **`4_content_checker.py` · Integrity Verification:** Audits frame counts across resized frames, detection JSONs, and classification outputs to guarantee zero dropped frames.
6. **`5_datasheet.py` · Frame-by-Frame Gaze Overlap:** Computes mask overlap between the gaze indicator ("blue dot") and segmented scene objects to produce per-frame *What* / *Where* tables.
7. **`6_consolidation.py` · Unified Participant Dataset:** Merges frame-level AOI datasheets with event classifications and participant metadata (infant/adult, age group).
8. **`7_csv_correction.py` · Targeted Corrections:** Applies verified rules for known recurring edge-case mislabels prior to statistical modeling.
9. **`8_movie.py` · Annotated Verification Video:** Renders an MP4 overlaying gaze masks, AOI labels, event state, and frame index for rapid human verification.

---

## Presentations & Teaching

- **Columbia AI Summit** (March 4, 2025) · Poster presentation ([Download PDF](/media/poster-eye-track-ml.pdf)).
- **Guest Lecture, BBSN 5022** (March 11, 2025) · Invited methods talk on automated eye-tracking analysis in Dr. Jean Tang-Lonardo's course ([View lecture details](/teaching/guest-lecture-bbsn-5022/)).
- **Columbia Data Science Day** (April 2, 2025) · Poster showcase presented with Yuexin Li.
