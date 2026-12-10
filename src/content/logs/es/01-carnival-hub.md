---
slug: carnival-hub
order: 1
logNumber: "LOG #01"
featured: false
company: "TCS · Carnival"
period: "06/2017 – 09/2020"
location: "Montevideo"
readTime: "5 min de lectura"
title: "Llevando Carnival HUB a más de 5M de pasajeros"
excerpt: "Lo que aprendí como desarrollador principal de la app Android para huéspedes de Carnival Cruise Line: 4.6 estrellas con más de 183K reseñas."
quickNoteLead: "Por dentro:"
quickNote: "Combinamos un contenedor nativo en Android con módulos híbridos en Ionic y APIs REST en Java y C#, coordinando varios equipos globales."
image: "/images/hero_bitacora.jpg"
imageAlt: "Ilustración editorial de una brújula de ingeniería y sistemas móviles globales"
figureCaption: "FIG 01 · HOST NATIVO ANDROID + MÓDULOS HÍBRIDOS IONIC"
figureMetric: "5M+ DESCARGAS"
tags: ["Android", "Ionic", "APIs empresariales"]
schematicId: "carnival-hub"
guardrailsHeading: "2. Decisiones técnicas a gran escala"
guardrails:
  - badge: "DECISIÓN 01"
    title: "Base nativa estable"
    description: "Construí el wrapper nativo en Android encargado de mantener el ciclo de vida estable y responder bien en millones de teléfonos distintos."
  - badge: "DECISIÓN 02"
    title: "Módulos híbridos en Ionic"
    description: "Alojamos módulos de Ionic dentro del contenedor nativo para que varios equipos distribuidos sacaran funciones de a bordo sin frenarse."
  - badge: "DECISIÓN 03"
    title: "APIs pensadas para crecer"
    description: "También desarrollé aplicaciones full-stack y APIs REST en Java, C#, React y Angular para clientes internacionales."
  - badge: "DECISIÓN 04"
    title: "Cuidar el detalle en equipo"
    description: "Mantuvimos el listón alto entre equipos de varios países, logrando 4.6 estrellas en más de 183K reseñas en Google Play."
specBlock:
  filename: "HOST-BRIDGE-SPEC.JSON"
  badge: "ARQUITECTURA MÓVIL"
  code: |
    {
      "host": "Native Android Wrapper",
      "modules": ["Native Core", "Hybrid Ionic Feature Modules"],
      "backends": ["Java RESTful APIs", "C# Enterprise Services"],
      "scale": "5M+ installs · 4.6★ (183K+ Google Play reviews)"
    }
outcomes:
  - value: "5M+"
    label: "Descargas en Google Play"
    accent: "primary"
  - value: "4.6 ★"
    label: "Nota en Google Play"
    accent: "primary"
  - value: "183K+"
    label: "Reseñas de usuarios"
    accent: "tertiary"
---

## 1. Programar para millones de viajeros en alta mar

Durante mi etapa en Tata Consultancy Services en Montevideo fui el desarrollador principal de Carnival HUB, la app Android para pasajeros de Carnival Cruise Line. No es una app cualquiera: la gente la usa en pleno crucero, con conexiones muy cambiantes y en un abanico enorme de teléfonos Android.

Armar un wrapper nativo estable capaz de alojar tanto piezas nativas como módulos híbridos en Ionic permitió que varios equipos trabajaran rápido sin poner en riesgo la estabilidad de la app.

<!-- SPLIT -->

## 3. Equipos repartidos y obsesión por el usuario

En paralelo a Carnival HUB trabajé en proyectos full-stack y APIs REST en Java, C#, React y Angular junto a equipos distribuidos por todo el mundo. Sostener 4.6 estrellas después de más de 183.000 reseñas me dejó algo muy claro: la arquitectura solo sirve si la persona que tiene el teléfono en la mano nota que todo funciona.
