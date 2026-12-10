---
slug: aws-migration
order: 3
logNumber: "LOG #03"
featured: false
company: "BMW Group - Financial Services"
period: "08/2023 – Presente"
location: "Múnich"
readTime: "4 min de lectura"
title: "Descomponer un monolito antiguo en AWS paso a paso"
excerpt: "Migración por fases a microservicios Java cloud-native sobre Docker y Kubernetes: mayor disponibilidad, rollouts y rollbacks más rápidos, -20% en costos y -60% en tiempo de despliegue."
quickNoteLead: "Cómo nos organizamos:"
quickNote: "Coordinamos a equipos distribuidos internos y offshore con especificaciones escritas, contratos de API claros y consistencia estricta de datos."
image: "/images/story_aws_migration.jpg"
imageAlt: "Ilustración editorial de un monolito transformándose en microservicios cloud modulares"
figureCaption: "FIG 01 · DESCOMPOSICIÓN POR FASES EN AWS, DOCKER Y KUBERNETES"
figureMetric: "-60% TIEMPO DEPLOY"
tags: ["AWS", "Java", "Kubernetes"]
schematicId: "aws-migration"
guardrailsHeading: "2. Los cuatro pilares de la migración"
guardrails:
  - badge: "PILAR 01"
    title: "Disponibilidad y normativa"
    description: "Mapeamos SLAs de alta disponibilidad, exigencias regulatorias y puntos de acoplamiento antes de separar el primer servicio."
  - badge: "PILAR 02"
    title: "Contratos claros entre equipos"
    description: "Alineamos a equipos distribuidos internos y offshore mediante contratos de API por escrito y prioridades técnicas claras."
  - badge: "PILAR 03"
    title: "Java cloud-native en K8s"
    description: "Llevamos los módulos clave y microservicios menores a AWS como servicios Java sobre Docker y Kubernetes sin perder consistencia de datos."
  - badge: "PILAR 04"
    title: "Rollouts y rollbacks rápidos"
    description: "Logramos mayor disponibilidad, despliegues y rollbacks más ágiles, 20% menos costos de infraestructura y 60% menos tiempo de despliegue."
specBlock:
  filename: "MIGRATION-CONTRACT.YAML"
  badge: "REGLA DE ARQUITECTURA"
  code: |
    strategy: phased_refactoring
    runtime: aws_eks_docker_java
    consistency: strict_domain_boundaries
    release_controls: [feature_flags, automated_regression, instant_rollback]
outcomes:
  - value: "-20%"
    label: "Costo de infraestructura"
    accent: "primary"
  - value: "-60%"
    label: "Tiempo de despliegue"
    accent: "primary"
  - value: "Strict"
    label: "Consistencia de datos"
    accent: "tertiary"
---

## 1. Separar sin parar la máquina ni reescribir de cero

Los monolitos grandes casi nunca fallan por el lenguaje en que están escritos: se vuelven lentos cuando el estado compartido y las aprobaciones manuales convierten cualquier cambio pequeño en un cuello de botella entre equipos.

En BMW Group - Financial Services planteamos el paso de un gran monolito y varios microservicios menores hacia Java cloud-native en AWS (Docker y Kubernetes) como una migración gradual por fases, evitando el riesgo de congelar todo para reescribirlo de golpe.

<!-- SPLIT -->

## 3. Acuerdos por escrito entre husos horarios

Con equipos distribuidos internos y offshore trabajando en distintas zonas horarias, las decisiones técnicas no pueden depender de una llamada más. Contratos de API claros, RFCs escritos y un backlog bien priorizado nos dieron mayor disponibilidad, despliegues y rollbacks más rápidos, 60% menos tiempo de despliegue y 20% menos costo de infraestructura.
