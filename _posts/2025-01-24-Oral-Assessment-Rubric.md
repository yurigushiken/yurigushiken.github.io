---
layout: post
title: "Oral Assessment Rubric for Elementary Coding"
date: 2025-01-24 09:00:00 -0400
period: "2025"
section: teaching
categories: teaching instruction
permalink: /teaching/oral-assessment-rubric/
venue: "K-12 Placement · Grade 3 Turtle Art"
tag_label: "Oral Assessment"
thumbnail: /media/oa-02.png
description: "How can one tell whether a third grader understands the code they wrote? I designed a rubric for an oral assessment of Turtle Art projects and analyzed the class results in R."
turtle_example: true
---

## Why ask students to talk through their code?

As AI became more widely available, I wondered how much a student's submitted work could tell me about a student’s thinking. I wanted to hear how students worked through their assignments. For some students, it’s easier to explain an idea aloud than in writing.

At the end of our third grade Turtle Art unit, my cooperating teacher and I sat down with students one at a time. We showed them a few blocks of code and asked them to predict what the turtle would draw. Then we could ask how they knew.

## Try one of our questions

The turtle moves forward 60 steps, then turns right 120 degrees. It does this three times. Before you trace its path, picture where it will end up.

{% include turtle-example.html %}

## What I listened for

Naming the triangle was just the first part. We asked students to imagine what would happen if a second block spun the triangle around a point three times. Could they explain how the blocks would produce that pattern?

<ol class="turtle-rubric" reversed>
  <li><strong>Independent explanation</strong> The student identified the triangle, predicted three triangles arranged in a circle, and explained how the code produced the pattern.</li>
  <li><strong>With a prompt</strong> A follow-up question helped the student identify the triangle and predict the pattern.</li>
  <li><strong>Step by step</strong> The student needed help tracing the first triangle and a demonstration to picture the pattern.</li>
</ol>

## What I’d teach next

When I analyzed the results in R, one contrast stood out. Most students could recognize basic shapes. Figuring out how to fix an incorrect turn angle was much harder.

I’d start the next lesson with two versions of the same program. One turns 120 degrees, the other 90. Both take three equal steps. Why does only one path close? That question gives students a reason to explain what each turn does.

<details>
  <summary>Readings on oral assessment</summary>
  <p>Joughin, G. (1998). Dimensions of oral assessment. <em>Assessment &amp; Evaluation in Higher Education, 23</em>(4), 367-378.</p>
  <p>Joughin, G. (2010). <em>A short guide to oral assessment.</em> Leeds Metropolitan University &amp; University of Wollongong.</p>
</details>
