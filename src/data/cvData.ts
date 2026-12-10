import type {
  CapabilityGroup,
  ExperienceRole,
  JourneyChapter,
  Lens,
  LensContent,
  LocalizedText,
  MetricItem,
  OperatingPrinciple,
  Profile,
  SchematicData,
  ToolboxPillar,
} from './types';

export const PROFILE: Profile = {
  name: 'Ernesto Ulloa Gómez',
  initials: 'EU',
  email: 'ernestoulloa@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/ernesto-ulloa',
  linkedinLabel: 'linkedin.com/in/ernesto-ulloa',
  location: {
    en: 'Munich, Germany',
    es: 'Múnich, Alemania',
    de: 'München, Deutschland',
  },
  roleTagline: {
    en: 'Engineering Manager · Cloud Architecture & Product Delivery',
    es: 'Engineering Manager · Arquitectura Cloud y Entrega de Producto',
    de: 'Engineering Manager · Cloud-Architektur & Produktentwicklung',
  },
  currentRole: {
    en: 'IT SubProduct Owner, BMW Group - Financial Services',
    es: 'IT SubProduct Owner, BMW Group - Financial Services',
    de: 'IT SubProduct Owner, BMW Group - Financial Services',
  },
  leadershipScope: {
    en: 'Distributed internal & offshore teams',
    es: 'Equipos internos y offshore distribuidos',
    de: 'Verteilte interne & Offshore-Teams',
  },
  coordinatesLabel: 'MUNICH · 48.1351° N',
  teamScopeBadge: {
    en: 'DISTRIBUTED INTERNAL & OFFSHORE TEAMS',
    es: 'EQUIPOS INTERNOS Y OFFSHORE DISTRIBUIDOS',
    de: 'VERTEILTE INTERNE & OFFSHORE-TEAMS',
  },
  education: {
    degree: {
      en: 'Engineer’s Degree in Computer Science',
      es: 'Ingeniería en Ciencias Informáticas',
      de: 'Ingenieurstudium der Informatik',
    },
    degreeShort: {
      en: 'Engineer’s Degree in Computer Science',
      es: 'Ingeniería en Ciencias Informáticas',
      de: 'Ingenieurstudium der Informatik',
    },
    degreeNote: {
      en: '',
      es: '',
      de: '',
    },
    institution: {
      en: 'Universidad de las Ciencias Informáticas',
      es: 'Universidad de las Ciencias Informáticas',
      de: 'Universidad de las Ciencias Informáticas',
    },
    location: {
      en: 'Havana, Cuba',
      es: 'La Habana, Cuba',
      de: 'Havanna, Kuba',
    },
    period: '2006–2011',
  },
  languages: [
    {
      name: { en: 'Spanish', es: 'Español', de: 'Spanisch' },
      level: { en: 'Native', es: 'Nativo', de: 'Muttersprache' },
    },
    {
      name: { en: 'English', es: 'Inglés', de: 'Englisch' },
      level: {
        en: 'Full professional proficiency',
        es: 'Nivel profesional completo',
        de: 'Verhandlungssicher',
      },
    },
    {
      name: { en: 'German', es: 'Alemán', de: 'Deutsch' },
      level: { en: 'Basic (A1)', es: 'Básico (A1)', de: 'Grundkenntnisse (A1)' },
    },
  ],
  references: {
    en: 'Available upon request.',
    es: 'Disponibles si las necesitas.',
    de: 'Gerne auf Anfrage.',
  },
};

export const HERO_METRICS: MetricItem[] = [
  {
    value: '-30%',
    label: {
      en: 'Dev time with agentic AI',
      es: 'Tiempo dev con IA agéntica',
      de: 'Entwicklungszeit mit Agentic AI',
    },
  },
  {
    value: '-60%',
    label: {
      en: 'Deploy time on AWS',
      es: 'Tiempo de despliegue en AWS',
      de: 'Deployment-Zeit auf AWS',
    },
  },
  {
    value: '5M+',
    label: {
      en: 'Carnival HUB installs',
      es: 'Descargas de Carnival HUB',
      de: 'Carnival HUB Installationen',
    },
  },
];

export const ABOUT_METRICS: MetricItem[] = [
  {
    value: '4',
    label: {
      en: 'Cities I’ve lived & shipped in',
      es: 'Ciudades donde viví y entregué',
      de: 'Städte, in denen ich gelebt & gebaut habe',
    },
  },
  {
    value: '14+',
    label: {
      en: 'Years in software engineering',
      es: 'Años en ingeniería de software',
      de: 'Jahre in der Softwareentwicklung',
    },
  },
  {
    value: '3',
    label: {
      en: 'Languages spoken',
      es: 'Idiomas que hablo',
      de: 'Gesprochene Sprachen',
    },
  },
];

export const LENSES: Record<Lens, LensContent> = {
  all: {
    id: 'all',
    shortLabel: { en: 'Complete', es: 'Completo', de: 'Gesamt' },
    label: { en: 'Complete profile', es: 'Perfil completo', de: 'Gesamtprofil' },
    headline: {
      en: 'Engineering Manager | Technical Leadership, Cloud Architecture & Product Delivery',
      es: 'Engineering Manager | Liderazgo Técnico, Arquitectura Cloud y Entrega de Producto',
      de: 'Engineering Manager | Technical Leadership, Cloud-Architektur & Product Delivery',
    },
    subtitle: {
      en: 'API-driven cloud architecture, guarded agentic AI & product delivery',
      es: 'Arquitectura cloud orientada a APIs, IA agéntica con control humano y entrega de producto',
      de: 'API-getriebene Cloud-Architektur, abgesicherte Agentic AI & Product Delivery',
    },
    summary: {
      en: 'I’m an engineering leader and former Engineering Manager (EQS Group, Compliance/RegTech SaaS) with 14+ years in software engineering, API-driven cloud architecture, and product delivery. Right now I’m IT SubProduct Owner at BMW Group - Financial Services, where we moved a legacy monolith to cloud-native Java microservices on AWS (20% lower cost, 60% faster deploys, higher availability), lifted operational efficiency by 40% across regulated enterprise IT, and cut dev time by 30% with guarded agentic AI pipelines. Earlier I rebuilt an underperforming team into a high-velocity agile unit (+20% delivery speed) and was primary developer on Carnival HUB (5M+ installs).',
      es: 'Soy líder de ingeniería y ex Engineering Manager (EQS Group, SaaS de Compliance/RegTech) con más de 14 años en ingeniería de software, arquitectura cloud orientada a APIs y entrega de producto. Hoy soy IT SubProduct Owner en BMW Group - Financial Services, donde migramos un monolito legado a microservicios Java cloud-native en AWS (-20% en costos, -60% en despliegues y mayor disponibilidad), subimos un 40% la eficiencia operativa en IT regulada y bajamos un 30% el tiempo de desarrollo con flujos de IA agéntica bien acotados. Antes reconstruí un equipo estancado hasta volverlo una unidad ágil de alto ritmo (+20% en velocidad) y fui el desarrollador principal de Carnival HUB (5M+ descargas).',
      de: 'Ich bin Engineering Leader und ehemaliger Engineering Manager (EQS Group, Compliance/RegTech SaaS) mit über 14 Jahren Erfahrung in Software-Engineering, API-getriebener Cloud-Architektur und Product Delivery. Aktuell bin ich IT SubProduct Owner bei BMW Group - Financial Services: Dort haben wir einen Legacy-Monolithen in cloud-native Java-Microservices auf AWS überführt (-20% Kosten, -60% Deployment-Zeit, höhere Verfügbarkeit), die betriebliche Effizienz in regulierter Enterprise-IT um 40% gesteigert und mit abgesicherten Agentic-AI-Pipelines die Entwicklungszeit um 30% gesenkt (-30%). Davor habe ich bei EQS ein strauchelndes Team neu aufgebaut (+20% Tempo) und als Hauptentwickler Carnival HUB (5M+ Installationen) mitgebaut.',
    },
  },
  architect: {
    id: 'architect',
    shortLabel: { en: 'Architect', es: 'Arquitectura', de: 'Architektur' },
    label: { en: 'Architect & Full-Stack', es: 'Arquitectura y Full-Stack', de: 'Architektur & Full-Stack' },
    headline: {
      en: 'Cloud Architecture & Full-Stack Engineering',
      es: 'Arquitectura Cloud e Ingeniería Full-Stack',
      de: 'Cloud-Architektur & Full-Stack-Entwicklung',
    },
    subtitle: {
      en: 'Cloud-native Java microservices, API contracts & guarded AI pipelines',
      es: 'Microservicios Java cloud-native, contratos de API y pipelines de IA con guardrails',
      de: 'Cloud-native Java-Microservices, API-Verträge & abgesicherte KI-Pipelines',
    },
    summary: {
      en: 'I pair hands-on technical credibility with clear system design—working closely with senior engineers and architects on service boundaries, API contracts, and compliant architectures. At BMW Group - Financial Services I led the phased migration of a legacy monolith to cloud-native Java microservices on AWS with Docker and Kubernetes (20% lower cost, 60% faster deployments, higher availability) and automated dev workflows with agentic AI pipelines (-30% dev time). Before BMW, I built shared Web Components design systems and micro-frontends on AWS at EQS Group, onboarding platforms at elearnio, and enterprise REST APIs plus Carnival HUB (5M+ installs) at TCS.',
      es: 'Combino criterio práctico en código con diseño de sistemas claro, trabajando codo a codo con arquitectos e ingenieros senior en límites de servicio, contratos de API y arquitecturas conformes a regulación. En BMW Group - Financial Services lideré la migración por fases de un monolito legado a microservicios Java cloud-native en AWS con Docker y Kubernetes (-20% en costos, -60% en despliegues, mayor disponibilidad) y automaticé flujos de desarrollo con IA agéntica (-30% tiempo dev). Antes construí design systems en Web Components y micro-frontends en AWS en EQS Group, plataformas de onboarding en elearnio y APIs REST empresariales junto a Carnival HUB (5M+ descargas) en TCS.',
      de: 'Ich verbinde praktische Code-Nähe mit klarem Systemdesign – gemeinsam mit Senior Engineers und Architekten bei Servicegrenzen, API-Verträgen und regelkonformen Architekturen. Bei BMW Group - Financial Services habe ich die schrittweise Migration eines Legacy-Monolithen zu cloud-nativen Java-Microservices auf AWS mit Docker und Kubernetes geleitet (-20% Kosten, -60% Deployment-Zeit, höhere Verfügbarkeit) und Entwicklungs-Workflows per Agentic AI automatisiert (-30% Entwicklungszeit). Davor baute ich bei EQS Web-Components-Design-Systems und Micro-Frontends auf AWS, Onboarding-Plattformen bei elearnio sowie Enterprise-REST-APIs und Carnival HUB (5M+ Installationen) bei TCS.',
    },
  },
  leadership: {
    id: 'leadership',
    shortLabel: { en: 'Leadership', es: 'Liderazgo', de: 'Führung' },
    label: { en: 'Engineering Manager & Technical PO', es: 'Engineering Manager y Technical PO', de: 'Engineering Manager & Technical PO' },
    headline: {
      en: 'Engineering Manager & Technical Product Delivery',
      es: 'Engineering Manager y Entrega Técnica de Producto',
      de: 'Engineering Manager & Technical Product Delivery',
    },
    subtitle: {
      en: 'Team turnarounds, 1-on-1 coaching & stakeholder partnership',
      es: 'Recuperación de equipos, mentoría 1-on-1 y trabajo directo con negocio',
      de: 'Team-Turnarounds, 1-on-1-Coaching & Zusammenarbeit mit Stakeholdern',
    },
    summary: {
      en: 'I’ve led distributed internal and offshore engineering teams and partnered directly with Product, architects, and business stakeholders to ship reliably in regulated environments. At EQS Group (Compliance/RegTech SaaS), I was promoted to Engineering Manager in 6 months, rebuilt an underperforming team to +20% delivery speed through coaching, regular feedback, and hiring, and used usage data to retire dead features and boost adoption by 30%. Now at BMW Group - Financial Services, I standardize engineering practices (+40% operational efficiency in 12 months) and balance backlog trade-offs to protect platform reliability.',
      es: 'He liderado equipos distribuidos internos y offshore y trabajado mano a mano con Producto, arquitectos y negocio para entregar con fiabilidad en entornos regulados. En EQS Group (Compliance/RegTech SaaS) ascendí a Engineering Manager en 6 meses, reconstruí un equipo de bajo rendimiento (+20% de velocidad) con mentoría, feedback continuo y contratación, y usé datos reales de uso para retirar funciones sin adopción (+30% de satisfacción). Hoy en BMW Group - Financial Services estandarizo prácticas de ingeniería (+40% de eficiencia operativa en 12 meses) y cuido los compromisos de backlog para proteger la fiabilidad de la plataforma.',
      de: 'Ich habe verteilte interne und Offshore-Teams geführt und direkt mit Produkt, Architekten und Fachbereichen gearbeitet, um in regulierten Umfeldern verlässlich zu liefern. Bei der EQS Group (Compliance/RegTech SaaS) wurde ich nach 6 Monaten zum Engineering Manager befördert, habe ein schwächelndes Team durch Coaching, regelmäßiges Feedback und Hiring auf +20% Liefergeschwindigkeit gebracht und mit Nutzungsdaten ungenutzte Features abgelöst (+30% Akzeptanz). Heute standardisiere ich bei BMW Group - Financial Services Engineering-Praktiken (+40% Effizienz in 12 Monaten) und schütze über klare Backlog-Entscheidungen die Plattformzuverlässigkeit.',
    },
  },
};

export const EXPERIENCE: ExperienceRole[] = [
  {
    id: 'bmw-subpo',
    company: 'BMW Group - Financial Services',
    role: {
      en: 'IT SubProduct Owner',
      es: 'IT SubProduct Owner',
      de: 'IT SubProduct Owner',
    },
    period: {
      en: '07/2025 – Present',
      es: '07/2025 – Presente',
      de: '07/2025 – Heute',
    },
    location: { en: 'Munich, Germany', es: 'Múnich, Alemania', de: 'München, Deutschland' },
    shortLocation: {
      en: 'BMW Group - Financial Services · Munich',
      es: 'BMW Group - Financial Services · Múnich',
      de: 'BMW Group - Financial Services · München',
    },
    filterTags: ['ai', 'cloud', 'leadership'],
    cardSummary: {
      en: 'Led phased AWS Java microservices migration (-20% cost, -60% deploy time, higher availability), raised operational efficiency +40%, and cut dev time -30% with guarded agentic AI pipelines.',
      es: 'Lideré la migración por fases a microservicios Java en AWS (-20% costos, -60% despliegue, mayor disponibilidad), subí un 40% la eficiencia operativa y reduje un 30% el tiempo de desarrollo con IA agéntica.',
      de: 'Leitete die schrittweise AWS-Java-Microservices-Migration (-20% Kosten, -60% Deployment-Zeit, höhere Verfügbarkeit), steigerte die Effizienz um 40% und senkte die Entwicklungszeit mit abgesicherten Agentic-AI-Pipelines um 30%.',
    },
    highlights: [
      { en: '-30% dev time', es: '-30% tiempo dev', de: '-30% Entwicklungszeit' },
      { en: '-20% infra cost', es: '-20% costo infra', de: '-20% Infrastrukturkosten' },
      { en: '-60% deploy time', es: '-60% tiempo deploy', de: '-60% Deployment-Zeit' },
      { en: '+40% efficiency', es: '+40% eficiencia', de: '+40% Effizienz' },
    ],
    bullets: [
      {
        text: {
          en: 'Led the phased migration of a large legacy monolith and smaller microservices to AWS as cloud-native Java services on Docker and Kubernetes with strict data consistency—bringing higher availability, faster rollouts and rollbacks, 20% lower infra costs, and 60% shorter deployment time.',
          es: 'Lideré la migración por fases de un gran monolito legado y varios microservicios menores a AWS como servicios Java cloud-native sobre Docker y Kubernetes con consistencia estricta de datos: más disponibilidad, despliegues y rollbacks más rápidos, 20% menos costos de infraestructura y 60% menos tiempo de despliegue.',
          de: 'Leitete die schrittweise Migration eines großen Legacy-Monolithen und kleinerer Microservices zu cloud-nativen Java-Services auf AWS (Docker & Kubernetes) bei strikter Datenkonsistenz – für höhere Verfügbarkeit, schnellere Rollouts/Rollbacks, 20% weniger Infrastrukturkosten und 60% kürzere Deployment-Zeit.',
        },
        tags: ['architect', 'leadership'],
        metric: {
          en: '-20% cost · -60% deploy time',
          es: '-20% costo · -60% despliegue',
          de: '-20% Kosten · -60% Deploy-Zeit',
        },
      },
      {
        text: {
          en: 'Designed compliant system architectures that balance regulatory rules with platform limits, and standardized engineering practices across teams to lift operational efficiency by 40% within 12 months.',
          es: 'Diseñé arquitecturas de sistemas conformes que encajan las reglas regulatorias con los límites de la plataforma y estandaricé prácticas entre equipos para subir un 40% la eficiencia operativa en 12 meses.',
          de: 'Entwarf regelkonforme Systemarchitekturen im Einklang mit Plattformgrenzen und standardisierte Engineering-Praktiken teamübergreifend (+40% betriebliche Effizienz in 12 Monaten).',
        },
        tags: ['leadership', 'architect'],
        metric: {
          en: '+40% efficiency in 12 mo',
          es: '+40% eficiencia en 12 meses',
          de: '+40% Effizienz in 12 Mon.',
        },
      },
      {
        text: {
          en: 'Automated software development workflows with agentic AI pipelines, cutting development time by 30% while setting clear output-validation guardrails, confidence thresholds, and human-in-the-loop verification boundaries.',
          es: 'Automaticé flujos de desarrollo con pipelines de IA agéntica, recortando el tiempo de desarrollo un 30% mientras definía guardrails de validación de salida, umbrales de confianza y límites de verificación humana (HITL).',
          de: 'Automatisierte Entwicklungs-Workflows über Agentic-AI-Pipelines (-30% Entwicklungszeit) und definierte klare Output-Validierungs-Guardrails, Konfidenzschwellen und Human-in-the-Loop-Prüfgrenzen.',
        },
        tags: ['architect', 'leadership'],
        metric: { en: '-30% dev time', es: '-30% tiempo dev', de: '-30% Entwicklungszeit' },
      },
      {
        text: {
          en: 'Partnered closely with product and business stakeholders on backlog trade-offs—pushing back on one-off requests to keep the platform reliable and turning recurring needs into reusable capabilities.',
          es: 'Trabajé mano a mano con producto y negocio en las prioridades del backlog: frenando peticiones puntuales para cuidar la fiabilidad de la plataforma y convirtiendo necesidades repetidas en capacidades reutilizables.',
          de: 'Stimmte Backlog-Trade-offs eng mit Produkt und Fachbereichen ab – lehnte Einzellösungen zugunsten der Plattformzuverlässigkeit ab und überführte wiederkehrende Bedarfe in wiederverwendbare Bausteine.',
        },
        tags: ['leadership', 'architect'],
      },
    ],
  },
  {
    id: 'bmw-fto',
    company: 'BMW Group - Financial Services',
    role: {
      en: 'Feature Team Owner',
      es: 'Feature Team Owner',
      de: 'Feature Team Owner',
    },
    period: {
      en: '08/2023 – 07/2025',
      es: '08/2023 – 07/2025',
      de: '08/2023 – 07/2025',
    },
    location: { en: 'Munich, Germany', es: 'Múnich, Alemania', de: 'München, Deutschland' },
    shortLocation: {
      en: 'BMW Group - Financial Services · Munich',
      es: 'BMW Group - Financial Services · Múnich',
      de: 'BMW Group - Financial Services · München',
    },
    filterTags: ['cloud', 'leadership'],
    cardSummary: {
      en: 'Owned end-to-end feature lifecycle, cross-functional sprint planning, API contracts, and compliance specs for high-availability cloud services across distributed teams.',
      es: 'Llevé de principio a fin el ciclo de funcionalidades, planificación entre equipos, contratos de API y specs de cumplimiento para servicios cloud de alta disponibilidad en equipos distribuidos.',
      de: 'Verantwortete den End-to-End-Feature-Zyklus, teamübergreifendes Sprint-Planning, API-Verträge und Compliance-Specs für hochverfügbare Cloud-Services in verteilten Teams.',
    },
    highlights: [
      { en: 'High-availability cloud', es: 'Cloud alta disponibilidad', de: 'Hochverfügbare Cloud' },
      { en: 'API contracts', es: 'Contratos API', de: 'API-Verträge' },
      { en: 'Compliance specs', es: 'Specs de cumplimiento', de: 'Compliance-Specs' },
    ],
    bullets: [
      {
        text: {
          en: 'Owned the end-to-end feature lifecycle—backlog prioritization, cross-functional sprint planning, and release governance for high-availability cloud services across distributed teams.',
          es: 'Llevé el ciclo completo de cada funcionalidad: priorización del backlog, planificación de sprints multifuncionales y coordinación de entregas para servicios cloud de alta disponibilidad en equipos distribuidos.',
          de: 'Verantwortete den kompletten Feature-Lebenszyklus: Backlog-Priorisierung, bereichsübergreifendes Sprint-Planning und Release-Koordination für hochverfügbare Cloud-Services über verteilte Teams hinweg.',
        },
        tags: ['leadership'],
      },
      {
        text: {
          en: 'Partnered with senior engineers and solution architects to weigh architectural trade-offs, define API contracts, and untangle cross-service dependencies across distributed teams.',
          es: 'Trabajé junto a ingenieros senior y arquitectos de soluciones para evaluar compromisos técnicos, definir contratos de API y resolver dependencias entre servicios en equipos distribuidos.',
          de: 'Erarbeitete mit Senior Engineers und Solution Architects Architektur-Trade-offs, definierte API-Verträge und löste Service-Abhängigkeiten über verteilte Teams hinweg.',
        },
        tags: ['architect', 'leadership'],
      },
      {
        text: {
          en: 'Turned business and regulatory compliance requirements into clear technical specifications that product owners, architects, and stakeholders could all align on.',
          es: 'Traduje requisitos de negocio y cumplimiento normativo en especificaciones técnicas claras compartidas entre product owners, arquitectos y stakeholders.',
          de: 'Übersetzte Fach- und Compliance-Anforderungen in klare technische Spezifikationen für Product Owner, Architekten und Stakeholder.',
        },
        tags: ['leadership', 'architect'],
      },
    ],
  },
  {
    id: 'eqs-em',
    company: 'EQS Group',
    role: {
      en: 'Engineering Manager',
      es: 'Engineering Manager',
      de: 'Engineering Manager',
    },
    period: {
      en: '11/2021 – 08/2023',
      es: '11/2021 – 08/2023',
      de: '11/2021 – 08/2023',
    },
    location: { en: 'Munich, Germany', es: 'Múnich, Alemania', de: 'München, Deutschland' },
    shortLocation: { en: 'EQS Group · Munich', es: 'EQS Group · Múnich', de: 'EQS Group · München' },
    filterTags: ['leadership', 'cloud'],
    cardSummary: {
      en: 'Promoted in 6 months. Rebuilt an underperforming Compliance/RegTech SaaS team (+20% delivery speed), pivoted CRM features via usage analytics (+30% adoption), and shipped a framework-agnostic design system.',
      es: 'Ascendido en 6 meses. Reconstruí un equipo en SaaS de Compliance/RegTech (+20% velocidad), reorienté el CRM con datos de uso (+30% adopción) y entregué un design system agnóstico de framework.',
      de: 'Nach 6 Monaten befördert. Baute ein strauchelndes Compliance/RegTech-SaaS-Team neu auf (+20% Tempo), richtete das CRM per Nutzungsdaten neu aus (+30% Akzeptanz) und lieferte ein framework-agnostisches Design System.',
    },
    highlights: [
      { en: 'Promoted in 6 months', es: 'Ascenso en 6 meses', de: 'Beförderung in 6 Mon.' },
      { en: '+20% delivery speed', es: '+20% velocidad entrega', de: '+20% Liefergeschwindigkeit' },
      { en: '+30% user adoption', es: '+30% adopción', de: '+30% Nutzerakzeptanz' },
    ],
    bullets: [
      {
        text: {
          en: 'Rebuilt an underperforming engineering team in a fast-paced Compliance/RegTech SaaS environment into a high-velocity agile unit (+20% delivery speed) through mentorship, regular feedback, hiring, and better engineering habits.',
          es: 'Reconstruí un equipo de bajo rendimiento en un entorno Compliance/RegTech SaaS exigente hasta volverlo una unidad ágil rápida (+20% velocidad de entrega) mediante mentoría, feedback continuo, contratación y mejores prácticas.',
          de: 'Baute ein strauchelndes Engineering-Team im schnellen Compliance/RegTech-SaaS-Umfeld durch Mentoring, regelmäßiges Feedback, Hiring und bessere Praktiken zu einer schlagkräftigen agilen Einheit um (+20% Liefergeschwindigkeit).',
        },
        tags: ['leadership'],
        metric: { en: '+20% delivery speed', es: '+20% velocidad', de: '+20% Geschwindigkeit' },
      },
      {
        text: {
          en: 'Led product and engineering for the CRM suite: used usage analytics and adoption thresholds to refactor core features (+30% adoption and satisfaction) and wrote a deprecation memo from usage data and customer interviews to retire a rarely used Notes module in favor of Bulk Import—which became one of the most used modules.',
          es: 'Lideré producto e ingeniería para la suite CRM: usé analítica de uso y umbrales de adopción para refactorizar funciones clave (+30% adopción y satisfacción) y redacté un memo de retiro basado en datos y entrevistas para jubilar el módulo Notes (casi sin uso) y apostar por Bulk Import, que pasó a ser de los más usados.',
          de: 'Leitete Produkt und Engineering der CRM-Suite: nutzte Nutzungsanalysen und Adoption-Schwellenwerte für den Umbau von Kernfunktionen (+30% Akzeptanz und Zufriedenheit) und begründete per Deprecation-Memo aus Daten und Kundeninterviews das Abschalten des kaum genutzten Notes-Moduls zugunsten von Bulk Import – das zu einem der meistgenutzten Module wurde.',
        },
        tags: ['leadership', 'architect'],
        metric: {
          en: '+30% adoption & satisfaction',
          es: '+30% adopción y satisfacción',
          de: '+30% Akzeptanz & Zufriedenheit',
        },
      },
      {
        text: {
          en: 'Directed delivery of a framework-agnostic design system with a smaller team, cutting frontend maintenance overhead across core products.',
          es: 'Dirigí la entrega de un design system agnóstico de framework con un equipo más reducido, bajando la carga de mantenimiento frontend en los productos principales.',
          de: 'Steuerte die Entwicklung eines framework-agnostischen Design Systems mit einem kleineren Team und senkte so den Frontend-Wartungsaufwand über die Kernprodukte hinweg.',
        },
        tags: ['leadership', 'architect'],
      },
      {
        text: {
          en: 'Promoted to Engineering Manager within six months for driving cross-team alignment and standardizing engineering guidelines.',
          es: 'Ascendido a Engineering Manager en seis meses por alinear a los equipos y estandarizar las guías de ingeniería.',
          de: 'Nach sechs Monaten zum Engineering Manager befördert – für teamübergreifende Abstimmung und einheitliche Engineering-Leitlinien.',
        },
        tags: ['leadership'],
        metric: { en: 'Promoted in 6 mo', es: 'Ascenso en 6 meses', de: 'Beförderung in 6 Mon.' },
      },
    ],
  },
  {
    id: 'eqs-sfe',
    company: 'EQS Group',
    role: {
      en: 'Senior Frontend Engineer',
      es: 'Senior Frontend Engineer',
      de: 'Senior Frontend Engineer',
    },
    period: {
      en: '04/2021 – 11/2021',
      es: '04/2021 – 11/2021',
      de: '04/2021 – 11/2021',
    },
    location: { en: 'Munich, Germany', es: 'Múnich, Alemania', de: 'München, Deutschland' },
    shortLocation: { en: 'EQS Group · Munich', es: 'EQS Group · Múnich', de: 'EQS Group · München' },
    filterTags: ['cloud', 'leadership'],
    cardSummary: {
      en: 'Set up AWS Docker/Kubernetes CI/CD with feature flags, moved a legacy Angular monolith to micro-frontends, built a shared Web Components design system, and mentored engineers.',
      es: 'Monté el pipeline CI/CD en AWS (Docker/Kubernetes) con feature flags, migré un monolito Angular a micro-frontends, creé un design system en Web Components y mentoré al equipo.',
      de: 'Setzte AWS-CI/CD (Docker/Kubernetes) mit Feature Flags auf, zerlegte einen Legacy-Angular-Monolithen in Micro-Frontends, baute ein Web-Components-Design-System und coachte Engineers.',
    },
    highlights: [
      { en: 'Web Components', es: 'Web Components', de: 'Web Components' },
      { en: 'Micro-frontends', es: 'Micro-frontends', de: 'Micro-Frontends' },
      { en: 'AWS CI/CD', es: 'AWS CI/CD', de: 'AWS CI/CD' },
    ],
    bullets: [
      {
        text: {
          en: 'Set up and ran a cloud CI/CD pipeline on AWS (Docker, Kubernetes) for fast production rollouts backed by automated regression testing, feature flags, and clear rollback paths.',
          es: 'Monté y operé un pipeline CI/CD en AWS (Docker, Kubernetes) para desplegar rápido a producción con pruebas automáticas de regresión, feature flags y rutas claras de rollback.',
          de: 'Baute eine Cloud-CI/CD-Pipeline auf AWS (Docker, Kubernetes) für schnelle Produktiv-Rollouts mit automatisierten Regressionstests, Feature Flags und klaren Rollback-Strategien auf.',
        },
        tags: ['architect'],
      },
      {
        text: {
          en: 'Led the migration of a legacy Angular monolith to micro-frontends so teams could ship independently, and built a shared web-components design system across core web apps.',
          es: 'Lideré la migración de un monolito Angular legado a micro-frontends para que los equipos entregaran por separado, y construí un design system compartido en web components.',
          de: 'Leitete die Migration eines Legacy-Angular-Monolithen zu Micro-Frontends für unabhängige Team-Deliveries und entwickelte ein gemeinsames Web-Components-Design-System.',
        },
        tags: ['architect', 'leadership'],
      },
      {
        text: {
          en: 'Coached engineers through 1-on-1 mentoring, code reviews, clean architecture standards, and practical testing habits.',
          es: 'Acompañé a ingenieros con mentoría 1-on-1, code reviews, estándares de arquitectura limpia y buenas prácticas de testing.',
          de: 'Coachte Engineers durch 1-on-1-Mentoring, Code Reviews, Clean-Architecture-Standards und solide Testpraxis.',
        },
        tags: ['leadership', 'architect'],
      },
    ],
  },
  {
    id: 'elearnio',
    company: 'elearnio',
    role: {
      en: 'Senior Frontend Developer',
      es: 'Senior Frontend Developer',
      de: 'Senior Frontend Developer',
    },
    period: {
      en: '09/2020 – 03/2021',
      es: '09/2020 – 03/2021',
      de: '09/2020 – 03/2021',
    },
    location: { en: 'Berlin, Germany', es: 'Berlín, Alemania', de: 'Berlin, Deutschland' },
    shortLocation: { en: 'elearnio · Berlin', es: 'elearnio · Berlín', de: 'elearnio · Berlin' },
    filterTags: ['cloud'],
    cardSummary: {
      en: 'Built an Angular onboarding app with a Node.js backend, custom content authoring tool, and reusable multi-step course workflows while mentoring junior devs.',
      es: 'Diseñé una app de onboarding en Angular con backend Node.js, editor propio de contenidos y flujos reutilizables para cursos multipaso, mentorizando a desarrolladores junior.',
      de: 'Baute eine Angular-Onboarding-App mit Node.js-Backend, eigenem Authoring-Tool und wiederverwendbaren Kurs-Workflows und begleitete Junior Engineers.',
    },
    highlights: [
      { en: 'Angular + Node.js', es: 'Angular + Node.js', de: 'Angular + Node.js' },
      { en: 'Authoring tool', es: 'Editor de contenidos', de: 'Authoring-Tool' },
    ],
    bullets: [
      {
        text: {
          en: 'Architected an Angular onboarding application with a Node.js backend, a custom content authoring tool, and reusable workflows for creating multi-step onboarding courses.',
          es: 'Diseñé una aplicación de onboarding en Angular con backend en Node.js, editor de contenidos a medida y flujos reutilizables para crear cursos de incorporación en varios pasos.',
          de: 'Entwarf eine Angular-Onboarding-Anwendung mit Node.js-Backend, maßgeschneidertem Content-Authoring-Tool und wiederverwendbaren Workflows für mehrstufige Onboarding-Kurse.',
        },
        tags: ['architect'],
      },
      {
        text: {
          en: 'Partnered with the Lead Architect on platform architecture and full-stack delivery, mentoring junior engineers in a fast-paced startup.',
          es: 'Colaboré con el Lead Architect en la arquitectura de plataforma y entrega full-stack, mentorizando a ingenieros junior en una startup de ritmo rápido.',
          de: 'Arbeitete eng mit dem Lead Architect an Plattformarchitektur und Full-Stack-Umsetzung und begleitete Junior Engineers im dynamischen Startup-Umfeld.',
        },
        tags: ['architect', 'leadership'],
      },
    ],
  },
  {
    id: 'tcs',
    company: 'Tata Consultancy Services',
    role: {
      en: 'Full Stack Engineer',
      es: 'Full Stack Engineer',
      de: 'Full Stack Engineer',
    },
    period: {
      en: '06/2017 – 09/2020',
      es: '06/2017 – 09/2020',
      de: '06/2017 – 09/2020',
    },
    location: { en: 'Montevideo, Uruguay', es: 'Montevideo, Uruguay', de: 'Montevideo, Uruguay' },
    shortLocation: { en: 'TCS · Montevideo', es: 'TCS · Montevideo', de: 'TCS · Montevideo' },
    filterTags: ['cloud'],
    cardSummary: {
      en: 'Built secure, high-throughput enterprise apps & RESTful APIs (Java, C#, React, Angular) and served as primary developer on Carnival HUB’s Android app (5M+ installs, 4.6★).',
      es: 'Construí aplicaciones empresariales y APIs REST seguras de alto rendimiento (Java, C#, React, Angular) y fui el desarrollador principal de Carnival HUB en Android (5M+ descargas, 4.6★).',
      de: 'Entwickelte sichere, durchsatzstarke Enterprise-Apps & REST-APIs (Java, C#, React, Angular) und war Hauptentwickler der Carnival HUB Android-App (5M+ Installationen, 4,6★).',
    },
    highlights: [
      { en: '5M+ installs', es: '5M+ descargas', de: '5M+ Installationen' },
      { en: '4.6★ (183K+ reviews)', es: '4.6★ (183K+ reseñas)', de: '4.6★ (183K+ Bewertungen)' },
      { en: 'Java / C# / React / Angular', es: 'Java / C# / React / Angular', de: 'Java / C# / React / Angular' },
    ],
    bullets: [
      {
        text: {
          en: 'Built full-stack enterprise applications and scalable RESTful Web APIs in Java, C#, React, and Angular—delivering secure, high-throughput systems with distributed international teams.',
          es: 'Construí aplicaciones empresariales full-stack y APIs Web REST escalables en Java, C#, React y Angular, entregando sistemas seguros y de alto rendimiento junto a equipos internacionales distribuidos.',
          de: 'Entwickelte Full-Stack-Unternehmensanwendungen und skalierbare RESTful Web APIs in Java, C#, React und Angular – sichere, durchsatzstarke Systeme mit verteilten internationalen Teams.',
        },
        tags: ['architect'],
      },
      {
        text: {
          en: 'Primary developer on Carnival HUB, Carnival Cruise Line’s Android guest app (native wrapper hosting native and hybrid Ionic modules)—reaching 5M+ Google Play installs and a 4.6-star rating across 183K+ reviews.',
          es: 'Desarrollador principal de Carnival HUB, la app Android para pasajeros de Carnival Cruise Line (wrapper nativo con módulos nativos e híbridos Ionic), superando 5M+ descargas en Google Play y 4.6★ en más de 183K reseñas.',
          de: 'Hauptentwickler von Carnival HUB, der Android-Gäste-App von Carnival Cruise Line (nativer Wrapper mit nativen und hybriden Ionic-Modulen) – über 5M+ Google-Play-Installationen und 4,6★ bei 183K+ Bewertungen.',
        },
        tags: ['architect', 'leadership'],
        metric: { en: '5M+ installs · 4.6★', es: '5M+ descargas · 4.6★', de: '5M+ Installs · 4.6★' },
      },
    ],
  },
  {
    id: 'etecsa',
    company: 'ETECSA',
    role: {
      en: 'Senior Software Engineer',
      es: 'Senior Software Engineer',
      de: 'Senior Software Engineer',
    },
    period: {
      en: '11/2011 – 09/2017',
      es: '11/2011 – 09/2017',
      de: '11/2011 – 09/2017',
    },
    location: { en: 'Havana, Cuba', es: 'La Habana, Cuba', de: 'Havanna, Kuba' },
    shortLocation: { en: 'ETECSA · Havana', es: 'ETECSA · La Habana', de: 'ETECSA · Havanna' },
    filterTags: ['cloud'],
    cardSummary: {
      en: 'Senior Software Engineer in Havana, Cuba.',
      es: 'Senior Software Engineer en La Habana, Cuba.',
      de: 'Senior Software Engineer in Havanna, Kuba.',
    },
    highlights: [],
    bullets: [],
  },
];

export const TOOLBOX_PILLARS: ToolboxPillar[] = [
  {
    id: 'leadership-ai',
    eyebrow: { en: 'LEADERSHIP & AI', es: 'LIDERAZGO E IA', de: 'FÜHRUNG & KI' },
    title: {
      en: 'Leadership & Product Delivery',
      es: 'Liderazgo y Entrega de Producto',
      de: 'Führung & Product Delivery',
    },
    body: {
      en: 'Team turnarounds, 1-on-1 coaching, distributed internal and offshore teams, agentic AI guardrails with HITL verification, and compliant system design.',
      es: 'Recuperación de equipos, mentoría 1-on-1, equipos internos y offshore distribuidos, guardrails de IA agéntica con verificación HITL y arquitecturas conformes a regulación.',
      de: 'Team-Turnarounds, 1-on-1-Coaching, verteilte interne und Offshore-Teams, Agentic-AI-Guardrails mit HITL-Prüfung sowie regelkonformes Systemdesign.',
    },
  },
  {
    id: 'stack-cloud',
    eyebrow: { en: 'STACK & CLOUD', es: 'STACK Y CLOUD', de: 'STACK & CLOUD' },
    title: {
      en: 'Cloud & Engineering Stack',
      es: 'Cloud y Stack Técnico',
      de: 'Cloud & Engineering-Stack',
    },
    body: {
      en: 'Java, TypeScript/Node.js, Python (Django), C#/.NET, Angular, React, Android; AWS, Docker, Kubernetes, GitHub Actions, Jenkins, RESTful APIs.',
      es: 'Java, TypeScript/Node.js, Python (Django), C#/.NET, Angular, React, Android; AWS, Docker, Kubernetes, GitHub Actions, Jenkins, APIs RESTful.',
      de: 'Java, TypeScript/Node.js, Python (Django), C#/.NET, Angular, React, Android; AWS, Docker, Kubernetes, GitHub Actions, Jenkins, RESTful APIs.',
    },
  },
  {
    id: 'foundation',
    eyebrow: { en: 'FOUNDATION', es: 'BASE', de: 'FUNDAMENT' },
    title: {
      en: 'Education & Languages',
      es: 'Formación e Idiomas',
      de: 'Ausbildung & Sprachen',
    },
    body: {
      en: 'Engineer’s Degree in Computer Science (Universidad de las Ciencias Informáticas, Havana, 2006–2011). Spanish (Native), English (Full professional), German (Basic, A1).',
      es: 'Ingeniería en Ciencias Informáticas (Universidad de las Ciencias Informáticas, La Habana, 2006–2011). Español (Nativo), Inglés (Nivel profesional completo), Alemán (Básico, A1).',
      de: 'Ingenieurstudium der Informatik (Universidad de las Ciencias Informáticas, Havanna, 2006–2011). Spanisch (Muttersprache), Englisch (Verhandlungssicher), Deutsch (Grundkenntnisse, A1).',
    },
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'engineering-management',
    title: {
      en: 'Engineering Management & Mentorship',
      es: 'Gestión de Ingeniería y Mentoría',
      de: 'Engineering Management & Mentoring',
    },
    lens: 'leadership',
    summary: {
      en: 'Rebuilding underperforming units, coaching engineers 1-on-1, and guiding distributed internal and offshore teams.',
      es: 'Recuperar equipos estancados, acompañar en sesiones 1-on-1 y coordinar equipos distribuidos internos y offshore.',
      de: 'Strauchelnde Teams wieder auf Tempo bringen, Engineers im 1-on-1 coachen und verteilte interne sowie Offshore-Teams führen.',
    },
    skills: [
      { name: 'Team turnarounds', tier: 'Core', roleIds: ['eqs-em'] },
      { name: '1-on-1 coaching', tier: 'Core', roleIds: ['eqs-em', 'eqs-sfe', 'elearnio'] },
      { name: 'Agile delivery execution', tier: 'Core', roleIds: ['bmw-fto', 'eqs-em'] },
      { name: 'Standardized engineering practices', tier: 'Core', roleIds: ['bmw-subpo', 'eqs-em'] },
      { name: 'Distributed internal & offshore teams', tier: 'Core', roleIds: ['bmw-subpo', 'bmw-fto'] },
    ],
  },
  {
    id: 'cloud-apis',
    title: {
      en: 'Cloud-Based Architectures & APIs',
      es: 'Arquitecturas Cloud y APIs',
      de: 'Cloud-Architekturen & APIs',
    },
    lens: 'architect',
    summary: {
      en: 'Moving legacy monoliths to cloud-native Java microservices with clean service boundaries and strict data consistency.',
      es: 'Llevar monolitos legados a microservicios Java cloud-native con límites claros de servicio y consistencia estricta de datos.',
      de: 'Legacy-Monolithen in cloud-native Java-Microservices überführen – mit klaren Servicegrenzen und strikter Datenkonsistenz.',
    },
    skills: [
      { name: 'Cloud-native Java microservices', tier: 'Core', roleIds: ['bmw-subpo', 'bmw-fto'] },
      { name: 'Legacy monolith modernization', tier: 'Core', roleIds: ['bmw-subpo', 'eqs-sfe'] },
      { name: 'Service boundaries & API contracts', tier: 'Core', roleIds: ['bmw-subpo', 'bmw-fto'] },
      { name: 'RESTful APIs', tier: 'Core', roleIds: ['tcs'] },
      { name: 'Strict data consistency', tier: 'Core', roleIds: ['bmw-subpo'] },
      { name: 'High-availability systems', tier: 'Core', roleIds: ['bmw-subpo', 'bmw-fto'] },
    ],
  },
  {
    id: 'operational-excellence',
    title: {
      en: 'Operational Excellence & Automation',
      es: 'Excelencia Operativa y Automatización',
      de: 'Operational Excellence & Automatisierung',
    },
    lens: 'both',
    summary: {
      en: 'Guarded agentic AI workflows with HITL checks alongside CI/CD, automated regression testing, and safe rollbacks.',
      es: 'Flujos de IA agéntica con verificación humana junto a CI/CD, regresión automatizada y rollbacks seguros.',
      de: 'Abgesicherte Agentic-AI-Workflows mit HITL-Checks plus CI/CD, automatisierte Regressionstests und sichere Rollbacks.',
    },
    skills: [
      { name: 'Dev process optimization', tier: 'Core', roleIds: ['bmw-subpo', 'eqs-em'] },
      { name: 'Agentic AI workflows (HITL)', tier: 'Core', roleIds: ['bmw-subpo'] },
      { name: 'CI/CD (AWS, Docker, Kubernetes)', tier: 'Core', roleIds: ['bmw-subpo', 'eqs-sfe'] },
      { name: 'GitHub Actions & Jenkins', tier: 'Core', roleIds: ['bmw-subpo', 'eqs-sfe'] },
      { name: 'Regression testing', tier: 'Core', roleIds: ['bmw-subpo', 'eqs-sfe'] },
      { name: 'Feature flags & rollback strategies', tier: 'Core', roleIds: ['bmw-subpo', 'eqs-sfe'] },
    ],
  },
  {
    id: 'regulated-product',
    title: {
      en: 'Regulated Environments & Product Partnership',
      es: 'Entornos Regulados y Trabajo con Producto',
      de: 'Regulierte Umfelder & Produktpartnerschaft',
    },
    lens: 'leadership',
    summary: {
      en: 'Harmonizing regulatory rules with platform reality, prioritizing with usage data, and aligning Product and business.',
      es: 'Encajar reglas regulatorias con la realidad de la plataforma, priorizar con datos de uso y alinear Producto y negocio.',
      de: 'Regulatorik mit Plattformgrenzen in Einklang bringen, per Nutzungsdaten priorisieren und Produkt mit Fachbereichen abstimmen.',
    },
    skills: [
      { name: 'Compliant system architectures', tier: 'Core', roleIds: ['bmw-subpo', 'bmw-fto'] },
      { name: 'Compliance / RegTech SaaS', tier: 'Core', roleIds: ['eqs-em', 'eqs-sfe'] },
      { name: 'Analytics-driven prioritization', tier: 'Core', roleIds: ['eqs-em'] },
      { name: 'Multi-step onboarding (HR/e-learning)', tier: 'Core', roleIds: ['elearnio'] },
      { name: 'Product & business alignment', tier: 'Core', roleIds: ['bmw-subpo', 'bmw-fto'] },
    ],
  },
  {
    id: 'technical-design',
    title: {
      en: 'Technical Design & Engineering Stack',
      es: 'Diseño Técnico y Stack de Ingeniería',
      de: 'Technisches Design & Engineering-Stack',
    },
    lens: 'architect',
    summary: {
      en: 'Weighing architectural trade-offs, writing clear RFCs and specs, reviewing code, and shipping across backend, web, and mobile.',
      es: 'Evaluar compromisos de arquitectura, escribir RFCs y specs claras, hacer code reviews y construir entre backend, web y móvil.',
      de: 'Architektur-Trade-offs abwägen, klare RFCs und Specs schreiben, Code Reviews führen und über Backend, Web und Mobile liefern.',
    },
    skills: [
      { name: 'Architectural trade-offs & RFCs', tier: 'Core', roleIds: ['bmw-subpo', 'bmw-fto'] },
      { name: 'Code reviews', tier: 'Core', roleIds: ['eqs-sfe'] },
      { name: 'Java', tier: 'Core', roleIds: ['bmw-subpo', 'tcs'] },
      { name: 'TypeScript / Node.js', tier: 'Core', roleIds: ['elearnio', 'eqs-sfe'] },
      { name: 'Python (Django)', tier: 'Proficient', roleIds: ['etecsa'] },
      { name: 'C# / .NET', tier: 'Proficient', roleIds: ['tcs'] },
      { name: 'Angular & React', tier: 'Core', roleIds: ['eqs-sfe', 'elearnio', 'tcs'] },
      { name: 'Android', tier: 'Proficient', roleIds: ['tcs'] },
    ],
  },
];

export const ABOUT_NARRATIVE: {
  p1: LocalizedText;
  p2: LocalizedText;
  quote: LocalizedText;
} = {
  p1: {
    en: 'Most engineering CVs read like a laundry list of frameworks. In reality, the hardest problems I’ve tackled were never about syntax—they were about getting distributed internal and offshore teams pulling in the same direction, using real analytics to earn permission to delete dead features, or putting sensible guardrails around AI before it touches regulated production code.',
    es: 'La mayoría de los CV técnicos parecen una lista interminable de frameworks. En realidad, los problemas más difíciles que me ha tocado resolver nunca fueron de sintaxis: fueron alinear a equipos distribuidos internos y offshore, usar métricas reales para atrevernos a borrar funciones muertas o ponerle límites claros a la IA antes de que toque código regulado en producción.',
    de: 'Die meisten Entwickler-Lebensläufe lesen sich wie eine endlose Liste von Frameworks. In Wirklichkeit ging es bei den kniffligsten Problemen, die ich gelöst habe, nie um Syntax – sondern darum, verteilte interne und Offshore-Teams auf dieselbe Linie zu bringen, mit echten Nutzungsdaten ungenutzte Features abzuschalten oder KI sauber abzusichern, bevor sie regulierten Produktivcode anfasst.',
  },
  p2: {
    en: 'I earned my Computer Science degree in Havana at the Universidad de las Ciencias Informáticas and worked as a Senior Software Engineer at ETECSA before moving to Montevideo to build enterprise APIs and Carnival Cruise Line’s Android guest app at TCS. In 2020 I relocated to Germany—starting at elearnio in Berlin, stepping into Engineering Management at EQS Group (Compliance/RegTech SaaS) in Munich, and now leading cloud modernization and guarded agentic AI as IT SubProduct Owner at BMW Group - Financial Services.',
    es: 'Estudié Ingeniería en Ciencias Informáticas en La Habana en la Universidad de las Ciencias Informáticas y trabajé como Senior Software Engineer en ETECSA antes de mudarme a Montevideo para desarrollar APIs empresariales y la app Android de Carnival Cruise Line en TCS. En 2020 me trasladé a Alemania: empecé en elearnio en Berlín, di el salto a Engineering Management en EQS Group (Compliance/RegTech SaaS) en Múnich y hoy lidero modernización cloud e IA agéntica con guardrails como IT SubProduct Owner en BMW Group - Financial Services.',
    de: 'Nach meinem Informatikstudium an der Universidad de las Ciencias Informáticas in Havanna und meiner Zeit als Senior Software Engineer bei ETECSA zog ich nach Montevideo, um bei TCS Enterprise-APIs und die Android-App für Carnival Cruise Line zu bauen. 2020 kam der Schritt nach Deutschland: erst bei elearnio in Berlin, dann als Engineering Manager bei der EQS Group (Compliance/RegTech SaaS) in München und heute als IT SubProduct Owner bei BMW Group - Financial Services.',
  },
  quote: {
    en: '“Good engineering leadership feels calm: clear contracts, fast feedback loops, and no heroics on Friday afternoon.”',
    es: '«El buen liderazgo técnico se siente tranquilo: contratos claros, feedback rápido y cero heroicidades un viernes por la tarde.»',
    de: '„Gutes Engineering Leadership fühlt sich unaufgeregt an: klare Verträge, schnelles Feedback und keine Feuerwehraktionen am Freitagnachmittag.“',
  },
};

export const OPERATING_PRINCIPLES: OperatingPrinciple[] = [
  {
    badge: {
      en: '01 · Guarded AI workflows',
      es: '01 · IA con guardrails',
      de: '01 · Abgesicherte KI-Workflows',
    },
    body: {
      en: 'Automate delivery steps with clear output-validation guardrails, confidence thresholds, and human-in-the-loop verification boundaries.',
      es: 'Automatizar el flujo de desarrollo con guardrails de validación, umbrales de confianza y verificación humana (HITL) antes de producción.',
      de: 'Entwicklungs-Workflows automatisieren – mit klaren Output-Validierungs-Guardrails, Konfidenzschwellen und Human-in-the-Loop-Prüfgrenzen.',
    },
  },
  {
    badge: {
      en: '02 · Measure, then prune',
      es: '02 · Medir y luego podar',
      de: '02 · Erst messen, dann streichen',
    },
    body: {
      en: 'Real usage data beats roadmap opinions. Dropping unused modules frees up time for work that actually matters.',
      es: 'Los datos reales de uso valen más que las opiniones sobre el roadmap. Retirar lo que nadie usa deja tiempo para lo que sí aporta valor.',
      de: 'Echte Nutzungsdaten schlagen Bauchgefühl auf der Roadmap. Ungenutzte Module abzuschalten schafft Platz für Dinge, die wirklich zählen.',
    },
  },
  {
    badge: {
      en: '03 · Clarity over ceremony',
      es: '03 · Claridad sobre ceremonia',
      de: '03 · Klarheit geht vor',
    },
    body: {
      en: 'Clear written specs, RFCs, and shared design systems let distributed internal and offshore teams move fast without living in meetings.',
      es: 'Especificaciones escritas, RFCs y sistemas de diseño compartidos dejan avanzar a equipos internos y offshore sin vivir en reuniones.',
      de: 'Klare Spezifikationen, RFCs und gemeinsame Design-Systeme geben verteilten internen und Offshore-Teams Tempo – ohne Meeting-Marathon.',
    },
  },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'munich',
    city: 'Munich',
    countryCode: 'MUNICH, DE',
    countryLabel: { en: 'Germany', es: 'Alemania', de: 'Deutschland' },
    period: { en: '2021 – PRESENT', es: '2021 – PRESENTE', de: '2021 – HEUTE' },
    organization: 'BMW Group - Financial Services & EQS Group',
    role: {
      en: 'Engineering Manager → Feature Team Owner → IT SubProduct Owner',
      es: 'Engineering Manager → Feature Team Owner → IT SubProduct Owner',
      de: 'Engineering Manager → Feature Team Owner → IT SubProduct Owner',
    },
    coords: { x: 545, y: 145 },
    summary: {
      en: 'Stepped into Engineering Management at EQS Group (+20% team speed), then joined BMW Group - Financial Services where I lead AWS cloud migrations (-20% cost, -60% deploy time) and guarded agentic AI workflows (-30% dev time).',
      es: 'Pasé a Engineering Management en EQS Group (+20% de velocidad) y luego llegué a BMW Group - Financial Services, donde lidero migraciones cloud en AWS (-20% costos, -60% despliegue) y flujos de IA agéntica (-30% tiempo dev).',
      de: 'Einstieg ins Engineering Management bei der EQS Group (+20% Teamtempo), danach Wechsel zu BMW Group - Financial Services für AWS-Cloud-Migrationen (-20% Kosten, -60% Deployment-Zeit) und abgesicherte Agentic AI (-30% Entwicklungszeit).',
    },
  },
  {
    id: 'berlin',
    city: 'Berlin',
    countryCode: 'BERLIN, DE',
    countryLabel: { en: 'Germany', es: 'Alemania', de: 'Deutschland' },
    period: { en: '2020 – 2021', es: '2020 – 2021', de: '2020 – 2021' },
    organization: 'elearnio',
    role: {
      en: 'Senior Frontend Developer',
      es: 'Senior Frontend Developer',
      de: 'Senior Frontend Developer',
    },
    coords: { x: 515, y: 120 },
    summary: {
      en: 'Moved to Germany in 2020 to build an Angular onboarding app with a Node.js backend, custom content authoring tool, and reusable multi-step course workflows.',
      es: 'Me mudé a Alemania en 2020 para diseñar una app de onboarding en Angular con backend Node.js, editor propio de contenidos y flujos reutilizables para cursos multipaso.',
      de: '2020 nach Deutschland gezogen, um eine Angular-Onboarding-App mit Node.js-Backend, eigenem Authoring-Tool und wiederverwendbaren Kurs-Workflows aufzubauen.',
    },
  },
  {
    id: 'montevideo',
    city: 'Montevideo',
    countryCode: 'MONTEVIDEO, UY',
    countryLabel: { en: 'Uruguay', es: 'Uruguay', de: 'Uruguay' },
    period: { en: '2017 – 2020', es: '2017 – 2020', de: '2017 – 2020' },
    organization: 'Tata Consultancy Services',
    role: {
      en: 'Full Stack Engineer',
      es: 'Full Stack Engineer',
      de: 'Full Stack Engineer',
    },
    coords: { x: 295, y: 315 },
    summary: {
      en: 'Primary developer on Carnival Cruise Line’s HUB Android app (5M+ installs, 4.6★) alongside secure, high-throughput enterprise apps and RESTful APIs in Java, C#, React, and Angular.',
      es: 'Desarrollador principal de la app Android Carnival HUB (5M+ descargas, 4.6★), además de aplicaciones empresariales y APIs REST seguras en Java, C#, React y Angular.',
      de: 'Hauptentwickler der Carnival HUB Android-App (5M+ Installationen, 4,6★) sowie sicherer, durchsatzstarker Enterprise-Apps und REST-APIs in Java, C#, React und Angular.',
    },
  },
  {
    id: 'havana',
    city: 'Havana',
    countryCode: 'HAVANA, CU',
    countryLabel: { en: 'Cuba', es: 'Cuba', de: 'Kuba' },
    period: { en: '2006 – 2017', es: '2006 – 2017', de: '2006 – 2017' },
    organization: 'Universidad de las Ciencias Informáticas & ETECSA',
    role: {
      en: 'Engineer’s Degree in Computer Science & Senior Software Engineer',
      es: 'Ingeniería en Ciencias Informáticas y Senior Software Engineer',
      de: 'Ingenieurstudium der Informatik & Senior Software Engineer',
    },
    coords: { x: 185, y: 205 },
    summary: {
      en: 'Completed my Engineer’s Degree in Computer Science at Universidad de las Ciencias Informáticas (2006–2011), then worked six years as a Senior Software Engineer at ETECSA in Havana.',
      es: 'Completé mi Ingeniería en Ciencias Informáticas en la Universidad de las Ciencias Informáticas (2006–2011) y trabajé seis años como Senior Software Engineer en ETECSA en La Habana.',
      de: 'Abschluss meines Informatikstudiums an der Universidad de las Ciencias Informáticas (2006–2011), danach sechs Jahre als Senior Software Engineer bei ETECSA in Havanna.',
    },
  },
];

export const SCHEMATICS: Record<string, SchematicData> = {
  'agentic-ai': {
    id: 'agentic-ai',
    title: {
      en: 'Guarded Agentic AI Delivery Pipeline',
      es: 'Pipeline de IA Agéntica con Guardrails',
      de: 'Abgesicherte Agentic-AI-Delivery-Pipeline',
    },
    nodes: [
      {
        id: 'context',
        shortTitle: { en: 'Workflow Automation', es: 'Automatización', de: 'Workflow-Automatisierung' },
        kind: { en: 'Pipeline Trigger', es: 'Inicio del Flujo', de: 'Pipeline-Einstieg' },
        title: {
          en: 'Automated Development Workflows',
          es: 'Flujos de Desarrollo Automatizados',
          de: 'Automatisierte Entwicklungs-Workflows',
        },
        detail: {
          en: 'Mapped repetitive delivery tasks to agentic AI pipeline stages with clear written specs—cutting development time by 30% without adding review noise.',
          es: 'Llevamos tareas repetitivas de entrega a etapas automatizadas con especificaciones escritas claras, reduciendo el tiempo de desarrollo un 30% sin saturar las revisiones.',
          de: 'Wiederkehrende Entwicklungsaufgaben in klare Pipeline-Schritte mit eindeutigen Spezifikationen überführt – und die Entwicklungszeit so um 30% verkürzt.',
        },
        practices: [
          { en: 'Written RFCs & specs', es: 'RFCs y specs escritas', de: 'Schriftliche RFCs & Specs' },
          { en: 'Repeatable SDLC workflows', es: 'Flujos SDLC repetibles', de: 'Wiederholbare SDLC-Workflows' },
          { en: '-30% development time', es: '-30% tiempo de desarrollo', de: '-30% Entwicklungszeit' },
        ],
      },
      {
        id: 'agent',
        shortTitle: { en: 'Platform Standards', es: 'Estándares', de: 'Plattform-Standards' },
        kind: { en: 'Compliance Layer', es: 'Reglas de Plataforma', de: 'Compliance-Ebene' },
        title: {
          en: 'Compliant System Architectures',
          es: 'Arquitecturas de Sistemas Conformes',
          de: 'Regelkonforme Systemarchitekturen',
        },
        detail: {
          en: 'Harmonized regulatory rules with platform constraints and standardized engineering practices across teams, lifting operational efficiency by 40% within 12 months.',
          es: 'Encajamos las exigencias regulatorias con los límites de la plataforma y estandarizamos prácticas entre equipos, logrando un 40% más de eficiencia operativa en 12 meses.',
          de: 'Regulatorische Vorgaben mit Plattformgrenzen in Einklang gebracht und Engineering-Praktiken teamübergreifend standardisiert (+40% Effizienz in 12 Monaten).',
        },
        practices: [
          { en: 'Regulatory alignment', es: 'Cumplimiento normativo', de: 'Regulatorische Vorgaben' },
          { en: 'Standardized practices', es: 'Prácticas estandarizadas', de: 'Standardisierte Praktiken' },
          { en: '+40% efficiency in 12 mo', es: '+40% eficiencia en 12 meses', de: '+40% Effizienz in 12 Mon.' },
        ],
      },
      {
        id: 'confidence',
        shortTitle: { en: 'Confidence Gate', es: 'Umbral de Confianza', de: 'Konfidenz-Gate' },
        kind: { en: 'Decision Threshold', es: 'Umbral de Decisión', de: 'Entscheidungsschwelle' },
        title: {
          en: 'Confidence Thresholds',
          es: 'Umbrales de Confianza',
          de: 'Konfidenzschwellen',
        },
        detail: {
          en: 'Clear confidence thresholds decide when an agent’s output can move forward and when uncertainty triggers an immediate handoff to an engineer.',
          es: 'Umbrales claros de confianza deciden cuándo una salida puede seguir sola y cuándo cualquier duda escala al instante a revisión humana.',
          de: 'Klare Konfidenzschwellen regeln, wann ein Ergebnis automatisch weiterläuft und wann Unsicherheit sofort an einen Menschen übergeben wird.',
        },
        practices: [
          { en: 'Escalation thresholds', es: 'Reglas de escalado', de: 'Eskalationsregeln' },
          { en: 'Deterministic fallbacks', es: 'Fallbacks deterministas', de: 'Deterministische Fallbacks' },
          { en: 'Risk-tiered routing', es: 'Enrutado por riesgo', de: 'Risikobasiertes Routing' },
        ],
      },
      {
        id: 'guardrails',
        shortTitle: { en: 'Validation Guardrails', es: 'Guardrails de Validación', de: 'Validierungs-Guardrails' },
        kind: { en: 'Automated Checks', es: 'Chequeos Automáticos', de: 'Automatisierte Checks' },
        title: {
          en: 'Output-Validation Guardrails',
          es: 'Guardrails de Validación de Salida',
          de: 'Output-Validierungs-Guardrails',
        },
        detail: {
          en: 'Every generated change runs through automated API contract, regression, and compliance checks before it lands in a teammate’s review queue.',
          es: 'Todo cambio generado pasa primero por pruebas automáticas de contratos API, regresión y cumplimiento normativo antes de llegar a revisión.',
          de: 'Jede generierte Änderung durchläuft automatische API-Vertrags-, Regressions- und Compliance-Checks, bevor sie im Team-Review landet.',
        },
        practices: [
          { en: 'API contract verification', es: 'Verificación de contratos API', de: 'API-Vertragsprüfung' },
          { en: 'Automated regression checks', es: 'Pruebas de regresión', de: 'Automatisierte Regressionstests' },
          { en: 'Compliance checks', es: 'Controles normativos', de: 'Compliance-Prüfungen' },
        ],
      },
      {
        id: 'hitl',
        shortTitle: { en: 'HITL Checkpoint', es: 'Control HITL', de: 'HITL-Checkpoint' },
        kind: { en: 'Human Verification', es: 'Verificación Humana', de: 'Menschliche Prüfung' },
        title: {
          en: 'Human-in-the-Loop Verification',
          es: 'Verificación Human-in-the-Loop',
          de: 'Human-in-the-Loop-Verifikation',
        },
        detail: {
          en: 'Explicit human-in-the-loop verification boundaries keep engineers in charge of API contracts, schema changes, and production releases across distributed teams.',
          es: 'Límites claros de verificación humana (HITL) mantienen a los ingenieros al mando de contratos API, cambios de esquema y salidas a producción en equipos distribuidos.',
          de: 'Klare Human-in-the-Loop-Prüfgrenzen lassen Engineers bei API-Verträgen, Schemaänderungen und Produktiv-Releases in verteilten Teams stets am Steuer.',
        },
        practices: [
          { en: 'Verification boundaries', es: 'Límites de verificación', de: 'Klare Prüfgrenzen' },
          { en: 'Code & peer review', es: 'Code review entre pares', de: 'Peer & Code Review' },
          { en: 'Production accountability', es: 'Control en producción', de: 'Verantwortung in Produktion' },
        ],
      },
    ],
  },
  'aws-migration': {
    id: 'aws-migration',
    title: {
      en: 'Monolith to Cloud-Native AWS Java',
      es: 'De Monolito a Java Cloud-Native en AWS',
      de: 'Vom Monolithen zu Cloud-Native AWS Java',
    },
    nodes: [
      {
        id: 'monolith',
        shortTitle: { en: 'Legacy Monolith', es: 'Monolito Legado', de: 'Legacy-Monolith' },
        kind: { en: 'Baseline System', es: 'Sistema Base', de: 'Ausgangssystem' },
        title: {
          en: 'Regulated Enterprise Monolith',
          es: 'Monolito Empresarial Regulado',
          de: 'Regulierter Enterprise-Monolith',
        },
        detail: {
          en: 'Mapped out high-availability financial services workloads, tight couplings, and compliance requirements before carving up any service boundaries.',
          es: 'Analizamos cargas de alta disponibilidad, dependencias acopladas y reglas de cumplimiento antes de cortar límites entre servicios.',
          de: 'Hochverfügbare Financial-Services-Workloads, enge Kopplungen und Compliance-Vorgaben sauber durchleuchtet, bevor wir Servicegrenzen gezogen haben.',
        },
        practices: [
          { en: 'NFR trade-off analysis', es: 'Análisis de trade-offs RNF', de: 'NFR-Trade-off-Analyse' },
          { en: 'Compliance mapping', es: 'Mapeo de cumplimiento', de: 'Compliance-Mapping' },
          { en: 'Dependency audit', es: 'Auditoría de dependencias', de: 'Abhängigkeits-Audit' },
        ],
      },
      {
        id: 'phased-rfc',
        shortTitle: { en: 'Phased RFC Plan', es: 'Plan RFC por Fases', de: 'Phasen-RFC-Plan' },
        kind: { en: 'Cross-Team Alignment', es: 'Alineación Multi-Equipo', de: 'Team-Abstimmung' },
        title: {
          en: 'Phased Refactoring & API Contracts',
          es: 'Refactorización por Fases y Contratos API',
          de: 'Schrittweises Refactoring & API-Verträge',
        },
        detail: {
          en: 'Broke the migration into safe phases and kept distributed internal and offshore teams aligned through written specs, explicit API contracts, and backlog trade-offs.',
          es: 'Dividimos la migración en fases seguras y mantuvimos alineados a equipos distribuidos internos y offshore con specs escritas, contratos API explícitos y disciplina de backlog.',
          de: 'Die Migration in sichere Phasen zerlegt und verteilte interne sowie Offshore-Teams über schriftliche Specs, explizite API-Verträge und klare Backlog-Trade-offs auf Linie gehalten.',
        },
        practices: [
          { en: 'Service boundary design', es: 'Diseño de límites de servicio', de: 'Servicegrenzen-Design' },
          { en: 'Explicit API contracts', es: 'Contratos API explícitos', de: 'Explizite API-Verträge' },
          { en: 'Backlog trade-off discipline', es: 'Disciplina de backlog', de: 'Backlog-Disziplin' },
        ],
      },
      {
        id: 'k8s-java',
        shortTitle: { en: 'AWS Java Services', es: 'Servicios Java AWS', de: 'AWS Java Services' },
        kind: { en: 'Cloud Architecture', es: 'Arquitectura Cloud', de: 'Cloud-Architektur' },
        title: {
          en: 'Docker & Kubernetes Java Microservices',
          es: 'Microservicios Java en Docker y Kubernetes',
          de: 'Docker- & Kubernetes-Java-Microservices',
        },
        detail: {
          en: 'Moved the monolith and smaller microservices onto AWS as cloud-native Java services on Docker and Kubernetes, preserving strict data consistency.',
          es: 'Migramos el monolito y varios microservicios menores a AWS como servicios Java cloud-native sobre Docker y Kubernetes, manteniendo la consistencia estricta de datos.',
          de: 'Den Monolithen und kleinere Microservices als cloud-native Java-Services auf Docker und Kubernetes nach AWS überführt – bei strikter Datenkonsistenz.',
        },
        practices: [
          { en: 'Cloud-native Java', es: 'Java cloud-native', de: 'Cloud-Native Java' },
          { en: 'Docker & Kubernetes', es: 'Docker y Kubernetes', de: 'Docker & Kubernetes' },
          { en: 'Strict data consistency', es: 'Consistencia estricta', de: 'Strikte Datenkonsistenz' },
        ],
      },
      {
        id: 'release-gov',
        shortTitle: { en: 'Safe Rollouts', es: 'Despliegues Seguros', de: 'Sichere Rollouts' },
        kind: { en: 'Production Delivery', es: 'Entrega en Producción', de: 'Produktions-Delivery' },
        title: {
          en: 'Higher Availability & Faster Rollouts',
          es: 'Mayor Disponibilidad y Menos Costos',
          de: 'Höhere Verfügbarkeit & Schnellere Rollouts',
        },
        detail: {
          en: 'Achieved higher availability, faster rollouts and rollbacks, 20% lower infrastructure costs, and 60% shorter deployment time.',
          es: 'Logramos mayor disponibilidad, despliegues y rollbacks más rápidos, 20% menos costos de infraestructura y 60% menos tiempo de despliegue.',
          de: 'Erreichten höhere Verfügbarkeit, schnellere Rollouts und Rollbacks, 20% niedrigere Infrastrukturkosten sowie 60% kürzere Deployment-Zeit.',
        },
        practices: [
          { en: 'Higher availability', es: 'Mayor disponibilidad', de: 'Höhere Verfügbarkeit' },
          { en: 'Faster rollouts & rollbacks', es: 'Rollouts y rollbacks rápidos', de: 'Schnellere Rollouts/Rollbacks' },
          { en: '-20% cost · -60% deploy time', es: '-20% costo · -60% despliegue', de: '-20% Kosten · -60% Deploy' },
        ],
      },
    ],
  },
  'eqs-turnaround': {
    id: 'eqs-turnaround',
    title: {
      en: 'Design System, Micro-Frontends & Team Turnaround',
      es: 'Design System, Micro-Frontends y Recuperación de Equipo',
      de: 'Design System, Micro-Frontends & Team-Turnaround',
    },
    nodes: [
      {
        id: 'discovery',
        shortTitle: { en: 'Analytics & Discovery', es: 'Analítica y Discovery', de: 'Analytics & Discovery' },
        kind: { en: 'Product Decisions', es: 'Decisiones de Producto', de: 'Produktentscheidungen' },
        title: {
          en: 'Retiring Notes & Shipping Bulk Import',
          es: 'Retirar Notes y Lanzar Bulk Import',
          de: 'Notes Abschalten & Bulk Import Bauen',
        },
        detail: {
          en: 'Used usage analytics, adoption thresholds, and a deprecation memo backed by customer interviews to retire a rarely used Notes module in favor of Bulk Import—lifting adoption and satisfaction by 30%.',
          es: 'Usamos analítica de uso, umbrales de adopción y un memo de retiro basado en entrevistas para jubilar el módulo Notes (casi sin uso) y priorizar Bulk Import (+30% de adopción y satisfacción).',
          de: 'Nutzte Nutzungsanalysen, Adoption-Schwellenwerte und ein Deprecation-Memo aus Kundeninterviews, um das kaum genutzte Notes-Modul durch Bulk Import abzulösen (+30% Akzeptanz & Zufriedenheit).',
        },
        practices: [
          { en: 'Usage analytics thresholds', es: 'Umbrales de uso', de: 'Nutzungsschwellenwerte' },
          { en: 'Deprecation memo', es: 'Memo de retiro', de: 'Deprecation-Memo' },
          { en: '+30% adoption & satisfaction', es: '+30% adopción y satisfacción', de: '+30% Akzeptanz' },
        ],
      },
      {
        id: 'design-system',
        shortTitle: { en: 'Design System', es: 'Design System', de: 'Design System' },
        kind: { en: 'Shared UI Platform', es: 'Plataforma UI Compartida', de: 'Geteilte UI-Plattform' },
        title: {
          en: 'Framework-Agnostic Web Components',
          es: 'Web Components Agnósticos de Framework',
          de: 'Framework-agnostische Web Components',
        },
        detail: {
          en: 'Directed delivery of a framework-agnostic Web Components design system with a smaller team, reducing frontend maintenance overhead across core products.',
          es: 'Dirigí la entrega de un design system agnóstico en Web Components con un equipo reducido, bajando el mantenimiento frontend en los productos principales.',
          de: 'Steuerte die Lieferung eines framework-agnostischen Web-Components-Design-Systems mit einem kleineren Team und reduzierte den Frontend-Wartungsaufwand.',
        },
        practices: [
          { en: 'Framework-agnostic UI', es: 'UI agnóstica', de: 'Framework-agnostische UI' },
          { en: 'Smaller team delivery', es: 'Equipo compacto', de: 'Kompaktes Team' },
          { en: 'Lower maintenance overhead', es: 'Menor mantenimiento', de: 'Geringerer Wartungsaufwand' },
        ],
      },
      {
        id: 'micro-frontends',
        shortTitle: { en: 'Micro-Frontends', es: 'Micro-Frontends', de: 'Micro-Frontends' },
        kind: { en: 'Frontend Architecture', es: 'Arquitectura Frontend', de: 'Frontend-Architektur' },
        title: {
          en: 'Angular Monolith Decoupling',
          es: 'Desacoplamiento del Monolito Angular',
          de: 'Entkopplung des Angular-Monolithen',
        },
        detail: {
          en: 'Moved a legacy Angular monolith to micro-frontends alongside an AWS CI/CD pipeline (Docker, Kubernetes) with automated regression testing, feature flags, and clear rollback strategies.',
          es: 'Migramos un monolito Angular legado a micro-frontends junto a un pipeline CI/CD en AWS (Docker, Kubernetes) con pruebas automáticas, feature flags y rollbacks claros.',
          de: 'Einen Legacy-Angular-Monolithen in Micro-Frontends überführt – begleitet von AWS-CI/CD (Docker, Kubernetes) mit automatisierten Regressionstests, Feature Flags und klaren Rollbacks.',
        },
        practices: [
          { en: 'Independent team deploys', es: 'Despliegues independientes', de: 'Unabhängige Team-Deploys' },
          { en: 'AWS CI/CD & K8s', es: 'AWS CI/CD y K8s', de: 'AWS CI/CD & K8s' },
          { en: 'Feature flags & rollbacks', es: 'Feature flags y rollbacks', de: 'Feature Flags & Rollbacks' },
        ],
      },
      {
        id: 'coaching',
        shortTitle: { en: 'Team Turnaround', es: 'Recuperación del Equipo', de: 'Team-Turnaround' },
        kind: { en: 'People & Agile', es: 'Personas y Agilidad', de: 'Team & Agilität' },
        title: {
          en: 'Coaching, Hiring & Velocity',
          es: 'Mentoría, Contratación y Velocidad',
          de: 'Coaching, Hiring & Velocity',
        },
        detail: {
          en: 'Rebuilt an underperforming team into a high-velocity agile unit (+20% delivery speed) through 1-on-1 coaching, regular feedback, hiring, and better practices—earning promotion in 6 months.',
          es: 'Reconstruí un equipo de bajo rendimiento en una unidad ágil rápida (+20% velocidad) mediante mentoría 1-on-1, feedback continuo, contratación y mejores prácticas; ascendido en 6 meses.',
          de: 'Ein strauchelndes Team durch 1-on-1-Coaching, regelmäßiges Feedback, Hiring und bessere Praktiken auf +20% Liefergeschwindigkeit gebracht – Beförderung nach 6 Monaten.',
        },
        practices: [
          { en: 'Mentoring & hiring', es: 'Mentoría y contratación', de: 'Mentoring & Hiring' },
          { en: 'Promoted in 6 months', es: 'Ascenso en 6 meses', de: 'Beförderung in 6 Mon.' },
          { en: '+20% delivery speed', es: '+20% velocidad de entrega', de: '+20% Liefergeschwindigkeit' },
        ],
      },
    ],
  },
  'carnival-hub': {
    id: 'carnival-hub',
    title: {
      en: 'Carnival HUB Guest App & Enterprise APIs',
      es: 'App Carnival HUB y APIs Empresariales',
      de: 'Carnival HUB Gäste-App & Enterprise-APIs',
    },
    nodes: [
      {
        id: 'android-wrapper',
        shortTitle: { en: 'Android Host', es: 'Host Nativo Android', de: 'Nativer Android-Host' },
        kind: { en: 'Mobile Foundation', es: 'Base Móvil', de: 'Mobile-Fundament' },
        title: {
          en: 'Native Android Wrapper Architecture',
          es: 'Arquitectura del Wrapper Nativo Android',
          de: 'Native Android-Wrapper-Architektur',
        },
        detail: {
          en: 'Built the native Android wrapper handling lifecycle stability, navigation, and smooth integration across millions of guest devices.',
          es: 'Desarrollé el wrapper nativo Android encargado de la estabilidad del ciclo de vida, la navegación y una integración fiable en millones de dispositivos.',
          de: 'Den nativen Android-Wrapper gebaut, der auf Millionen Gästegeräten für stabile Lifecycles, saubere Navigation und zuverlässige Integration sorgt.',
        },
        practices: [
          { en: 'Native Android wrapper', es: 'Wrapper nativo Android', de: 'Nativer Android-Wrapper' },
          { en: 'High-scale reliability', es: 'Fiabilidad a gran escala', de: 'Hohe Zuverlässigkeit' },
          { en: 'Guest onboarding UX', es: 'UX de embarque clara', de: 'Klare Gäste-UX' },
        ],
      },
      {
        id: 'ionic-modules',
        shortTitle: { en: 'Native & Ionic', es: 'Nativo e Ionic', de: 'Nativ & Ionic' },
        kind: { en: 'Hybrid Modules', es: 'Módulos Híbridos', de: 'Hybride Module' },
        title: {
          en: 'Native + Hybrid Ionic Feature Modules',
          es: 'Módulos Nativos + Híbridos Ionic',
          de: 'Native + Hybride Ionic-Feature-Module',
        },
        detail: {
          en: 'Hosted native and hybrid Ionic modules inside the native wrapper so distributed product teams could ship guest features cleanly in parallel.',
          es: 'Integramos módulos nativos e híbridos en Ionic dentro del wrapper nativo para que equipos distribuidos lanzaran funciones a bordo en paralelo.',
          de: 'Native und hybride Ionic-Module im nativen Wrapper gehostet, damit verteilte Produktteams neue Gäste-Features parallel ausliefern konnten.',
        },
        practices: [
          { en: 'Hybrid Ionic integration', es: 'Integración híbrida Ionic', de: 'Hybride Ionic-Integration' },
          { en: 'Modular feature boundaries', es: 'Módulos desacoplados', de: 'Modulare Feature-Grenzen' },
          { en: 'Cross-platform reuse', es: 'Reutilización multiplataforma', de: 'Plattformübergreifend' },
        ],
      },
      {
        id: 'enterprise-apis',
        shortTitle: { en: 'Enterprise APIs', es: 'APIs Empresariales', de: 'Enterprise-APIs' },
        kind: { en: 'Full-Stack Delivery', es: 'Entrega Full-Stack', de: 'Full-Stack-Delivery' },
        title: {
          en: 'Secure, High-Throughput RESTful APIs',
          es: 'APIs REST Seguras de Alto Rendimiento',
          de: 'Sichere, durchsatzstarke RESTful APIs',
        },
        detail: {
          en: 'Built full-stack enterprise apps and scalable RESTful Web APIs in Java, C#, React, and Angular—delivering secure, high-throughput systems with distributed international teams.',
          es: 'Entregué aplicaciones empresariales full-stack y APIs REST escalables en Java, C#, React y Angular, construyendo sistemas seguros de alto rendimiento con equipos internacionales.',
          de: 'Full-Stack-Unternehmensanwendungen und skalierbare RESTful Web APIs in Java, C#, React und Angular gebaut – sichere, durchsatzstarke Systeme mit internationalen Teams.',
        },
        practices: [
          { en: 'Java & C# backends', es: 'Backends Java y C#', de: 'Java- & C#-Backends' },
          { en: 'React & Angular clients', es: 'Clientes React y Angular', de: 'React- & Angular-Clients' },
          { en: 'High-throughput systems', es: 'Sistemas de alto rendimiento', de: 'Durchsatzstarke Systeme' },
        ],
      },
      {
        id: 'global-scale',
        shortTitle: { en: '5M+ Installs', es: '5M+ Descargas', de: '5M+ Installationen' },
        kind: { en: 'Production Impact', es: 'Impacto en Producción', de: 'Produktionsergebnis' },
        title: {
          en: 'Millions of Installs & High Ratings',
          es: 'Millones de Descargas y Gran Valoración',
          de: 'Millionen Installs & Top-Bewertung',
        },
        detail: {
          en: 'Primary developer on Carnival HUB—reaching 5M+ Google Play installs and a 4.6-star average across 183K+ reviews.',
          es: 'Desarrollador principal de Carnival HUB, superando 5M+ descargas en Google Play y una media de 4.6★ en más de 183K+ reseñas.',
          de: 'Hauptentwickler von Carnival HUB – über 5M+ Google-Play-Installationen und 4,6★ bei über 183K+ Bewertungen.',
        },
        practices: [
          { en: '5M+ Google Play installs', es: '5M+ descargas Google Play', de: '5M+ Google-Play-Installs' },
          { en: '4.6★ across 183K+ reviews', es: '4.6★ en 183K+ reseñas', de: '4,6★ bei 183K+ Reviews' },
          { en: 'Distributed international teams', es: 'Equipos internacionales', de: 'Internationale Teams' },
        ],
      },
    ],
  },
};
