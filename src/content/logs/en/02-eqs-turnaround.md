---
slug: eqs-turnaround
order: 2
logNumber: "LOG #02"
featured: false
company: "EQS Group"
period: "04/2021 – 08/2023"
location: "Munich"
readTime: "6 min read"
title: "Why We Killed CRM Notes & Boosted Speed +40%"
excerpt: "How we used usage analytics to retire a rarely used Notes module, ship Bulk Import (+30% adoption), and direct a shared Web Components design system with a smaller team."
quickNoteLead: "Leadership lesson:"
quickNote: "Rebuilt an underperforming Compliance/RegTech SaaS team (+40% speed) through coaching, regular feedback, and hiring—promoted to Engineering Manager in 6 months."
image: "/images/story_team_craft.jpg"
imageAlt: "Illustration of modular design system blocks and velocity charts"
figureCaption: "FIG 01 · DATA-BACKED PRODUCT PIVOT & WEB COMPONENTS PLATFORM"
figureMetric: "+40% DELIVERY SPEED"
tags: ["Design System", "Micro-Frontends", "Leadership"]
schematicId: "eqs-turnaround"
guardrailsHeading: "2. Four Moves Behind the Turnaround"
guardrails:
  - badge: "MOVE 01"
    title: "Evidence Over Opinions"
    description: "Wrote a deprecation memo from usage analytics and customer interviews to retire a rarely used Notes module—and put that time into Bulk Import instead."
  - badge: "MOVE 02"
    title: "Shared Web Components"
    description: "Directed delivery of a framework-agnostic design system with a smaller team, reducing frontend maintenance overhead across core products."
  - badge: "MOVE 03"
    title: "Breaking Up the Frontend"
    description: "Moved off a legacy Angular monolith into independent micro-frontends with AWS CI/CD (Docker, Kubernetes), feature flags, and clear rollback strategies."
  - badge: "MOVE 04"
    title: "Coaching, Feedback & Hiring"
    description: "Rebuilt an underperforming team (+40% delivery speed) through 1-on-1 coaching, regular feedback, hiring, and better software development practices."
specBlock:
  filename: "DEPRECATION-RFC.MD"
  badge: "PRODUCT DECISION"
  code: |
    retired_module: crm_notes (below adoption threshold)
    replacement_bet: bulk_import (top customer interview request)
    result_adoption: "+30% user adoption & satisfaction"
    platform_shift: "Angular monolith -> Web Components + Micro-Frontends"
outcomes:
  - value: "+40%"
    label: "Team delivery speed"
    accent: "primary"
  - value: "+30%"
    label: "User adoption & satisfaction"
    accent: "primary"
  - value: "6 mo"
    label: "Promotion to Engineering Manager"
    accent: "tertiary"
---

## 1. Getting Permission to Delete Dead Features

When I joined EQS Group in Munich, teams were stuck maintaining sprawling legacy modules inside an Angular monolith while features customers actually wanted sat in the backlog. Usage analytics and customer interviews gave us the evidence we couldn't ignore: almost nobody touched CRM Notes, while Bulk Import was blocking enterprise onboarding.

Retiring CRM Notes freed up the team to build Bulk Import—which quickly became one of the product’s most used features and helped lift user adoption and satisfaction by 30%.

<!-- SPLIT -->

## 3. Better Architecture Means Nothing Without the Team

Splitting up code only speeds things up if the team’s day-to-day habits change with it. Pairing a shared Web Components design system and AWS Docker/Kubernetes pipelines with hands-on 1-on-1 coaching lifted delivery speed by 40%—and led to my promotion to Engineering Manager within six months.
