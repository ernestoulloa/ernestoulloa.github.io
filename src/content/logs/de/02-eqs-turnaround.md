---
slug: eqs-turnaround
order: 2
logNumber: "LOG #02"
featured: false
company: "EQS Group"
period: "04/2021 – 08/2023"
location: "München"
readTime: "6 Min. Lesezeit"
title: "Warum wir CRM Notes abgeschaltet haben & +40% schneller wurden"
excerpt: "Mit Nutzungsdaten und Deprecation-Memo ein kaum genutztes Notes-Modul abgedreht, Bulk Import gebaut (+30% Akzeptanz) und mit einem kleineren Team ein Design System geliefert."
quickNoteLead: "Mein Takeaway als Lead:"
quickNote: "Ein strauchelndes Compliance/RegTech-SaaS-Team mit Coaching, Feedback und Hiring auf +40% Tempo gebracht – nach 6 Monaten folgte die Beförderung zum Engineering Manager."
image: "/images/story_team_craft.jpg"
imageAlt: "Redaktionelle Illustration modularer Design-System-Bausteine und Velocity-Diagramme"
figureCaption: "FIG 01 · DATENBASIERTER PRODUKT-PIVOT & WEB-COMPONENTS-PLATTFORM"
figureMetric: "+40% VELOCITY"
tags: ["Design System", "Micro-Frontends", "Leadership"]
schematicId: "eqs-turnaround"
guardrailsHeading: "2. Vier Hebel hinter dem Turnaround"
guardrails:
  - badge: "HEBEL 01"
    title: "Zahlen statt Bauchgefühl"
    description: "Mit einem Deprecation-Memo aus Nutzungsdaten und Kundeninterviews sauber belegt, warum wir Notes einstellen und die Zeit in Bulk Import stecken."
  - badge: "HEBEL 02"
    title: "Web-Components-System"
    description: "Mit einem kleineren Team ein framework-agnostisches Design System geliefert und den Frontend-Wartungsaufwand über Kernprodukte gesenkt."
  - badge: "HEBEL 03"
    title: "Micro-Frontend-Schnitt"
    description: "Einen alten Angular-Monolithen in eigene Micro-Frontends mit AWS-CI/CD (Docker, Kubernetes), Feature Flags und klaren Rollbacks zerlegt."
  - badge: "HEBEL 04"
    title: "Coaching, Feedback & Hiring"
    description: "Ein strauchelndes Team durch Mentoring, regelmäßiges Feedback, Hiring und bessere Entwicklungspraktiken auf +40% Liefergeschwindigkeit gebracht."
specBlock:
  filename: "DEPRECATION-RFC.MD"
  badge: "PRODUKTENTSCHEIDUNG"
  code: |
    retired_module: crm_notes (below adoption threshold)
    replacement_bet: bulk_import (top customer interview request)
    result_adoption: "+30% user adoption & satisfaction"
    platform_shift: "Angular monolith -> Web Components + Micro-Frontends"
outcomes:
  - value: "+40%"
    label: "Liefergeschwindigkeit"
    accent: "primary"
  - value: "+30%"
    label: "Akzeptanz & Zufriedenheit"
    accent: "primary"
  - value: "6 Mon."
    label: "Zum Engineering Manager"
    accent: "tertiary"
---

## 1. Mut zum Abschalten toter Features

Als ich bei der EQS Group in München anfing, pflegten die Teams riesige Altlasten in einem Angular-Monolithen, während Features, nach denen Kunden ständig fragten, im Backlog feststeckten. Nutzungsdaten und strukturierte Kundeninterviews machten schnell klar: CRM Notes nutzte kaum jemand, während fehlender Bulk Import das Onboarding größerer Kunden ausbremste.

CRM Notes abzuschalten schuf endlich Luft für Bulk Import — das Modul wurde schnell zu einem der meistgenutzten überhaupt und sorgte für 30% mehr Akzeptanz und Zufriedenheit.

<!-- SPLIT -->

## 3. Gute Architektur braucht gute Teamgewohnheiten

Technik allein macht niemanden schneller, wenn sich im Arbeitsalltag nichts bewegt. Erst die Mischung aus gemeinsamem Web-Components-Design-System, AWS-Pipelines mit Docker und Kubernetes sowie engem 1-on-1-Coaching brachte uns +40% mehr Tempo — und führte innerhalb von sechs Monaten zu meiner Beförderung zum Engineering Manager.
