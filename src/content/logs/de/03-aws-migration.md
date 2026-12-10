---
slug: aws-migration
order: 3
logNumber: "LOG #03"
featured: false
company: "BMW Group - Financial Services"
period: "08/2023 – Heute"
location: "München"
readTime: "4 Min. Lesezeit"
title: "Einen Legacy-Monolithen auf AWS Schritt für Schritt zerlegen"
excerpt: "Stufenweise Migration auf Cloud-Native-Java-Services mit Docker & Kubernetes: höhere Verfügbarkeit, schnellere Rollouts/Rollbacks, -20% Infrastrukturkosten und -60% Deployment-Zeit."
quickNoteLead: "Wie wir vorgegangen sind:"
quickNote: "Verteilte interne und Offshore-Teams über schriftliche Specs, klare API-Verträge und strikte Datenkonsistenz sauber abgestimmt."
image: "/images/story_aws_migration.jpg"
imageAlt: "Redaktionelle Illustration der Transformation eines Monolithen in modulare Cloud-Microservices"
figureCaption: "FIG 01 · SCHRITTWEISE ZERLEGUNG AUF AWS, DOCKER & KUBERNETES"
figureMetric: "-60% DEPLOY-ZEIT"
tags: ["AWS", "Java", "Kubernetes"]
schematicId: "aws-migration"
guardrailsHeading: "2. Die vier Pfeiler der Migration"
guardrails:
  - badge: "PFEILER 01"
    title: "Verfügbarkeit & Compliance zuerst"
    description: "Verfügbarkeits-SLAs, regulatorische Vorgaben und enge Kopplungen geklärt, bevor wir den ersten Service herausgeschnitten haben."
  - badge: "PFEILER 02"
    title: "Klare Specs über Teams hinweg"
    description: "Verteilte interne und Offshore-Teams über schriftliche API-Verträge und offene Backlog-Trade-offs sauber abgestimmt."
  - badge: "PFEILER 03"
    title: "Cloud-Native Java auf K8s"
    description: "Den Monolithen und kleinere Services als cloud-native Java-Services auf Docker und Kubernetes in AWS neu aufgebaut – bei strikter Datenkonsistenz."
  - badge: "PFEILER 04"
    title: "Schnellere Rollouts & Rollbacks"
    description: "Erreichten höhere Verfügbarkeit, schnellere Rollouts und Rollbacks, 20% niedrigere Infrastrukturkosten und 60% kürzere Deployment-Zeit."
specBlock:
  filename: "MIGRATION-CONTRACT.YAML"
  badge: "ARCHITEKTURREGEL"
  code: |
    strategy: phased_refactoring
    runtime: aws_eks_docker_java
    consistency: strict_domain_boundaries
    release_controls: [feature_flags, automated_regression, instant_rollback]
outcomes:
  - value: "-20%"
    label: "Infrastrukturkosten"
    accent: "primary"
  - value: "-60%"
    label: "Deployment-Zeit"
    accent: "primary"
  - value: "Strict"
    label: "Datenkonsistenz gewahrt"
    accent: "tertiary"
---

## 1. Zerlegen, ohne alles auf einmal neu zu schreiben

Große Monolithen scheitern selten an der Programmiersprache – sie werden träge, weil geteilter Zustand, enge Kopplung und manuelle Freigaben jede kleine Änderung zum Flaschenhals machen.

Bei BMW Group - Financial Services haben wir den Umzug eines großen Legacy-Monolithen und kleinerer Microservices auf Cloud-Native-Java auf AWS (Docker & Kubernetes) als schrittweise Migration aufgesetzt, statt alles einzufrieren und auf der grünen Wiese neu zu bauen.

<!-- SPLIT -->

## 3. Klare Specs über Zeitzonen hinweg

Mit verteilten internen und Offshore-Teams über verschiedene Zeitzonen lassen sich Architekturentscheidungen nicht in endlosen Meetings klären. Saubere API-Verträge, schriftliche Specs und klare Prioritäten im Backlog brachten uns höhere Verfügbarkeit, schnellere Rollouts und Rollbacks, 60% kürzere Deployment-Zeit und 20% niedrigere Infrastrukturkosten.
