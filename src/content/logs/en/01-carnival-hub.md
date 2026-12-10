---
slug: carnival-hub
order: 1
logNumber: "LOG #01"
featured: false
company: "TCS · Carnival"
period: "06/2017 – 09/2020"
location: "Montevideo"
readTime: "5 min read"
title: "Shipping Carnival HUB to 5M+ Cruise Guests"
excerpt: "What I learned as the primary developer on Carnival Cruise Line’s Android app—keeping a 4.6-star rating across 183K+ Google Play reviews."
quickNoteLead: "Under the hood:"
quickNote: "We paired a solid native Android shell with hybrid Ionic modules and Java/C# REST APIs built across distributed teams."
image: "/images/hero_bitacora.jpg"
imageAlt: "Illustration of an engineering compass and global mobile systems"
figureCaption: "FIG 01 · NATIVE ANDROID HOST + HYBRID IONIC FEATURE MODULES"
figureMetric: "5M+ INSTALLS"
tags: ["Android", "Ionic", "Enterprise APIs"]
schematicId: "carnival-hub"
guardrailsHeading: "2. Choices That Kept the App Solid at Sea"
guardrails:
  - badge: "DECISION 01"
    title: "A Solid Native Shell"
    description: "Built the native Android wrapper so it handled lifecycle stability, device hardware, and predictable behavior across all kinds of guest phones."
  - badge: "DECISION 02"
    title: "Hybrid Ionic Modules"
    description: "Hosted modular Ionic screens inside the native shell so different teams could ship onboard features without stepping on each other."
  - badge: "DECISION 03"
    title: "Backends That Hold Up"
    description: "Built full-stack web apps and REST APIs in Java, C#, React, and Angular for consulting clients across time zones."
  - badge: "DECISION 04"
    title: "Holding the Quality Bar"
    description: "Kept production quality tight across international consulting teams—earning a 4.6-star rating across 183K+ Google Play reviews."
specBlock:
  filename: "HOST-BRIDGE-SPEC.JSON"
  badge: "MOBILE ARCHITECTURE"
  code: |
    {
      "host": "Native Android Wrapper",
      "modules": ["Native Core", "Hybrid Ionic Feature Modules"],
      "backends": ["Java RESTful APIs", "C# Enterprise Services"],
      "scale": "5M+ installs · 4.6★ (183K+ Google Play reviews)"
    }
outcomes:
  - value: "5M+"
    label: "Google Play installs"
    accent: "primary"
  - value: "4.6 ★"
    label: "Google Play rating"
    accent: "primary"
  - value: "183K+"
    label: "Guest reviews"
    accent: "tertiary"
---

## 1. Building for Millions of Guests—Even Offline

During my time at Tata Consultancy Services in Montevideo, I was the primary developer on Carnival HUB—Carnival Cruise Line’s flagship Android app for guests. Unlike most consumer apps, people don't just use it on fast home Wi-Fi; they rely on it out at sea with spotty connectivity and on every kind of Android phone you can imagine.

Building a solid native Android wrapper that could cleanly host both native features and hybrid Ionic modules meant multiple product teams could ship onboard updates without breaking the core app.

<!-- SPLIT -->

## 3. Shipping Across Time Zones & Earning Those Stars

Alongside Carnival HUB, I built full-stack web apps and RESTful Web APIs in Java, C#, React, and Angular with distributed consulting teams. Holding a 4.6-star average across more than 183,000 reviews taught me something simple: architecture choices only matter when the person holding the phone can feel the reliability.
