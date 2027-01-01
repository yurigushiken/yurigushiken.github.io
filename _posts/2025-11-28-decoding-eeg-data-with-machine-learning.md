---
layout: post
title: "EEG Numerosity: Neural Decoding, RSA & Topographic Source Analysis"
date: 2025-11-28 11:00:00 -0500
period: "2025"
section: research
categories: research machine-learning eeg neuroscience lcn-lab
permalink: /research/eeg-numerosity/
venue: "LCN Lab · CNS 2025 (Boston)"
tag_label: "EEG · Machine Learning"
thumbnail: /media/eeg-imaging01.png
thumbnail_brightness: 84%
description: "Does the brain respond differently to changes in small and large quantities? I analyzed existing recordings of brain activity from 24 people who watched for changes in the number of items they saw, from one to six."
featured: true
---

<div class="project-summary">
  <div class="summary-meta-grid">
    <div><span class="meta-label">Lab</span><span class="meta-value">Language and Cognitive Neuroscience Lab (Teachers College, Columbia University)</span></div>
    <div><span class="meta-label">Venue</span><span class="meta-value">Cognitive Neuroscience Society (CNS) 2025 Annual Meeting, Boston</span></div>
    <div><span class="meta-label">Methods</span><span class="meta-value">128-channel EEG (N = 24), MNE-Python, single-trial linear decoding, RSA, ERP (N1 / P3b), LORETA source estimation</span></div>
  </div>
  <div class="action-links">
    <a class="btn-link" href="#eeg-pipeline">Analysis methods</a>
    <a class="btn-link" href="https://docs.google.com/presentation/d/1F8Xo6gHzu2mmPiA4LIeVx1f57T2R2S1dVuSJrParDTQ/edit?usp=sharing" target="_blank" rel="noopener">CNS 2025 Poster</a>
  </div>
</div>

## Overview

This project investigated the neurobehavioral basis of small versus large numerical quantity processing. We compared the **Parallel Individuation (PI)** system and the **Approximate Number System (ANS)** using 128-channel EEG and behavioral data from 24 participants performing a numerical change-detection oddball task across quantities 1 to 6 (building on [Jean Tang's foundational dissertation](https://www.proquest.com/docview/2812356028)).

Our work included two analyses and a poster presentation at CNS 2025.

1. **Single-Trial Linear Decoding & Representational Similarity Analysis (RSA)**
2. **Reproducible ERP Topographic Mapping & LORETA Source Localization**
3. **Cognitive Neuroscience Society (CNS) 2025 Poster (N1 & P3b Findings)**

---

## 1. Single-Trial Decoding & Representational Similarity Analysis (RSA)

Rather than focusing solely on trial-averaged ERPs, I used pairwise linear decoding on single-trial EEG to construct whole-epoch and time-resolved **representational dissimilarity matrices (RDMs)** across numerosities 1 to 6.

- Compares competing **PI boundary models** and **ANS ratio models** against the empirical neural geometry.
- Incorporates control models for **reaction time** and **visual pixel area**.
- Repeats core comparisons in a **no-1 control analysis** to verify effects are not driven solely by singularity.

---

## 2. EEG Processing Pipeline & Visualization Site
{: #eeg-pipeline }

To inspect ERP dynamics and anatomical source estimates across all 24 participants consistently, I built a two-stage Python pipeline (`MNE-Python`, `Pandas`, `NumPy`) and an internal GitHub Pages visualization site.

- **Datasets structured by trial type:** `eeg_all/` (all trials), `eeg_acc=1/` (correct trials only), `eeg_ds_all/`, and `eeg_ds_acc=1/` (direction-and-size subsets).
- **Stage 1 (Preprocessing & Epoching):** Integrates HAPPE-cleaned trials with 128-channel cap coordinates, outputting standardized `*-epo.fif` epochs and aligned `*_metadata.h5` behavioral tables.
- **Stage 2 (Visualization & Source Localization):** Generates subject- and group-level butterfly plots, topographic scalp maps (e.g., N1 and P1 windows), and **LORETA** source estimations mapped to MNE's `fsaverage` template.

<figure class="post-figure">
  <img src="/media/eeg_image_analysis_website.png" alt="Internal GitHub Pages visualization site for EEG Numbers Study">
  <figcaption>Internal GitHub Pages interface organizing group- and subject-level EEG plots, topomaps, and LORETA estimates.</figcaption>
</figure>

---

## 3. Conference Presentation at CNS 2025 (Boston)

At the Cognitive Neuroscience Society (CNS) 2025 annual meeting in Boston, members of the LCN Lab and I presented findings on ERP components **N1** and **P3b** during the numerical change-detection task ([view poster slides](https://docs.google.com/presentation/d/1F8Xo6gHzu2mmPiA4LIeVx1f57T2R2S1dVuSJrParDTQ/edit?usp=sharing)).

<div class="two-col-gallery">
  <figure class="post-figure">
    <img src="/media/2025-04-01%20CNS%20-%20Screenshot%202025-04-13%20172743.png" alt="CNS 2025 Poster Preview">
    <figcaption>CNS 2025, Boston. Poster preview.</figcaption>
  </figure>
  <figure class="post-figure">
    <img src="/media/2025-04-01%2020250401_080827-2.jpg" alt="Presenting EEG numerosity poster at CNS 2025">
    <figcaption>Presenting our numerical cognition poster at CNS 2025.</figcaption>
  </figure>
</div>
