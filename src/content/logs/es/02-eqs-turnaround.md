---
slug: eqs-turnaround
order: 2
logNumber: "LOG #02"
featured: false
company: "EQS Group"
period: "04/2021 – 08/2023"
location: "Múnich"
readTime: "6 min de lectura"
title: "Por qué retiramos CRM Notes y aceleramos la entrega un +40%"
excerpt: "Cómo usamos analítica de uso para jubilar el módulo Notes apenas utilizado, lanzar Bulk Import (+30% de adopción) y sacar un design system en Web Components con un equipo más pequeño."
quickNoteLead: "Lo que aprendí liderando:"
quickNote: "Reconstruimos un equipo en Compliance/RegTech SaaS (+40% velocidad) con mentoría, feedback continuo y contratación; a los 6 meses me ascendieron a Engineering Manager."
image: "/images/story_team_craft.jpg"
imageAlt: "Ilustración editorial de bloques de un sistema de diseño modular y métricas de ritmo de entrega"
figureCaption: "FIG 01 · GIRO BASADO EN DATOS Y PLATAFORMA EN WEB COMPONENTS"
figureMetric: "+40% VELOCIDAD"
tags: ["Design System", "Micro-Frontends", "Liderazgo"]
schematicId: "eqs-turnaround"
guardrailsHeading: "2. Las cuatro palancas del cambio"
guardrails:
  - badge: "PALANCA 01"
    title: "Datos antes que opiniones"
    description: "Redactamos un memo de retiro con métricas de uso y entrevistas para jubilar el módulo Notes (casi sin uso) y volcar ese esfuerzo en Bulk Import."
  - badge: "PALANCA 02"
    title: "Design system con equipo compacto"
    description: "Dirigí la entrega de una librería agnóstica de framework con un equipo más reducido, bajando el mantenimiento frontend en los productos principales."
  - badge: "PALANCA 03"
    title: "Micro-frontends independientes"
    description: "Fuimos sacando piezas de un monolito en Angular hacia micro-frontends propios con CI/CD en AWS (Docker, Kubernetes), feature flags y rollbacks claros."
  - badge: "PALANCA 04"
    title: "Mentoría, feedback y contratación"
    description: "Reconstruimos un equipo de bajo rendimiento (+40% velocidad) con mentoría, feedback regular, contratación y mejores prácticas."
specBlock:
  filename: "DEPRECATION-RFC.MD"
  badge: "DECISIÓN DE PRODUCTO"
  code: |
    retired_module: crm_notes (below adoption threshold)
    replacement_bet: bulk_import (top customer interview request)
    result_adoption: "+30% user adoption & satisfaction"
    platform_shift: "Angular monolith -> Web Components + Micro-Frontends"
outcomes:
  - value: "+40%"
    label: "Ritmo de entrega"
    accent: "primary"
  - value: "+30%"
    label: "Adopción y satisfacción"
    accent: "primary"
  - value: "6 meses"
    label: "Ascenso a Engineering Manager"
    accent: "tertiary"
---

## 1. Darse permiso para borrar lo que nadie usa

Cuando llegué a EQS Group en Múnich, los equipos pasaban buena parte del tiempo manteniendo módulos antiguos dentro de un monolito en Angular mientras los clientes esperaban funciones urgentes en el backlog. Los datos de uso y las entrevistas con clientes lo dejaron clarísimo: CRM Notes apenas tenía uso real, pero Bulk Import era justo lo que desbloqueaba el día a día de las empresas.

Retirar CRM Notes nos dio aire para construir Bulk Import, que enseguida pasó a ser uno de los módulos más usados y ayudó a subir un +30% la adopción y la satisfacción.

<!-- SPLIT -->

## 3. Arquitectura y personas van de la mano

Separar el frontend en piezas pequeñas solo multiplica el ritmo si la forma de trabajar cambia a la par. Combinar Web Components, pipelines en AWS con Docker y Kubernetes, y mentoría 1-on-1 subió la velocidad de entrega un 40% y terminó llevándome al puesto de Engineering Manager en seis meses.
