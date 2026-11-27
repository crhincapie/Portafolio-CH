import type { CaseStudyContent, Project } from "./types";

const cs = (
  partial: Omit<CaseStudyContent, "tools" | "techStack" | "interfaces" | "components"> & {
    tools?: string[];
    techStack?: string[];
    interfaces: number;
    components: number;
  },
): CaseStudyContent => ({
  tools: partial.tools ?? ["Figma", "Maze", "Notion", "Jira"],
  techStack: partial.techStack ?? ["Design system", "React", "Web"],
  ...partial,
});

const featuredCredibit: CaseStudyContent = cs({
  context: {
    es: "Para muchas personas en Colombia, el celular es la puerta de entrada al crédito formal. Credibit financia el cel en cuotas mensuales y, a quien paga a tiempo, le abre un cupo rotativo (Cupo Bit) y una tarjeta Credibit Visa.",
    en: "For many people in Colombia, a phone is the gateway to formal credit. Credibit finances the phone in monthly installments and, for those who pay on time, unlocks a revolving credit line (Cupo Bit) and a Credibit Visa card.",
  },
  problem: {
    es: "El crédito de celulares suele ser opaco: cargos que no se entienden, pagos solo en puntos físicos, lenguaje financiero difícil y nada que premie al buen pagador. Además, la posibilidad de que el equipo se pause por mora genera ansiedad.",
    en: "Phone credit is often opaque: charges nobody understands, payments only at physical locations, hard financial jargon, and nothing that rewards good payers. On top of that, the chance of the phone being paused for late payment creates anxiety.",
  },
  goals: {
    es: "Que el crédito se entienda en segundos: deuda, cuota y fecha siempre a la vista; pagar en menos de un minuto; y convertir cada cuota a tiempo en progreso visible hacia el Cupo Bit y la tarjeta.",
    en: "Make credit understandable in seconds: debt, installment, and due date always visible; pay in under a minute; and turn every on-time payment into visible progress toward the Cupo Bit and the card.",
  },
  research: {
    es: "Partí de las dudas que más se repiten en crédito de consumo —qué trae la cuota, dónde pago, qué pasa si me atraso, cómo sube mi cupo— y de los medios de pago reales del usuario: PSE, Nequi, Bre-B y corresponsales como Efecty, Punto Red y Bancolombia.",
    en: "I started from the questions that keep coming up in consumer credit—what's in my installment, where do I pay, what if I'm late, how does my limit grow—and from users' real payment methods: PSE, Nequi, Bre-B, and cash agents such as Efecty, Punto Red, and Bancolombia.",
  },
  uxProcess: {
    es: "El recorrido se organiza en cuatro momentos: entrar (registro en dos pasos, menos de 2 minutos, y acceso con huella o rostro), pagar el cel, activar el Cupo Bit con un contrato claro, y usarlo enviando plata al banco o comprando con la Credibit Visa.",
    en: "The journey is organized into four moments: get in (two-step sign-up in under 2 minutes, biometric access), pay off the phone, activate the Cupo Bit with a clear contract, and use it by sending money to a bank or buying with the Credibit Visa.",
  },
  wireframes: {
    es: "Pantallas de una sola tarea con la acción principal al alcance del pulgar, teclado numérico y valores rápidos para pagar, bottom sheets para el detalle (movimientos, cuentas nuevas, revisión de dirección) y un flujo de dirección que contempla la zona rural: vereda, finca y cómo llegar.",
    en: "Single-task screens with the main action within thumb reach, a numeric keypad and quick amounts for payments, bottom sheets for details (transactions, new accounts, address review), and an address flow that supports rural areas: village, farm, and directions.",
  },
  uiExploration: {
    es: "Una interfaz luminosa en índigo y menta, con Manrope, vidrio sutil y microinteracciones que dan confianza: sostener el botón hasta llenar el círculo para firmar, la tarjeta que gira para ver el reverso y estados de proceso que explican qué está pasando con tu plata. Funciona en modo claro y oscuro.",
    en: "A bright indigo-and-mint interface with Manrope, subtle glass, and trust-building micro-interactions: hold the button until the circle fills to sign, a card that flips to show the back, and process states that explain what's happening with your money. Works in light and dark mode.",
  },
  designSystem: {
    es: "Tokens para claro y oscuro y componentes pensados para el dinero: montos y cuotas, barras de progreso de la deuda, calendario de pagos, chips de valores rápidos, teclado numérico, tarjeta física y virtual, bottom sheets y estados de proceso (verificando, abonando, listo).",
    en: "Light and dark tokens and components built for money: amounts and installments, debt progress bars, a payment calendar, quick-amount chips, numeric keypad, physical and virtual cards, bottom sheets, and process states (verifying, crediting, done).",
  },
  decisions: {
    es: "Lenguaje humano antes que jerga: «Te falta pagar», «Solo pagas lo que usas», «Nada escondido». Interés, fianza y seguro se muestran dentro de la cuota y siempre a la vista, y la app avisa antes de que algo se pause.",
    en: "Human language over jargon: “What you still owe,” “You only pay for what you use,” “Nothing hidden.” Interest, guarantee fee, and insurance appear inside the installment and are always visible, and the app warns before anything gets paused.",
  },
  results: {
    es: "Un prototipo funcional que cubre de punta a punta el ciclo del crédito: registro, pago de cuotas, activación del Cupo Bit, envío de plata al banco y la emisión y gestión de la Credibit Visa física y virtual.",
    en: "A working prototype that covers the full credit cycle end to end: sign-up, installment payments, Cupo Bit activation, bank transfers, and issuing and managing the physical and virtual Credibit Visa.",
  },
  learnings: {
    es: "En crédito, la confianza se diseña con claridad: si la persona entiende lo que debe, paga a tiempo.",
    en: "In credit, trust is designed through clarity: when people understand what they owe, they pay on time.",
  },
  metrics: [
    {
      es: "Registro en dos pasos, pensado para completarse en menos de 2 minutos.",
      en: "Two-step sign-up, designed to be completed in under 2 minutes.",
    },
    {
      es: "Pago de la cuota desde la app con PSE o Nequi en menos de un minuto, o en un punto físico con convenio y cédula.",
      en: "Installment payment in the app with PSE or Nequi in under a minute, or at a physical point with an agreement code and ID number.",
    },
    {
      es: "Costos del crédito visibles antes de firmar: interés, fianza y seguro incluidos en la cuota.",
      en: "Credit costs visible before signing: interest, guarantee fee, and insurance included in the installment.",
    },
  ],
  tools: ["Figma", "Vercel"],
  techStack: ["React", "Vite", "Tailwind CSS", "PWA", "Design system"],
  figmaUrl: null,
  prototypeUrl: "https://credibit.vercel.app/",
  interfaces: 22,
  components: 34,
});

const featuredLogiOps: CaseStudyContent = cs({
  context: {
    es: "La operación logística exige visibilidad de extremo a extremo: equipos de despacho, rutas y mesa de control necesitan saber dónde está cada entrega y qué hacer cuando algo cambia.",
    en: "Logistics operations demand end-to-end visibility: dispatch teams, routes, and the control tower need to know where every shipment is and what to do when something changes.",
  },
  problem: {
    es: "La trazabilidad estaba fragmentada en tablas dispersas y canales informales: las novedades se perdían, las decisiones llegaban tarde y el equipo no tenía una sola fuente de verdad.",
    en: "Traceability was fragmented across scattered tables and informal channels: incidents got lost, decisions came late, and the team lacked a single source of truth.",
  },
  goals: {
    es: "Centralizar el control operativo en tiempo real, reducir errores de registro y dar a cada rol la información correcta en el momento de decidir.",
    en: "Centralize real-time operational control, reduce data-entry errors, and give every role the right information at the moment of decision.",
  },
  research: {
    es: "Entrevistas con despachadores, conductores y mesa de control; shadowing de jornadas operativas y revisión heurística de los dashboards existentes.",
    en: "Interviews with dispatchers, drivers, and the control tower; shadowing of operational shifts, and heuristic review of existing dashboards.",
  },
  uxProcess: {
    es: "Arquitectura por momentos de verdad operativa: recibir, despachar, monitorear y cerrar; cada estado con sus datos y acciones prioritarias.",
    en: "Architecture built around operational moments of truth: receive, dispatch, monitor, and close—each state with its priority data and actions.",
  },
  wireframes: {
    es: "Vistas compactas de alta densidad (lista/detalle), filtros por estado y ruta, y deep-links para que cada rol llegue directo a su tarea.",
    en: "Compact, high-density views (list/detail), filters by status and route, and deep links so each role jumps straight to its task.",
  },
  uiExploration: {
    es: "UI sobria para datos en tiempo real: estados de color inequívocos (en tránsito, entregado, novedad), jerarquía tipográfica y targets operables.",
    en: "Sober UI for real-time data: unmistakable status colors (in transit, delivered, incident), type hierarchy, and operable touch targets.",
  },
  designSystem: {
    es: "Tokens de estado, tablas densas, badges de SLA y componentes reutilizables para escalar el control a más ciudades y operadores.",
    en: "Status tokens, dense tables, SLA badges, and reusable components to scale control across more cities and operators.",
  },
  decisions: {
    es: "Densidad sobre decoro: el dato correcto antes que el panel vistoso. La claridad del estado crítico siempre manda.",
    en: "Density over décor—the right number beats a pretty panel. Clarity of critical status always wins.",
  },
  results: {
    es: "Un centro de control operativo único con decisiones más rápidas y una base UI lista para escalar a nuevas regiones.",
    en: "A single operational control center with faster decisions and a UI foundation ready to scale to new regions.",
  },
  learnings: {
    es: "La visibilidad no es un panel: es una decisión informada a tiempo.",
    en: "Visibility is not a dashboard—it's an informed decision made in time.",
  },
  metrics: [
    {
      es: "Trazabilidad centralizada de despachos en tiempo real (fase de validación).",
      en: "Centralized real-time dispatch tracking (validation phase).",
    },
    {
      es: "Menor esfuerzo de conciliación de novedades entre canales.",
      en: "Lower effort reconciling incidents across channels.",
    },
  ],
  tools: ["Figma", "Maze", "Notion", "Jira"],
  techStack: ["Design system", "React", "Real-time data", "Web app"],
  figmaUrl: null,
  prototypeUrl: "https://logi-ops.vercel.app/",
  interfaces: 8,
  components: 18,
});

const featuredBalanc: CaseStudyContent = cs({
  context: {
    es: "BalanC Funcional es una propuesta de salud digital orientada a hábitos y adherencia, con foco en confianza y claridad operativa.",
    en: "BalanC Funcional is a digital health proposition focused on habits and adherence, with emphasis on trust and operational clarity.",
  },
  problem: {
    es: "Los usuarios tenían dificultades para mantener hábitos saludables debido a baja motivación, experiencias fragmentadas y poca personalización.",
    en: "Users had difficulty maintaining healthy habits due to low motivation, fragmented experiences, and limited personalization.",
  },
  goals: {
    es: "Mejorar comprensión del valor, completitud de onboarding y una base UI escalable para iteraciones futuras.",
    en: "Improve value comprehension, onboarding completion, and a scalable UI foundation for future iterations.",
  },
  research: {
    es: "Entrevistas, journey maps y análisis de abandono; priorización de señales de confianza y micro-asistencia contextual.",
    en: "Interviews, journey maps, and drop-off analysis; prioritizing trust signals and contextual micro-guidance.",
  },
  uxProcess: {
    es: "Flujos modulares, estados explícitos y jerarquía basada en intención: dónde estoy, qué gano, qué sigue.",
    en: "Modular flows, explicit states, and intent-based hierarchy: where am I, what do I gain, what’s next.",
  },
  wireframes: {
    es: "Wireframes funcionales de alta fidelidad para validar estructura antes del UI y acelerar handoff.",
    en: "High-fidelity functional wireframes to validate structure before UI and speed handoff.",
  },
  uiExploration: {
    es: "Exploración visual con acentos cian controlados, tipografía legible y look futurista pero accesible.",
    en: "Visual exploration with controlled cyan accents, legible type, and a futuristic yet accessible look.",
  },
  designSystem: {
    es: "Tokens semánticos, variantes de componentes y guías de contenido para salud; documentación orientada a desarrollo.",
    en: "Semantic tokens, component variants, and health content guidelines—documentation oriented to engineering.",
  },
  decisions: {
    es: "Claridad sobre ornamentación: consistencia y velocidad de comprensión primero, especialmente en salud digital.",
    en: "Clarity over ornamentation—consistency and comprehension speed first, especially in digital health.",
  },
  results: {
    es: "Experiencia cohesiva lista para iteración continua, con narrativa alineada a adherencia y confianza.",
    en: "A cohesive experience ready for continuous iteration, with narrative aligned to adherence and trust.",
  },
  learnings: {
    es: "En salud, el diseño gestiona riesgo percibido; la disciplina de sistema se traduce en velocidad de equipo.",
    en: "In health, design manages perceived risk; system discipline translates into team velocity.",
  },
  metrics: [
    {
      es: "Reducción cualitativa de fricción en onboarding (validación interna).",
      en: "Qualitative reduction of onboarding friction (internal validation).",
    },
  ],
  figmaUrl: null,
  prototypeUrl: "https://embed.figma.com/proto/0DrKFvC908Swabcxxdmnvz/BalanC-Funcional?node-id=12931-16913&scaling=scale-down-width&content-scaling=fixed&page-id=1%3A13&starting-point-node-id=12931%3A16913&embed-host=share",
  interfaces: 4,
  components: 20,
});

const featuredTurismo: CaseStudyContent = cs({
  context: {
    es: "Turismo sostenible requiere inspiración con evidencia: destinos y decisiones sin greenwashing.",
    en: "Sustainable tourism needs inspiration with evidence—destinations and decisions without greenwashing.",
  },
  problem: {
    es: "Los usuarios encontraban dificultades para descubrir y comparar experiencias sostenibles en un entorno confiable y fácil de explorar.",
    en: "Users found it difficult to discover and compare sustainable experiences in a trustworthy, easy-to-explore environment.",
  },
  goals: {
    es: "Mejorar comprensión de rutas sostenibles, engagement en itinerarios y plantillas para partners.",
    en: "Improve understanding of sustainable routes, itinerary engagement, and partner templates.",
  },
  research: {
    es: "Benchmark editorial, card sorting y revisión heurística; principios de transparencia y evidencia.",
    en: "Editorial benchmarking, card sorting, and heuristic review—transparency and evidence principles.",
  },
  uxProcess: {
    es: "Arquitectura por intención de viaje (descubrir, planificar, reservar) con storytelling por capas.",
    en: "Architecture by travel intent (discover, plan, book) with layered storytelling.",
  },
  wireframes: {
    es: "Layouts editoriales responsivos con CTAs contextuales; mobile-first para discovery.",
    en: "Responsive editorial layouts with contextual CTAs—mobile-first for discovery.",
  },
  uiExploration: {
    es: "Paleta orgánica con acentos digitales, fotografía honesta y tipografía editorial moderna.",
    en: "Organic palette with digital accents, honest photography, and modern editorial type.",
  },
  designSystem: {
    es: "Grid editorial, tokens de espaciado y componentes de itinerario; guías de tono responsable.",
    en: "Editorial grid, spacing tokens, itinerary components—responsible tone guidelines.",
  },
  decisions: {
    es: "Evitar saturación de badges eco; preferir datos, fuentes y comparaciones accionables.",
    en: "Avoid eco-badge saturation—prefer data, sources, and actionable comparisons.",
  },
  results: {
    es: "Sistema de páginas consistente para storytelling de destinos, escalable a nuevas regiones.",
    en: "A consistent page system for destination storytelling, scalable to new regions.",
  },
  learnings: {
    es: "Sostenibilidad es diseño de información: lo no verificable no compite globalmente.",
    en: "Sustainability is information design—if it isn’t verifiable, it won’t compete globally.",
  },
  figmaUrl: null,
  prototypeUrl: null,
  interfaces: 4,
  components: 15,
});

const featuredAgro: CaseStudyContent = cs({
  context: {
    es: "AgroCash conecta servicios financieros rurales con operación en terreno: simplicidad, confianza local y baja tolerancia a error.",
    en: "AgroCash connects rural financial services with field operations—simplicity, local trust, and low error tolerance.",
  },
  problem: {
    es: "Los usuarios agrícolas enfrentaban barreras de acceso financiero por procesos complejos, baja familiaridad digital y servicios fragmentados.",
    en: "Agricultural users faced financial access barriers due to complex processes, low digital familiarity, and fragmented services.",
  },
  goals: {
    es: "Reducir errores de entrada, acelerar validación y estandarizar patrones multi-rol.",
    en: "Reduce input errors, speed validation, and standardize multi-role patterns.",
  },
  research: {
    es: "Observación contextual, shadowing y priorización por severidad de riesgo; momentos de verdad financieros.",
    en: "Contextual observation, shadowing, and risk-severity prioritization—financial moments of truth.",
  },
  uxProcess: {
    es: "Confirmaciones elegantes, feedback inmediato y microinteracciones para reducir ansiedad.",
    en: "Elegant confirmations, immediate feedback, and microinteractions to reduce anxiety.",
  },
  wireframes: {
    es: "Flujos lineales, bifurcaciones mínimas y estados vacíos educativos; consistencia entre canales.",
    en: "Linear flows, minimal branching, educational empty states—consistency across channels.",
  },
  uiExploration: {
    es: "UI sobria, alto contraste, legibilidad en exteriores y targets táctiles generosos.",
    en: "Sober UI, high contrast, outdoor readability, and generous tactile targets.",
  },
  designSystem: {
    es: "Biblioteca de formularios, tablas y estados críticos; mensajes de error humanos y AA.",
    en: "Form library, tables, critical states—human error messages and AA guidance.",
  },
  decisions: {
    es: "Verdad operativa sobre estética: lo bonito debe prevenir errores con dinero.",
    en: "Operational truth over aesthetics—beauty should help prevent money mistakes.",
  },
  results: {
    es: "Flujos más claros para roles críticos y base UI para despliegue incremental en campo.",
    en: "Clearer flows for critical roles and a UI foundation for incremental field rollout.",
  },
  learnings: {
    es: "En fintech rural, cada campo es una decisión de confianza.",
    en: "In rural fintech, every field is a trust decision.",
  },
  metrics: [
    {
      es: "Consistencia de patrones entre flujos críticos (auditoría UX).",
      en: "Pattern consistency across critical flows (UX audit).",
    },
  ],
  tools: ["Figma", "FigJam", "Hotjar", "Notion"],
  techStack: ["Design system", "React", "API-driven flows"],
  figmaUrl: null,
  prototypeUrl: null,
  interfaces: 30,
  components: 24,
});

const brief = (
  titleEs: string,
  titleEn: string,
  bodyEs: string,
  bodyEn: string,
  interfaces: number,
  components: number,
): CaseStudyContent =>
  cs({
    context: { es: `Resumen del proyecto: ${titleEs}.`, en: `Project summary: ${titleEn}.` },
    problem: { es: bodyEs, en: bodyEn },
    interfaces,
    components,
    goals: {
      es: "Alinear negocio y usuarios con entregables incrementales y métricas claras de adopción.",
      en: "Align business and users with incremental deliverables and clear adoption metrics.",
    },
    research: {
      es: "Benchmark, entrevistas y priorización por impacto/esfuerzo para enfocar el roadmap.",
      en: "Benchmarking, interviews, and impact/effort prioritization to focus the roadmap.",
    },
    uxProcess: {
      es: "Iteración con prototipos navegables y validación continua con stakeholders.",
      en: "Iteration with navigable prototypes and continuous stakeholder validation.",
    },
    wireframes: {
      es: "Estructuras modulares para acelerar decisiones y handoff.",
      en: "Modular structures to speed decisions and handoff.",
    },
    uiExploration: {
      es: "Exploraciones visuales alineadas a identidad y accesibilidad AA.",
      en: "Visual explorations aligned to brand and AA accessibility.",
    },
    designSystem: {
      es: "Componentes reutilizables y guías para consistencia multi-squad.",
      en: "Reusable components and guidelines for multi-squad consistency.",
    },
    decisions: {
      es: "Decisiones documentadas con trade-offs explícitos para escalar sin ambigüedad.",
      en: "Documented decisions with explicit trade-offs to scale without ambiguity.",
    },
    results: {
      es: "Entrega lista para iteración con patrones compartidos.",
      en: "Delivery ready for iteration with shared patterns.",
    },
    learnings: {
      es: "Velocidad sostenible nace de sistemas claros y comunicación honesta diseño–negocio.",
      en: "Sustainable speed comes from clear systems and honest design–business communication.",
    },
    figmaUrl: null,
    prototypeUrl: null,
  });

export const PROJECTS: Project[] = [
  {
    slug: "credibit",
    featured: true,
    year: "2026",
    company: { es: "Fintech · Crédito", en: "Fintech · Credit" },
    role: { es: "Product Designer", en: "Product Designer" },
    title: { es: "Credibit", en: "Credibit" },
    summary: {
      es: "App móvil de crédito para estrenar celular en cuotas mensuales y, pagando a tiempo, desbloquear un cupo rotativo y una tarjeta Visa. Todo desde el celular y sin papeles.",
      en: "Mobile credit app to get a new phone in monthly installments and, by paying on time, unlock a revolving credit line and a Visa card. All from your phone, paperless.",
    },
    tags: ["Fintech", "Mobile app", "UX writing", "PWA"],
    figmaUrl: null,
    prototypeUrl: "https://credibit.vercel.app/",
    prototypeAspect: 375 / 812,
    heroImage: "/images/projects/credibit/principal.webp",
    galleryVariant: "mobile",
    gallery: [
      "/images/projects/credibit/bienvenida.webp",
      "/images/projects/credibit/inicio.webp",
      "/images/projects/credibit/inicio-atajos.webp",
      "/images/projects/credibit/pagar.webp",
      "/images/projects/credibit/calendario.webp",
      "/images/projects/credibit/cupo-bit.webp",
      "/images/projects/credibit/contrato.webp",
      "/images/projects/credibit/tarjeta.webp",
      "/images/projects/credibit/ayuda.webp",
      "/images/projects/credibit/perfil.webp",
      "/images/projects/credibit/inicio-modo-oscuro.webp",
    ],
    caseStudy: featuredCredibit,
  },
  {
    slug: "logi-ops",
    featured: true,
    year: "2026",
    company: { es: "Logística & Operaciones", en: "Logistics & Operations" },
    role: { es: "Product Designer", en: "Product Designer" },
    title: { es: "Logi'Ops", en: "Logi'Ops" },
    summary: {
      es: "Plataforma digital para planear, rastrear y controlar operaciones logísticas en tiempo real, reduciendo fricción operativa y mejorando la visibilidad de cada despacho.",
      en: "Digital platform to plan, track, and control logistics operations in real time—reducing operational friction and improving visibility across every dispatch.",
    },
    tags: ["Logística", "Real-time", "Data viz", "Web app"],
    figmaUrl: null,
    prototypeUrl: "https://logi-ops.vercel.app/",
    heroImage: "/images/projects/logi-ops/home.jpg",
    galleryVariant: "desktop",
    gallery: ["/images/projects/logi-ops/home.jpg"],
    caseStudy: featuredLogiOps,
  },
  {
    slug: "balanc-funcional",
    featured: true,
    year: "2025",
    company: { es: "Salud digital", en: "Digital health" },
    role: { es: "Lead Product & UX/UI", en: "Lead Product & UX/UI" },
    title: { es: "BalanC Funcional", en: "BalanC Funcional" },
    summary: {
      es: "Producto digital de salud enfocado en adherencia, personalización y construcción de hábitos sostenibles.",
      en: "Digital health product focused on adherence, personalization, and sustainable habit building.",
    },
    tags: ["UX", "UI", "Design system", "Health"],
    figmaUrl: null,
    prototypeUrl: "https://embed.figma.com/proto/0DrKFvC908Swabcxxdmnvz/BalanC-Funcional?node-id=12931-16913&scaling=scale-down-width&content-scaling=fixed&page-id=1%3A13&starting-point-node-id=12931%3A16913&embed-host=share",
    galleryVariant: "desktop",
    gallery: [
      "/images/projects/balanc-funcional/home.webp",
      "/images/projects/balanc-funcional/programa.webp",
      "/images/projects/balanc-funcional/cita.webp",
      "/images/projects/balanc-funcional/dashboard.webp",
    ],
    caseStudy: featuredBalanc,
  },
  {
    slug: "turismo-sostenible",
    featured: true,
    year: "2024",
    company: { es: "Travel", en: "Travel" },
    role: { es: "Product Designer", en: "Product Designer" },
    title: { es: "Turismo Sostenible", en: "Sustainable Tourism" },
    summary: {
      es: "Experiencia digital para descubrir, comparar y planificar turismo sostenible con mayor confianza.",
      en: "Digital experience to discover, compare, and plan sustainable tourism with greater confidence.",
    },
    tags: ["Editorial", "UX writing", "Web"],
    figmaUrl: null,
    prototypeUrl: "https://embed.figma.com/proto/eqRQy3rA4X0neJvazufTIB/Turismo-sostenible?node-id=2017-4742&p=f&viewport=934%2C404%2C0.02&t=HJJ18AE8i4sX744O-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2017%3A4742&page-id=1%3A13&embed-host=share",
    heroImage: "/images/projects/Turismo-sostenible/principal.webp",
    gallery: [
      "/images/projects/Turismo-sostenible/Home.webp",
      "/images/projects/Turismo-sostenible/Select Room.webp",
      "/images/projects/Turismo-sostenible/Checkout.webp",
      "/images/projects/Turismo-sostenible/Reserva exitosa.webp",
    ],
    caseStudy: featuredTurismo,
  },
  {
    slug: "agrocash",
    featured: true,
    year: "2023",
    company: { es: "Fintech rural", en: "Rural fintech" },
    role: { es: "UX/UI Lead", en: "UX/UI Lead" },
    title: { es: "AgroCash", en: "AgroCash" },
    summary: {
      es: "Producto fintech para el sector agrícola, diseñado para simplificar operaciones financieras y fortalecer la confianza digital.",
      en: "Fintech product for the agricultural sector, designed to simplify financial operations and strengthen digital trust.",
    },
    tags: ["Fintech", "Service design", "Accessibility"],
    figmaUrl: null,
    prototypeUrl: "https://embed.figma.com/proto/a7U3s366ZIXvXzse6lKh86/agrocash?node-id=9-28618&p=f&t=0WVS9DHOxP2u9w2w-1&scaling=scale-down&content-scaling=fixed&page-id=1%3A5&starting-point-node-id=9%3A28618&embed-host=share",
    heroImage: "/images/projects/AgroCash/Principal.png",
    gallery: [
      "/images/projects/AgroCash/Sign Up.webp",
      "/images/projects/AgroCash/Welcome Screen.webp",
      "/images/projects/AgroCash/Login.webp",
      "/images/projects/AgroCash/Check Your Email.webp",
      "/images/projects/AgroCash/Forgot Password.webp",
      "/images/projects/AgroCash/New Password.webp",
      "/images/projects/AgroCash/Onboarding-step1.webp",
      "/images/projects/AgroCash/Onboarding-step1-1.webp",
      "/images/projects/AgroCash/Onboarding-step2.webp",
      "/images/projects/AgroCash/Onboarding-step3.webp",
      "/images/projects/AgroCash/Create PIN.webp",
      "/images/projects/AgroCash/Create PIN Confirm.webp",
      "/images/projects/AgroCash/Enter PIN.webp",
      "/images/projects/AgroCash/Personal Information.webp",
      "/images/projects/AgroCash/KYC.webp",
      "/images/projects/AgroCash/KYC in progress.webp",
      "/images/projects/AgroCash/KYC - Pending.webp",
      "/images/projects/AgroCash/KYC rejected.webp",
      "/images/projects/AgroCash/Scan Front Side.webp",
      "/images/projects/AgroCash/Scan Back Side.webp",
      "/images/projects/AgroCash/User verified.webp",
      "/images/projects/AgroCash/Verify your profile.webp",
      "/images/projects/AgroCash/Wallet Overview.webp",
      "/images/projects/AgroCash/Pending.webp",
      "/images/projects/AgroCash/Portfolio.webp",
      "/images/projects/AgroCash/Whollet.webp",
      "/images/projects/AgroCash/Transactions.webp",
      "/images/projects/AgroCash/All Transaction.webp",
      "/images/projects/AgroCash/Filters open.webp",
      "/images/projects/AgroCash/Filtered.webp",
      "/images/projects/AgroCash/Specific Coin.webp",
      "/images/projects/AgroCash/Choose transaction type.webp",
      "/images/projects/AgroCash/Choose.webp",
      "/images/projects/AgroCash/Keyboard.webp",
      "/images/projects/AgroCash/Withdrawal.webp",
      "/images/projects/AgroCash/Empty.webp",
    ],
    caseStudy: featuredAgro,
  },
  {
    slug: "bienestar-a-la-carta",
    featured: false,
    year: "2023",
    company: { es: "Wellbeing", en: "Wellbeing" },
    role: { es: "Product Designer", en: "Product Designer" },
    title: { es: "Bienestar a la Carta", en: "Bienestar a la Carta" },
    summary: {
      es: "Experiencia modular de bienestar enfocada en claridad, personalización y adopción.",
      en: "Modular wellbeing experience focused on clarity, personalization, and adoption.",
    },
    tags: ["Health", "UX"],
    figmaUrl: null,
    prototypeUrl: "https://embed.figma.com/proto/HZGwup476nu2R5kSuBkkm8/Bienestar-a-la-carta---Propuesta?node-id=1-5025&viewport=1560%2C2506%2C0.48&t=OFwIL2UMaxFVvnGB-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A5025&page-id=1%3A36&embed-host=share",
    heroImage: "/images/projects/Bienestar-a-la-carta/Principal.webp",
    galleryVariant: "desktop",
    gallery: [
      "/images/projects/Bienestar-a-la-carta/Categoría.webp",
      "/images/projects/Bienestar-a-la-carta/Filtros.webp",
      "/images/projects/Bienestar-a-la-carta/Listado.webp",
      "/images/projects/Bienestar-a-la-carta/Pago.webp",
    ],
    caseStudy: brief(
      "Bienestar a la Carta",
      "Bienestar a la Carta",
      "Personalización sin complejidad: control sin abrumar con opciones.",
      "Personalization without complexity—control without option overload.",
      4,
      14,
    ),
  },
  {
    slug: "hola-vivienda",
    featured: false,
    year: "2023",
    company: { es: "PropTech", en: "PropTech" },
    role: { es: "UX/UI", en: "UX/UI" },
    title: { es: "Hola Vivienda", en: "Hola Vivienda" },
    summary: {
      es: "Experiencia PropTech para explorar inmuebles con foco en confianza, comparación y decisión.",
      en: "PropTech experience for exploring properties focused on trust, comparison, and decision-making.",
    },
    tags: ["PropTech", "UI"],
    figmaUrl: null,
    prototypeUrl: "https://embed.figma.com/proto/HkMYEet5BvGI3ndIsQ5Gqn/Hola-Vivienda---Arrendarte?node-id=180-57624&p=f&viewport=780%2C-8565%2C0.21&t=14pSwbePVIDGe4cw-1&scaling=contain&content-scaling=fixed&starting-point-node-id=180%3A57624&page-id=1%3A13&embed-host=share",
    heroImage: "/images/projects/Hola-vivienda/Principal.webp",
    galleryVariant: "desktop",
    gallery: [
      "/images/projects/Hola-vivienda/Login.webp",
      "/images/projects/Hola-vivienda/Desktop - 60.webp",
      "/images/projects/Hola-vivienda/Desktop - 62.webp",
      "/images/projects/Hola-vivienda/Desktop - 66.webp",
      "/images/projects/Hola-vivienda/Desktop - 69.webp",
    ],
    caseStudy: brief(
      "Hola Vivienda",
      "Hola Vivienda",
      "Reducir incertidumbre en etapas tempranas del funnel inmobiliario.",
      "Reduce uncertainty in early stages of the real-estate funnel.",
      5,
      16,
    ),
  },
  {
    slug: "un-asunto-de-dos",
    featured: false,
    year: "2022",
    company: { es: "Consumer", en: "Consumer" },
    role: { es: "Product Designer", en: "Product Designer" },
    title: { es: "Un asunto de dos", en: "Un asunto de dos" },
    summary: {
      es: "Producto consumer que combina narrativa emocional, conversación y experiencias digitales.",
      en: "Consumer product combining emotional narrative, conversation, and digital experiences.",
    },
    tags: ["UX", "Storytelling"],
    figmaUrl: null,
    prototypeUrl: "https://embed.figma.com/proto/wmgn109JjfU4Uhz5CNeiXs/Un-asunto-de-dos---equilibradamente-Bienestar?node-id=7301-2&p=f&viewport=401%2C438%2C0.06&t=jyR0Kk796qwJlUqK-1&scaling=contain&content-scaling=fixed&starting-point-node-id=7301%3A2&page-id=1%3A13&embed-host=share",
    heroImage: "/images/projects/Un-asunto-de-dos/Principal.webp",
    galleryVariant: "desktop",
    gallery: [
      "/images/projects/Un-asunto-de-dos/Desktop - 2.webp",
      "/images/projects/Un-asunto-de-dos/Desktop - 3.webp",
      "/images/projects/Un-asunto-de-dos/Desktop - 4.webp",
      "/images/projects/Un-asunto-de-dos/Desktop - 5.webp",
      "/images/projects/Un-asunto-de-dos/Desktop - 7.webp",
    ],
    caseStudy: brief(
      "Un asunto de dos",
      "Un asunto de dos",
      "Equilibrar tono emocional con claridad de tareas para retención saludable.",
      "Balance emotional tone with task clarity for healthy retention.",
      5,
      12,
    ),
  },
  {
    slug: "avaluador-playground",
    featured: false,
    year: "2022",
    company: { es: "PropTech / Data", en: "PropTech / Data" },
    role: { es: "UX/UI", en: "UX/UI" },
    title: { es: "Avaluador de Inmuebles", en: "Avaluador de Inmuebles" },
    summary: {
      es: "Experiencia exploratoria para comprender modelos de valuación mediante visualización y feedback inmediato.",
      en: "Exploratory experience to understand valuation models through visualization and immediate feedback.",
    },
    tags: ["UX", "Data viz"],
    figmaUrl: null,
    prototypeUrl: "https://embed.figma.com/proto/XtkvZjFQ8P0RvwDixj410p/Avaluador-_-Playground-_--120629.fig?node-id=1403-303808&p=f&t=dW4l28Lk9lx7XTCn-1&scaling=scale-down&content-scaling=fixed&page-id=3%3A121&starting-point-node-id=1403%3A303808&embed-host=share",
    heroImage: "/images/projects/Avaluador-inmuebles/Principal.webp",
    galleryVariant: "desktop",
    gallery: [
      "/images/projects/Avaluador-inmuebles/Publicación-nuevo-inmueble.webp",
      "/images/projects/Avaluador-inmuebles/Publicación-nuevo-inmueble (1).webp",
      "/images/projects/Avaluador-inmuebles/Publicación-nuevo-inmueble (2).webp",
      "/images/projects/Avaluador-inmuebles/Publicación-nuevo-inmueble (3).webp",
      "/images/projects/Avaluador-inmuebles/Datos de compra.webp",
      "/images/projects/Avaluador-inmuebles/Datos de compra (1).webp",
      "/images/projects/Avaluador-inmuebles/Pasarela de Pago Pay U.webp",
      "/images/projects/Avaluador-inmuebles/Pago exitoso.webp",
    ],
    caseStudy: brief(
      "Avaluador de Inmuebles",
      "Avaluador de Inmuebles",
      "Traducir modelos complejos a interacciones comprensibles para usuarios no técnicos.",
      "Translate complex models into understandable interactions for non-technical users.",
      8,
      18,
    ),
  },
  {
    slug: "davivienda-e-learning",
    featured: false,
    year: "2022",
    company: { es: "Davivienda", en: "Davivienda" },
    role: { es: "UX/UI", en: "UX/UI" },
    title: { es: "Davivienda E-learning", en: "Davivienda E-learning" },
    summary: {
      es: "Plataforma de aprendizaje con rutas claras, progreso visible y experiencia accesible.",
      en: "Learning platform with clear paths, visible progress, and accessible experience.",
    },
    tags: ["EdTech", "Enterprise"],
    figmaUrl: null,
    prototypeUrl: "https://embed.figma.com/proto/Vc8JnlxMQBGfUlqDquwYF7/Propuesta-Davivienda---Plataforma-E-learning?node-id=557-2301&p=f&t=XqeYowcXF6YGEe0E-1&scaling=scale-down-width&content-scaling=fixed&page-id=545%3A3&starting-point-node-id=557%3A2301&embed-host=share",
    heroImage: "/images/projects/Davivienda-Elearning/Principal.webp",
    galleryVariant: "desktop",
    gallery: [
      "/images/projects/Davivienda-Elearning/Login.webp",
      "/images/projects/Davivienda-Elearning/Registro.webp",
      "/images/projects/Davivienda-Elearning/Dashboard alumno.webp",
      "/images/projects/Davivienda-Elearning/Cursos - oferta.webp",
      "/images/projects/Davivienda-Elearning/Datelles del curso.webp",
      "/images/projects/Davivienda-Elearning/Detalles del instructor.webp",
      "/images/projects/Davivienda-Elearning/Instructores.webp",
      "/images/projects/Davivienda-Elearning/Aplicar para ser instructor.webp",
    ],
    caseStudy: brief(
      "E-learning corporativo",
      "Corporate e-learning",
      "Reducir abandono con micro-lecciones y patrones consistentes.",
      "Reduce churn with micro-lessons and consistent patterns.",
      8,
      20,
    ),
  },
  {
    slug: "publicacion-inmueble",
    featured: false,
    year: "2021",
    company: { es: "PropTech", en: "PropTech" },
    role: { es: "Product Designer", en: "Product Designer" },
    title: { es: "Publicación de Inmueble", en: "Property publishing" },
    summary: {
      es: "Flujo guiado para publicar inmuebles con validaciones, claridad y reducción de errores.",
      en: "Guided flow to publish properties with validations, clarity, and error reduction.",
    },
    tags: ["Forms", "PropTech"],
    figmaUrl: null,
    prototypeUrl: "https://embed.figma.com/proto/dXGc0Gp4cZqm1qvidAL2vZ/Publicaci%C3%B3n-de-inmueble-_-Playground-_--050623.fig?node-id=663-181991&p=f&t=2wxUXJsgWRzRkKsE-1&scaling=scale-down-width&content-scaling=fixed&page-id=3%3A121&starting-point-node-id=663%3A181306&embed-host=share",
    heroImage: "/images/projects/Publicacion-inmueble/Principal.webp",
    galleryVariant: "desktop",
    gallery: [
      "/images/projects/Publicacion-inmueble/Publicación-nuevo-inmueble.webp",
      "/images/projects/Publicacion-inmueble/Publicación-nuevo-inmueble (1).webp",
      "/images/projects/Publicacion-inmueble/Publicación-nuevo-inmueble (2).webp",
      "/images/projects/Publicacion-inmueble/Publicación-nuevo-inmueble (3).webp",
      "/images/projects/Publicacion-inmueble/Publicación-nuevo-inmueble (4).webp",
      "/images/projects/Publicacion-inmueble/Publicación-nuevo-inmueble (5).webp",
      "/images/projects/Publicacion-inmueble/Publicación-nuevo-inmueble (6).webp",
    ],
    caseStudy: brief(
      "Publicación de Inmueble",
      "Property publishing",
      "Formularios largos en pasos comprensibles con recuperación de contexto.",
      "Long forms split into understandable steps with context recovery.",
      7,
      18,
    ),
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return PROJECTS.filter((p) => p.featured);
}

export function getAllProjectSlugs() {
  return PROJECTS.map((p) => p.slug);
}
