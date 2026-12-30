/**
 * Fuente única de datos bilingües (ES / EN) del Portafolio Web de Gustavo Barillas.
 * Todas las cifras, tecnologías, proyectos, fechas, enlaces y 12 certificados
 * están verificados contra los repositorios locales y los diplomas PDF reales.
 */

const email = 'efrainbarillas19@gmail.com';
const whatsappNumber = '50254503290';
const contactMessages = {
  es: {
    subject: 'Contacto desde tu Portafolio — Gustavo Barillas',
    body: 'Hola Gustavo,\n\nVi tu portafolio y me interesa conversar contigo sobre una oportunidad.\n\nSaludos,',
    whatsapp: '¡Hola Gustavo! Vi tu portafolio y me interesa conversar contigo sobre una oportunidad.',
  },
  en: {
    subject: 'Inquiry from your Portfolio — Gustavo Barillas',
    body: 'Hi Gustavo,\n\nI saw your portfolio and would like to talk with you about an opportunity.\n\nBest regards,',
    whatsapp: 'Hi Gustavo! I saw your portfolio and would like to talk with you about an opportunity.',
  },
};
const localizedLinks = (makeLink) => Object.fromEntries(
  Object.entries(contactMessages).map(([lang, message]) => [lang, makeLink(message)])
);

export const CONTACT = {
  fullName: 'Gustavo Efrain Barillas Porras',
  shortName: 'Gustavo Barillas',
  email,
  whatsappDisplay: '+' + whatsappNumber.slice(0, 3) + ' ' + whatsappNumber.slice(3, 7) + '-' + whatsappNumber.slice(7),
  whatsappUrl: localizedLinks(({ whatsapp }) => 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(whatsapp)),
  gmailUrl: localizedLinks(({ subject, body }) => {
    const params = new URLSearchParams({ view: 'cm', fs: '1', to: email, su: subject, body });
    return 'https://mail.google.com/mail/?' + params.toString();
  }),
  mailtoUrl: localizedLinks(({ subject, body }) =>
    'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  ),
  github: 'https://github.com/gbarillas-2026256',
  linkedin: 'https://www.linkedin.com/in/gustavo-barillas-dev',
  cvLive: 'https://cv.efrainbarillas19.workers.dev/',
  cvPdf: {
    es: './pdf/Gustavo-Barillas-CV-Principal-ES.pdf',
    en: './pdf/Gustavo-Barillas-Resume-General-EN.pdf',
  },
  cvPdfName: {
    es: 'Gustavo-Barillas-CV-Principal-ES.pdf',
    en: 'Gustavo-Barillas-Resume-General-EN.pdf',
  },
};

export const PROJECTS = [
  {
    id: 'inventario-rrhh',
    category: 'desktop',
    status: { es: 'Edición pública sanitizada', en: 'Sanitized public edition' },
    period: { es: 'Oct – Dic 2026', en: 'Oct – Dec 2026' },
    title: {
      es: 'Inventario RRHH — Congreso de la República',
      en: 'HR Inventory — Congress of Guatemala',
    },
    subtitle: {
      es: 'Prácticas profesionales (300 h) · Dirección de Recursos Humanos',
      en: 'Professional internship (300 h) · Human Resources Department',
    },
    summary: {
      es: 'Sistema integral de escritorio para control de materiales, kardex, compras, ingresos, devoluciones, resguardo de bienes patrimoniales, visitas, emisión de carnets y calendario institucional de ausencias.',
      en: 'End-to-end desktop application for inventory, kardex tracking, purchasing, returns, fixed asset auditing, visitor logs, ID card issuance, and institutional leave scheduling.',
    },
    problem: {
      es: 'El departamento necesitaba centralizar entregas de materiales, carnets y verificación de bienes patrimoniales con trazabilidad estricta por usuario, evitando borrados accidentales y protegiendo la conexión a la base de datos en red local.',
      en: 'The department needed centralized tracking for supplies, ID cards, and patrimonial assets with strict per-user auditing, preventing accidental deletions and protecting database traffic across the local network.',
    },
    solution: {
      es: 'Diseñé una arquitectura por capas en Java 21 + JavaFX 21 sobre MySQL 8.4 LTS con procedimientos almacenados, triggers de inmutabilidad, conexión TLS (VERIFY_CA), hash BCrypt, integridad SHA-256 en comprobantes, modo TESTER enmascarado (****) e instalador MSI nativo.',
      en: 'Designed a layered Java 21 + JavaFX 21 architecture backed by MySQL 8.4 LTS with stored procedures, immutability triggers, TLS (VERIFY_CA), BCrypt password hashing, SHA-256 attachment integrity, a masked TESTER demo mode (****), and a native Windows MSI installer.',
    },
    stack: ['Java 21', 'JavaFX 21', 'MySQL 8.4 LTS', 'HikariCP', 'BCrypt', 'TLS VERIFY_CA', 'Apache POI', 'JUnit 5', 'WiX 3.14'],
    metrics: [
      { value: '25', label: { es: 'Tablas SQL', en: 'SQL tables' } },
      { value: '62', label: { es: 'Procedimientos', en: 'Stored procs' } },
      { value: '38', label: { es: 'Triggers', en: 'Triggers' } },
      { value: '83+3', label: { es: 'Pruebas JUnit 5', en: 'JUnit 5 tests' } },
    ],
    highlights: {
      es: [
        'Conexión cifrada TLS (VERIFY_CA) y roles SQL de mínimo privilegio (sin SELECT directo a usuarios).',
        'Modo de prueba Tester_Demo: enmascara automáticamente montos y listados (**** / Q ****).',
        'Exportaciones oficiales a Excel con Apache POI y protección contra formula injection.',
        'Instalador MSI nativo por usuario (1.0.2) con jpackage + WiX 3.14, sin exigir JDK.',
      ],
      en: [
        'TLS-encrypted database connection (VERIFY_CA) with least-privilege SQL roles.',
        'Built-in Tester_Demo mode automatically masking amounts and records (**** / Q ****).',
        'Official Excel reports built with Apache POI plus formula-injection escaping.',
        'Per-user native Windows MSI installer (1.0.2) via jpackage + WiX 3.14 (bundled runtime).',
      ],
    },
    images: [
      { src: './images/projects/inventario/principal.png', caption: { es: 'Panel principal (tema claro · modo Tester_Demo)', en: 'Main dashboard (light theme · Tester_Demo mode)' } },
      { src: './images/projects/inventario/principal-oscuro.png', caption: { es: 'Panel principal (tema oscuro)', en: 'Main dashboard (dark theme)' } },
      { src: './images/projects/inventario/bienes.png', caption: { es: 'Resguardo de bienes con datos enmascarados (****)', en: 'Asset control with masked values (****)' } },
      { src: './images/projects/inventario/inventario.png', caption: { es: 'Control de inventario y kardex mensual', en: 'Monthly inventory and kardex control' } },
      { src: './images/projects/inventario/compras.png', caption: { es: 'Compras, ingresos parciales y devoluciones', en: 'Purchasing, partial receipts & returns' } },
      { src: './images/projects/inventario/calendario.png', caption: { es: 'Calendario institucional y ausencias', en: 'Institutional calendar & leave requests' } },
      { src: './images/projects/inventario/login.png', caption: { es: 'Inicio de sesión institucional', en: 'Institutional login screen' } },
    ],
    repoUrl: 'https://github.com/gbarillas-2026256/Inventario-RRHH-Portfolio',
    liveUrl: null,
    note: {
      es: 'El repo original privado permanece protegido; el enlace abre la edición pública sanitizada con 60 bienes ficticios.',
      en: 'The original private repo remains protected; the link opens the sanitized public edition with 60 synthetic demo assets.',
    },
  },
  {
    id: 'solenne-gt',
    category: 'web',
    status: { es: 'Cliente real · En línea', en: 'Client project · Live' },
    period: { es: 'Dic 2026', en: 'Dec 2026' },
    title: {
      es: 'Solenne.gt — Joyería & Tienda Editorial',
      en: 'Solenne.gt — Editorial Jewelry Storefront',
    },
    subtitle: {
      es: 'Proyecto web para negocio real (@solenne.gt) · Catálogo, carrito y panel admin',
      en: 'Real-client web project (@solenne.gt) · Catalog, cart & admin console',
    },
    summary: {
      es: 'Sitio editorial de joyería con diseño oscuro/marfil/dorado, catálogo dinámico en Supabase, canasta de consulta por WhatsApp/Instagram DM, mascota animada (Lumi) y panel administrativo protegido con OTP y cookies HttpOnly.',
      en: 'Editorial jewelry storefront featuring dark/ivory/gold styling, dynamic Supabase catalog, WhatsApp/Instagram DM inquiry cart, animated mascot (Lumi), and an admin dashboard secured with OTP and HttpOnly cookies.',
    },
    problem: {
      es: 'El negocio necesitaba una web sobria, rápida y fiel a su identidad en Instagram —sin inventar productos ni exponer credenciales— que permitiera administrar inventario y ofertas de forma segura desde el navegador.',
      en: 'The brand needed a refined, fast website faithful to its Instagram identity—without fabricated products or exposed secrets—while enabling safe browser-based inventory and promo management.',
    },
    solution: {
      es: 'Construí un frontend estático optimizado en HTML/CSS/JS + Vite 8 desplegado en Cloudflare Pages, respaldado por Worker + D1 (sesiones HttpOnly, rate limiting, verificación OTP por correo) y Supabase (Auth, PostgreSQL con RLS, Storage), además de SEO/GEO con Schema.org y llms.txt.',
      en: 'Built a lightweight HTML/CSS/JS + Vite 8 frontend deployed on Cloudflare Pages, paired with a Worker + D1 backend (HttpOnly sessions, rate limiting, email OTP) and Supabase (Auth, PostgreSQL with RLS, Storage), plus SEO/GEO markup with Schema.org and llms.txt.',
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vite 8', 'Cloudflare Pages', 'Worker + D1', 'Supabase RLS', 'SMTP OTP', 'SEO / llms.txt'],
    metrics: [
      { value: 'HttpOnly', label: { es: 'Sesión segura', en: 'Secure cookie' } },
      { value: 'OTP', label: { es: 'Login admin', en: 'Admin 2-step' } },
      { value: 'RLS', label: { es: 'Políticas SQL', en: 'SQL policies' } },
      { value: 'GEO', label: { es: 'llms.txt + JSON-LD', en: 'llms.txt + Schema' } },
    ],
    highlights: {
      es: [
        'Sesiones en Cloudflare D1 con cookie HttpOnly/Secure/SameSite=Lax y bloqueo por intentos fallidos.',
        'Canasta en localStorage que genera mensajes de consulta listos para WhatsApp o Instagram DM.',
        'Mascota animada Lumi (sprites WebP con caminata, salto, sprint y modo dormida).',
        'Repositorio privado por tratarse de un sitio de cliente real; demo pública activa en Cloudflare Pages.',
      ],
      en: [
        'Cloudflare D1 sessions using HttpOnly/Secure/SameSite=Lax cookies and login rate limiting.',
        'LocalStorage inquiry cart crafting ready-to-send WhatsApp or Instagram DM messages.',
        'Animated mascot Lumi (WebP sprite sequences for walk, jump, sprint, and sleep states).',
        'Source repository kept private for client protection; live deployment accessible on Cloudflare Pages.',
      ],
    },
    images: [
      { src: './images/projects/solenne/solenne-live.png', caption: { es: 'Portada en vivo de Solenne.gt con navegación en cápsula y Lumi', en: 'Live Solenne.gt homepage with pill navigation and Lumi mascot' } },
      { src: './images/projects/solenne/solenne-og.png', caption: { es: 'Identidad visual Solenne Jewelry (carbón y dorado)', en: 'Solenne Jewelry brand identity (charcoal & gold)' } },
      { src: './images/projects/solenne/lumi-sentada.webp', caption: { es: 'Lumi — mascota animada (pose sentada WebP)', en: 'Lumi — animated mascot (sitting WebP sprite)' } },
      { src: './images/projects/solenne/lumi-salto.webp', caption: { es: 'Lumi — secuencia interactiva de salto', en: 'Lumi — interactive jump animation frame' } },
    ],
    repoUrl: null,
    liveUrl: 'https://solenne-jewery-gt.pages.dev/',
    note: {
      es: 'Código fuente privado (proyecto de cliente). Catálogo en carga por parte de la tienda.',
      en: 'Private source code (client project). Product catalog currently being populated by the store.',
    },
  },
  {
    id: 'galeria-chaos',
    category: 'web',
    status: { es: 'En desarrollo · En línea', en: 'In progress · Live' },
    period: { es: 'Dic 2026', en: 'Dec 2026' },
    title: {
      es: 'Galería Chaos — Arte Virtual Geek & Otaku',
      en: 'Galería Chaos — Geek & Otaku Virtual Gallery',
    },
    subtitle: {
      es: 'Full-Stack SPA bilingüe · Estética Evangelion / NERV + Pokédex',
      en: 'Bilingual Full-Stack SPA · Evangelion / NERV + Pokédex aesthetic',
    },
    summary: {
      es: 'Galería interactiva para ilustradores con estética retro-futurista NERV, filtros tipo Pokédex, barra de captura, transición Bakugan en Canvas 2D, cambio ES/EN instantáneo y backend REST propio con moderación de obras.',
      en: 'Interactive art gallery inspired by Evangelion/NERV aesthetics, featuring Pokédex-style filters, capture progress bar, Canvas 2D Bakugan transition, instant ES/EN toggle, and a custom REST API with artwork moderation.',
    },
    problem: {
      es: 'Quería demostrar un stack web Full-Stack moderno real —más allá de páginas estáticas— separando frontend en edge, API REST con autenticación, migraciones de base de datos y almacenamiento S3 de imágenes.',
      en: 'Aimed to prove real modern Full-Stack delivery beyond static sites—decoupling edge frontend hosting, authenticated REST API, database migrations, and S3-compatible image storage.',
    },
    solution: {
      es: 'Implementé React 18 + Vite 6 + Tailwind CSS 3 + React Router 7 en Cloudflare Workers conectado a una API Python + FastAPI + SQLAlchemy + Alembic + JWT en Render Free (Virginia), con PostgreSQL y bucket público en Supabase Storage.',
      en: 'Built React 18 + Vite 6 + Tailwind CSS 3 + React Router 7 on Cloudflare Workers backed by a Python + FastAPI + SQLAlchemy + Alembic + JWT API on Render Free (Virginia), using Supabase PostgreSQL and S3-compatible Storage.',
    },
    stack: ['React 18', 'Vite 6', 'Tailwind CSS 3', 'React Router 7', 'Python', 'FastAPI', 'SQLAlchemy', 'JWT', 'Supabase', 'pytest'],
    metrics: [
      { value: '61', label: { es: 'Pruebas pytest', en: 'pytest tests' } },
      { value: 'ES/EN', label: { es: 'i18n sin recarga', en: 'Live i18n' } },
      { value: 'JWT', label: { es: 'Auth + roles', en: 'Auth + roles' } },
      { value: 'S3', label: { es: 'Supabase Storage', en: 'Supabase Storage' } },
    ],
    highlights: {
      es: [
        '61 pruebas automatizadas en pytest cubriendo auth, moderación, imágenes, PostgreSQL y S3 emulado.',
        'Rate limit confiando exclusivamente en CF-Connecting-IP (sin confiar en X-Forwarded-For).',
        'Transición Bakugan en Canvas 2D adaptada para móvil y modo de espera honesto ante cold-start.',
        'Aviso transparente: el backend gratuito en Render puede tardar ~30–60 s en despertar tras inactividad.',
      ],
      en: [
        '61 automated pytest tests covering auth, moderation, image pipelines, PostgreSQL, and mocked S3.',
        'Rate limiting anchored strictly on CF-Connecting-IP (ignoring spoofable X-Forwarded-For).',
        'Canvas 2D Bakugan transition optimized for mobile plus honest cold-start loading state.',
        'Transparent note: Render Free backend sleeps when idle and may take ~30–60 s on first load.',
      ],
    },
    images: [
      { src: './images/projects/chaos/chaos-banner.png', caption: { es: 'Identidad visual Galería Chaos (Evangelion / NERV)', en: 'Galería Chaos visual identity (Evangelion / NERV)' } },
      { src: './images/projects/chaos/galeria-live.png', caption: { es: 'Vista en vivo /galeria tras despertar Render (pendiente carga de obras)', en: 'Live /galeria view after Render wake-up (awaiting artworks)' } },
    ],
    repoUrl: 'https://github.com/gbarillas-2026256/Galeria-virtual-gb206256',
    liveUrl: 'https://galeria-virtual-gb206256.efrainbarillas19.workers.dev/galeria',
    note: {
      es: 'En fase activa de carga de obras. La primera carga puede tardar ~30–60 s mientras despierta Render Free.',
      en: 'Actively being populated with artworks. First request may take ~30–60 s while Render Free wakes up.',
    },
  },
  {
    id: 'cine-kinal',
    category: 'desktop',
    status: { es: 'Proyecto bimestral · Completo', en: 'Academic capstone · Complete' },
    period: { es: '2026 · v1.1.3', en: '2026 · v1.1.3' },
    title: {
      es: 'Cine Kinal — Sistema de Administración Cinematográfica',
      en: 'Cine Kinal — Cinema Management System',
    },
    subtitle: {
      es: 'Proyecto en solitario (4.º bimestre) · Fundación Kinal',
      en: 'Solo capstone project (Term 4) · Fundación Kinal',
    },
    summary: {
      es: 'Plataforma de escritorio para gestión integral de un cine: cartelera con pósters reales, venta y verificación de boletos con código QR, salas, empleados con jerarquías, flujo de solicitudes/aprobaciones y corte de caja.',
      en: 'Desktop cinema operations platform featuring real-poster showtimes, QR ticket sales and verification, theater room management, role hierarchies, approval workflows, and daily cash-register closing.',
    },
    problem: {
      es: 'Simular la operación real de un cine comercial con separación de permisos entre clientes, empleados, encargados, gerentes y dueño, manteniendo consistencia de asientos y trazabilidad contable.',
      en: 'Model realistic commercial cinema operations with role-based permissions spanning customers, clerks, supervisors, managers, and owners—keeping seat availability and cash totals consistent.',
    },
    solution: {
      es: 'Desarrollé una arquitectura por capas en Java 21 + JavaFX 21 + MySQL 8.0/8.4 (JDBC) con 21 controladores FXML en 17 pantallas, códigos QR con ZXing, tema oscuro/claro conmutables, carrusel dinámico y suite automatizada en JUnit 5 + Mockito.',
      en: 'Engineered a layered Java 21 + JavaFX 21 + MySQL 8.0/8.4 (JDBC) application with 21 FXML controllers across 17 views, ZXing QR codes, switchable dark/light themes, dynamic login carousel, and JUnit 5 + Mockito test coverage.',
    },
    stack: ['Java 21', 'JavaFX 21', 'MySQL 8.0 / 8.4', 'JDBC', 'ZXing QR', 'JUnit 5', 'Mockito', 'Maven', 'jpackage'],
    metrics: [
      { value: '17 / 21', label: { es: 'Pantallas / Ctrl FXML', en: 'Screens / FXML Ctrls' } },
      { value: '12 / 31', label: { es: 'Tablas / SPs', en: 'Tables / SPs' } },
      { value: '73', label: { es: 'Pruebas unitarias', en: 'Unit tests (0 fail)' } },
      { value: '14', label: { es: 'Checks SQL', en: 'SQL regression checks' } },
    ],
    highlights: {
      es: [
        'Generación y validación de boletos con códigos QR únicos usando ZXing.',
        'Tema oscuro/claro unificado en cine-kinal-theme.css con 18 TableView ajustadas al ancho.',
        'Carrusel automático en login y registro con pósters de respaldo local si no hay cartelera.',
        'Botón integrado en el sidebar que enlaza directamente con el CV en PDF.',
      ],
      en: [
        'Unique QR code ticket generation and entry validation powered by ZXing.',
        'Unified dark/light theming in cine-kinal-theme.css with 18 constrained-width TableViews.',
        'Auto-cycling login/signup poster carousel with local fallback art.',
        'Built-in sidebar shortcut opening the candidate resume PDF.',
      ],
    },
    images: [
      { src: './images/projects/cine/menu.png', caption: { es: 'Dashboard principal (tema oscuro navy/oro)', en: 'Main dashboard (navy/gold dark theme)' } },
      { src: './images/projects/cine/cartelera.png', caption: { es: 'Cartelera, mapa de asientos y detalle', en: 'Showtimes, seat map & movie detail' } },
      { src: './images/projects/cine/login.png', caption: { es: 'Login split-screen con carrusel de pósters', en: 'Split-screen login with poster carousel' } },
      { src: './images/projects/cine/registro.png', caption: { es: 'Registro oscuro con branding Cine Kinal', en: 'Dark registration screen with branding' } },
      { src: './images/projects/cine/menu-claro.png', caption: { es: 'Tema claro conmutable desde preferencias', en: 'Switchable light theme' } },
      { src: './images/projects/cine/solicitudes.png', caption: { es: 'Flujo de solicitudes pendientes por jerarquía', en: 'Hierarchical pending approval requests' } },
    ],
    repoUrl: 'https://github.com/gbarillas-2026256/Aplicacion-Cine-Kinal-GusBari2026256',
    liveUrl: null,
    note: null,
  },
  {
    id: 'cv-interactivo',
    category: 'web',
    status: { es: 'En producción · ATS + Web', en: 'Live · ATS + Web' },
    period: { es: 'Dic 2026', en: 'Dec 2026' },
    title: {
      es: 'CV Web Interactivo — Arquitectura Dual ES/EN',
      en: 'Interactive Web Resume — Dual ES/EN Architecture',
    },
    subtitle: {
      es: 'Hoja Carta imprimible + 8 PDFs ATS + 12 certificaciones verificables',
      en: 'Printable Letter sheet + 8 ATS PDFs + 12 verifiable credentials',
    },
    summary: {
      es: 'Currículum web modular sin frameworks pesados con cambio instantáneo ES/EN, 3 enfoques por rol (Principal, Backend, Soporte TI), menú de correo/WhatsApp prellenado, fondo de Fundación Kinal y asistente Bakugan Drago.',
      en: 'Lightweight modular web resume with instant ES/EN switching, 3 role-specific tracks (General, Backend, IT Support), pre-filled email/WhatsApp actions, Fundación Kinal backdrop, and the Bakugan Drago assistant.',
    },
    problem: {
      es: 'Los PDFs estáticos aburren a lectores humanos, mientras que las webs llamativas suelen romperse en filtros ATS. Se necesitaba una solución dual que rindiera al máximo en ambos mundos.',
      en: 'Static PDFs feel rigid to human reviewers, while flashy web resumes often fail ATS parsers. The goal was a dual-architecture resume excelling in both worlds.',
    },
    solution: {
      es: 'Desarrollé un sitio HTML/CSS/JS optimizado con @media print calibrado a 1 página Carta, DOM reordenado dinámicamente (`syncVariantDomOrder`), imágenes WebP, PDFs comprimidos (8 archivos) y despliegue en Cloudflare Workers.',
      en: 'Built a tuned HTML/CSS/JS app with 1-page Letter print CSS, dynamic DOM reordering (`syncVariantDomOrder`), WebP imagery, 8 compressed ATS PDFs, and Cloudflare Workers hosting.',
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Edge PDF ATS', 'ARIA / SEO', 'Cloudflare Workers', 'GitHub Pages'],
    metrics: [
      { value: '8', label: { es: 'PDFs ATS (1 pág.)', en: 'ATS PDFs (1 pg.)' } },
      { value: '12', label: { es: 'Diplomas enlazados', en: 'Linked diplomas' } },
      { value: 'ES/EN', label: { es: 'Bilingüe real', en: 'Full bilingual' } },
      { value: '3', label: { es: 'Enfoques por rol', en: 'Role tracks' } },
    ],
    highlights: {
      es: [
        'Orden ATS verificado: correo electrónico extraído en cabecera junto a WhatsApp, GitHub y LinkedIn.',
        'Validación en vivo de ajuste exacto a 1 página Carta y navegación por teclado accesible (ARIA tabs).',
        '12 diplomas comprimidos (incluidos Commit Academy, Platzi, Konstruedu, BIG school, Galileo IRE).',
      ],
      en: [
        'Verified ATS reading order: email extracted at the top alongside WhatsApp, GitHub, and LinkedIn.',
        'Live 1-page Letter fit detector and keyboard-accessible ARIA tablist navigation.',
        '12 compressed diploma PDFs (Commit Academy, Platzi, Konstruedu, BIG school, Galileo IRE).',
      ],
    },
    images: [
      { src: './images/brand/fondo-kinal.jpg', caption: { es: 'Fondo arquitectónico de Fundación Kinal integrado en el CV', en: 'Fundación Kinal architectural backdrop featured in the CV' } },
    ],
    repoUrl: 'https://github.com/gbarillas-2026256/cv',
    liveUrl: 'https://cv.efrainbarillas19.workers.dev/',
    note: null,
  },
];

export const EVOLUTION_REPOS = [
  {
    name: 'aplicacion-cine-solitario-gb2026256',
    date: { es: 'Dic 2026', en: 'Dec 2026' },
    desc: {
      es: 'Primera versión bimestral de Cine Kinal (base del rediseño v1.1.3).',
      en: 'First term edition of Cine Kinal (foundation for v1.1.3 redesign).',
    },
    url: 'https://github.com/gbarillas-2026256/aplicacion-cine-solitario-gb2026256',
  },
  {
    name: 'javafx-simulacion-login-ves-GUSTAVO',
    date: { es: 'Jul 2026', en: 'Jul 2026' },
    desc: {
      es: 'Ejercicio inicial de inicio de sesión y validación en JavaFX.',
      en: 'Early JavaFX login simulation and input validation exercise.',
    },
    url: 'https://github.com/gbarillas-2026256/javafx-simulacion-login-ves-GUSTAVO',
  },
  {
    name: 'javafx-lista-registro-personas',
    date: { es: 'Jul 2026', en: 'Jul 2026' },
    desc: {
      es: 'Práctica base de POO y MVC con listas en JavaFX.',
      en: 'Foundational OOP and MVC list management exercise in JavaFX.',
    },
    url: 'https://github.com/gbarillas-2026256/javafx-lista-registro-personas',
  },
];

export const TIMELINE = [
  {
    id: 'congreso',
    kind: 'work',
    period: { es: '19 oct – 10 dic 2026', en: 'Oct 19 – Dec 10, 2026' },
    role: { es: 'Practicante de Desarrollo y Bases de Datos (300 h)', en: 'Software & Database Engineering Intern (300 h)' },
    org: { es: 'Congreso de la República de Guatemala · Depto. RRHH', en: 'Congress of the Republic of Guatemala · HR Dept.' },
    badge: { es: 'Práctica Profesional', en: 'Internship' },
    points: {
      es: [
        'Diseñé y construí "Inventario RRHH" en Java 21, JavaFX 21 y MySQL 8.4 LTS (25 tablas, 62 procedimientos almacenados, 38 triggers).',
        'Apliqué seguridad de producción: TLS (VERIFY_CA), BCrypt, mínimo privilegio, hashes SHA-256 en comprobantes y modo TESTER enmascarado.',
        'Automaticé reportes Excel (Apache POI) y empaqueté instalador MSI nativo (jpackage + WiX); 83 pruebas unitarias + 3 de integración.',
      ],
      en: [
        'Designed and built "Inventario RRHH" using Java 21, JavaFX 21, and MySQL 8.4 LTS (25 tables, 62 stored procedures, 38 triggers).',
        'Enforced security controls: TLS (VERIFY_CA), BCrypt hashing, least-privilege roles, SHA-256 attachment hashes, and masked TESTER mode.',
        'Automated Excel reporting (Apache POI) and packaged a native Windows MSI (jpackage + WiX); 83 unit + 3 integration tests.',
      ],
    },
  },
  {
    id: 'soporte',
    kind: 'work',
    period: { es: '2022 – Presente (4 años)', en: '2022 – Present (4 years)' },
    role: { es: 'Técnico de Soporte TI Independiente', en: 'Independent IT Support Technician' },
    org: { es: 'PCs, Impresoras & Redes · Mixco, Guatemala', en: 'PCs, Printers & Networks · Mixco, Guatemala' },
    badge: { es: 'Autónomo', en: 'Independent' },
    points: {
      es: [
        'Diagnóstico hardware/software, ensamblaje de PC, limpieza profunda, formateo, instalación de drivers y recuperación de SO/datos.',
        'Reparación de impresoras Canon y HP DeskJet: ajuste/reemplazo de piezas, atascos, reseteo, configuración de red y controladores.',
        'Apoyo en electrónica y soldadura básica general.',
      ],
      en: [
        'Hardware/software diagnostics, PC assembly, deep cleaning, OS/driver installs, and data/system recovery.',
        'Canon & HP DeskJet printer servicing: part replacement/calibration, jam clearance, resets, network printing, and drivers.',
        'Hands-on foundation in electronics and basic general soldering.',
      ],
    },
  },
  {
    id: 'kinal',
    kind: 'edu',
    period: { es: 'Ene 2026 – en curso (5.º Perito 2027)', en: 'Jan 2026 – Present (5th Year 2027)' },
    role: { es: 'Perito en Informática [IN4AV]', en: 'Computer Science Technical Diploma (Perito)' },
    org: { es: 'Centro Educativo Técnico Laboral Fundación Kinal', en: 'Fundación Kinal Technical Center' },
    badge: { es: 'Educación', en: 'Education' },
    points: {
      es: [
        'Formación técnica intensiva en programación orientada a objetos, estructuras de datos, JavaFX, bases de datos MySQL y buenas prácticas.',
        'Desarrollo paralelo de 12 certificaciones externas (Cloud AWS, RAG, IA, Desarrollo Web) y proyectos web reales en Cloudflare y Supabase.',
      ],
      en: [
        'Intensive technical track covering OOP, data structures, JavaFX, MySQL relational databases, and engineering discipline.',
        'Paired with 12 external certifications (AWS Cloud, RAG, AI, Web) and live web deployments on Cloudflare and Supabase.',
      ],
    },
  },
];

export const STACK_TIERS = [
  {
    id: 'proven',
    badge: { es: 'Nivel Real', en: 'Proven' },
    title: { es: 'Probado en proyectos reales', en: 'Proven in real projects' },
    desc: {
      es: 'Tecnologías con código entregable, pruebas automatizadas o despliegue verificable.',
      en: 'Technologies backed by shipped code, automated tests, or live deployments.',
    },
    items: {
      es: [
        'Java 21', 'JavaFX 21 (FXML)', 'MySQL 8.0 / 8.4 LTS', 'JDBC & HikariCP',
        'BCrypt & TLS VERIFY_CA', 'Apache POI', 'ZXing QR', 'JUnit 5 & Mockito',
        'Maven', 'Git & GitHub', 'WiX / jpackage (MSI)', 'HTML5', 'CSS3',
        'JavaScript (ES6+)', 'Vite', 'Cloudflare Pages / Workers / D1',
        'Supabase (Auth · Postgres · RLS · Storage)', 'SEO / Schema.org / llms.txt',
        'AI-Assisted Dev (multi-modelo)',
      ],
      en: [
        'Java 21', 'JavaFX 21 (FXML)', 'MySQL 8.0 / 8.4 LTS', 'JDBC & HikariCP',
        'BCrypt & TLS VERIFY_CA', 'Apache POI', 'ZXing QR', 'JUnit 5 & Mockito',
        'Maven', 'Git & GitHub', 'WiX / jpackage (MSI)', 'HTML5', 'CSS3',
        'JavaScript (ES6+)', 'Vite', 'Cloudflare Pages / Workers / D1',
        'Supabase (Auth · Postgres · RLS · Storage)', 'SEO / Schema.org / llms.txt',
        'AI-Assisted Dev (multi-model)',
      ],
    },
  },
  {
    id: 'active',
    badge: { es: 'En progreso', en: 'Building / Learning' },
    title: { es: 'En construcción activa y formación', en: 'Active builds & ongoing training' },
    desc: {
      es: 'Stack usado en Galería Chaos o estudiado con examen; lo separo con honestidad del núcleo consolidado.',
      en: 'Stack used in Galería Chaos or exam-verified theory; transparently separated from mature production tools.',
    },
    items: {
      es: [
        'React 18', 'Tailwind CSS 3', 'React Router 7', 'Python 3',
        'FastAPI', 'SQLAlchemy & Alembic', 'PyJWT', 'pytest (61 pruebas)',
        'Render Cloud', 'AWS Fundamentals (EC2 · S3 · Lambda · DynamoDB)',
        'RAG (teoría: chunking · embeddings · pgvector)', 'Patrones agénticos & MCP',
      ],
      en: [
        'React 18', 'Tailwind CSS 3', 'React Router 7', 'Python 3',
        'FastAPI', 'SQLAlchemy & Alembic', 'PyJWT', 'pytest (61 tests)',
        'Render Cloud', 'AWS Fundamentals (EC2 · S3 · Lambda · DynamoDB)',
        'RAG (theory: chunking · embeddings · pgvector)', 'Agentic patterns & MCP',
      ],
    },
  },
  {
    id: 'support',
    badge: { es: '4 años', en: '4 years' },
    title: { es: 'Soporte TI, Hardware & Creatividad', en: 'IT Support, Hardware & Creative' },
    desc: {
      es: 'Experiencia directa en diagnóstico técnico, mantenimiento y producción visual.',
      en: 'Hands-on experience across technical troubleshooting, maintenance, and visual design.',
    },
    items: {
      es: [
        'Ensamblaje y limpieza profunda de PC', 'Diagnóstico HW / SW',
        'Formateo, drivers y recuperación SO/datos', 'Impresoras Canon & HP DeskJet',
        'Redes e impresión compartida', 'Reseteo y ajuste mecánico',
        'Soldadura básica general', 'Figma & identidad visual',
        'Edición de video / audio',
      ],
      en: [
        'PC assembly & deep cleaning', 'HW / SW diagnostics',
        'OS installs, drivers & data recovery', 'Canon & HP DeskJet printers',
        'Shared network printing', 'Resets & mechanical calibration',
        'Basic general soldering', 'Figma & brand identity',
        'Video / audio editing',
      ],
    },
  },
];

export const CERTIFICATIONS = [
  {
    id: 'c1', block: 'A', tags: ['core', 'ai'],
    school: 'Commit Academy',
    date: { es: '16 nov 2026', en: 'Nov 16, 2026' },
    badge: { es: 'Examen aprobado', en: 'Exam passed' },
    title: { es: 'Taller de RAG (AI Engineering)', en: 'RAG Workshop (AI Engineering)' },
    meta: { es: 'ID: cert__RGb15C3xR · Verificación oficial', en: 'ID: cert__RGb15C3xR · Public verification' },
    desc: { es: 'LLMs, embeddings con Postgres + pgvector y patrones de arquitecturas RAG.', en: 'LLMs, Postgres + pgvector embeddings, and RAG system patterns.' },
    pdf: './certificados/commit-academy-rag.pdf',
    verifyUrl: 'https://www.commitacademy.io/app/verify-certificate/cert__RGb15C3xR',
    verifyLabel: { es: 'Verificar', en: 'Verify' },
  },
  {
    id: 'c2', block: 'A', tags: ['core', 'cloud'],
    school: 'Commit Academy',
    date: { es: '19 sep 2026', en: 'Sep 19, 2026' },
    badge: { es: 'Examen aprobado', en: 'Exam passed' },
    title: { es: 'Fundamentos de AWS: Cloud, Serverless y Operación', en: 'AWS Fundamentals: Cloud, Serverless & Operations' },
    meta: { es: 'ID: cert__C6sGRdOEM · Examen Jornadas Cloud', en: 'ID: cert__C6sGRdOEM · Cloud Exam' },
    desc: { es: 'Arquitectura cloud, serverless, almacenamiento y redes (EC2, S3, Lambda, API Gateway, DynamoDB, CloudFront, ECS).', en: 'Cloud architecture, serverless compute, storage, and networking (EC2, S3, Lambda, API Gateway, DynamoDB, CloudFront, ECS).' },
    pdf: './certificados/commit-academy-aws.pdf',
    verifyUrl: 'https://www.commitacademy.io/app/verify-certificate/cert__C6sGRdOEM',
    verifyLabel: { es: 'Verificar', en: 'Verify' },
  },
  {
    id: 'c3', block: 'A', tags: ['core', 'ai'],
    school: 'Platzi',
    date: { es: '10 nov 2026', en: 'Nov 10, 2026' },
    badge: { es: 'Curso aprobado · 12 h', en: 'Completed · 12 h' },
    title: { es: 'Introducción a la Inteligencia Artificial', en: 'Introduction to Artificial Intelligence' },
    meta: { es: 'Cód.: d56692ac-80d2-4a7c-a3ff-c6eae2fbb68e', en: 'Code: d56692ac-80d2-4a7c-a3ff-c6eae2fbb68e' },
    desc: { es: 'Fundamentos de IA moderna, flujo con modelos de lenguaje y casos de aplicación.', en: 'Modern AI foundations, LLM workflows, and practical use cases.' },
    pdf: './certificados/platzi-introduccion-ia.pdf',
    verifyUrl: 'https://platzi.com/@efrainbarillas19/',
    verifyLabel: { es: 'Perfil', en: 'Profile' },
  },
  {
    id: 'c4', block: 'A', tags: ['core', 'ai'],
    school: 'Konstruedu',
    date: { es: '07 nov 2026', en: 'Nov 07, 2026' },
    badge: { es: 'Intensivo · 4 h', en: 'Intensive · 4 h' },
    title: { es: 'Curso Intensivo: IA para Ingenieros', en: 'Intensive Course: AI for Engineers' },
    meta: { es: 'ID: da146118-dad8-11f1-b906-02ffd23b0137', en: 'ID: da146118-dad8-11f1-b906-02ffd23b0137' },
    desc: { es: 'Aplicación práctica de herramientas e ingeniería asistida por IA en flujos técnicos.', en: 'Practical AI-assisted engineering workflows and structured technical prompting.' },
    pdf: './certificados/konstruedu-ia-ingenieros.pdf',
    verifyUrl: 'https://konstruedu.com/certificate/view/da146118-dad8-11f1-b906-02ffd23b0137',
    verifyLabel: { es: 'Verificar', en: 'Verify' },
  },
  {
    id: 'c5', block: 'A', tags: ['core', 'dev'],
    school: 'MoureDev & BIG school',
    date: { es: '30 oct 2026', en: 'Oct 30, 2026' },
    badge: { es: 'Asistencia · 4 h', en: 'Attendance · 4 h' },
    title: { es: 'Iniciación al Desarrollo con IA', en: 'Getting Started with AI Development' },
    meta: { es: 'Flujo "El Nuevo Programador"', en: '"El Nuevo Programador" workshop' },
    desc: { es: 'Asistencia de IA aplicada al ciclo de desarrollo, revisión y productividad en código.', en: 'AI-assisted development lifecycle, code review, and productivity.' },
    pdf: './certificados/big-school-mouredev-desarrollo-ia.pdf',
    verifyUrl: null,
  },
  {
    id: 'c6', block: 'A', tags: ['core', 'dev'],
    school: 'BIGSEO & BIG school',
    date: { es: '17 nov 2026', en: 'Nov 17, 2026' },
    badge: { es: 'Asistencia · 6 h', en: 'Attendance · 6 h' },
    title: { es: 'Curso de SEO con IA', en: 'AI SEO Course' },
    meta: { es: 'BIG school · Posicionamiento & Semántica', en: 'BIG school · Search & Semantics' },
    desc: { es: 'Posicionamiento web, estructura semántica y visibilidad orgánica asistida por IA.', en: 'Search optimization, semantic web structure, and AI-assisted organic visibility.' },
    pdf: './certificados/big-school-seo-ia.pdf',
    verifyUrl: null,
  },
  {
    id: 'c7', block: 'B', tags: ['comp'],
    school: 'Universidad Galileo · IRE',
    date: { es: '21 nov 2026', en: 'Nov 21, 2026' },
    badge: { es: 'Constancia · 3 h', en: 'Attendance · 3 h' },
    title: { es: 'MasterClass: IA en Proyectos Energéticos', en: 'MasterClass: AI in Energy Projects' },
    meta: { es: '20 años IRE · Charla informativa e introductoria', en: 'IRE 20th Anniversary · Introductory session' },
    desc: { es: 'Acredita únicamente asistencia a charla abierta de divulgación (no certifica competencias profesionales).', en: 'Records attendance at an open introductory MasterClass (does not certify professional licensure).' },
    pdf: './certificados/galileo-ire-masterclass-ia-energia.pdf',
    verifyUrl: null,
  },
  {
    id: 'c8', block: 'B', tags: ['comp'],
    school: 'BIG school · D|C',
    date: { es: '15 nov 2026', en: 'Nov 15, 2026' },
    badge: { es: 'Asistencia · 4 h', en: 'Attendance · 4 h' },
    title: { es: 'IA para Profesionales del Derecho', en: 'AI for Legal Professionals' },
    meta: { es: 'Jornadas sectoriales complementarias', en: 'Complementary sector workshop' },
    desc: { es: 'Uso práctico de IA en análisis normativo, documentación legal y flujos administrativos.', en: 'Applied AI for regulatory analysis, legal documentation, and workflows.' },
    pdf: './certificados/big-school-ia-derecho.pdf',
    verifyUrl: null,
  },
  {
    id: 'c9', block: 'B', tags: ['comp'],
    school: 'Netzun',
    date: { es: '18 nov 2026', en: 'Nov 18, 2026' },
    badge: { es: 'Charla online', en: 'Online session' },
    title: { es: 'IA aplicada a Recursos Humanos', en: 'AI Applied to Human Resources' },
    meta: { es: 'Código impreso: 13D96A7F', en: 'Printed code: 13D96A7F' },
    desc: { es: 'Optimización administrativa y gestión de talento humano con herramientas de IA.', en: 'HR operations and administrative optimization with AI tools.' },
    pdf: './certificados/netzun-ia-rrhh.pdf',
    verifyUrl: null,
  },
  {
    id: 'c10', block: 'B', tags: ['comp'],
    school: 'CenteIA Education',
    date: { es: '26 – 28 oct 2026', en: 'Oct 26 – 28, 2026' },
    badge: { es: 'Evento · 3 clases', en: 'Live · 3 classes' },
    title: { es: 'Evento "Tu Segundo Yo 24/7"', en: '"Tu Segundo Yo 24/7" Live Event' },
    meta: { es: 'Asistencia a entrenamiento en vivo', en: 'Live training attendance' },
    desc: { es: 'Asistentes personales y automatización de tareas repetitivas con IA.', en: 'Personal assistants and task automation workflows using AI.' },
    pdf: './certificados/centeia-tu-segundo-yo.pdf',
    verifyUrl: null,
  },
  {
    id: 'c11', block: 'B', tags: ['comp'],
    school: 'Platzi',
    date: { es: '25 oct 2022', en: 'Oct 25, 2022' },
    badge: { es: 'Metodología · 7 h', en: 'Methodology · 7 h' },
    title: { es: 'Course of Strategies to Learn English Online', en: 'Course of Strategies to Learn English Online' },
    meta: { es: 'Cód.: 784aac3b · No equivale a MCER', en: 'Code: 784aac3b · Not CEFR level' },
    desc: { es: 'Hábitos y metodología para aprendizaje autónomo de inglés; no acredita nivel oficial MCER.', en: 'Self-directed English study methodology; not an official CEFR proficiency certificate.' },
    pdf: './certificados/platzi-estrategias-ingles.pdf',
    verifyUrl: 'https://platzi.com/@efrainbarillas19/',
    verifyLabel: { es: 'Perfil', en: 'Profile' },
  },
  {
    id: 'c12', block: 'B', tags: ['comp'],
    school: 'Isra Bravo & BIG school',
    date: { es: '15 dic 2026', en: 'Dec 15, 2026' },
    badge: { es: 'Asistencia · 2 h', en: 'Attendance · 2 h' },
    title: { es: 'Evento "Vender o Desaparecer"', en: '"Vender o Desaparecer" Event' },
    meta: { es: 'Ventas, persuasión y comunicación comercial', en: 'Sales, persuasion & commercial copy' },
    desc: { es: 'Sesión práctica de comunicación comercial dirigida por Isra Bravo (con Romuald Fons).', en: 'Practical sales and communication session led by Isra Bravo (with Romuald Fons).' },
    pdf: './certificados/big-school-isra-bravo-vender-o-desaparecer.pdf',
    verifyUrl: null,
  },
];

export const PORTFOLIO_DATA = {
  es: {
    metaTitle: 'Gustavo Barillas — Portafolio | Software, Web Full-Stack & Soporte TI',
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      experience: 'Recorrido',
      stack: 'Stack',
      certs: 'Certificaciones',
      contact: 'Contacto',
      cvBtn: 'CV Web',
      tablistAria: 'Secciones del portafolio',
    },
    transition: {
      status: '// PORTAL CHAOS × MILENIO',
    },
    overview: {
      featuredEyebrow: '// DESTACADOS',
      featuredTitle: 'Acceso directo a proyectos clave',
      viewAll: 'Ver todos los proyectos',
      exploreTab: 'Explorar',
      serviceTabs: ['proyectos', 'stack', 'recorrido'],
    },
    themes: {
      label: 'Estilo visual',
      hybrid: 'Híbrido',
      pro: 'Pro',
      nerv: 'NERV',
    },
    hero: {
      eyebrow: 'SYS_ID: GBARILLAS-2026256 · FUNDACIÓN KINAL [IN4AV]',
      status: 'Disponible · Presencial, híbrido o remoto',
      role: 'Desarrollador de Software Junior · Web Full-Stack · Soporte TI',
      bio: 'Construyo sistemas confiables en Java 21 / MySQL 8.4 con seguridad real (TLS, BCrypt, JUnit 5) y aplicaciones web modernas con React, FastAPI, Cloudflare y Supabase — respaldado por 300 h de práctica en el Congreso de la República y 4 años reparando PCs e impresoras.',
      ctaProjects: 'Explorar proyectos',
      ctaCv: 'Abrir CV Interactivo',
      ctaPdf: 'Descargar PDF ATS',
      photoZoom: 'Ampliar foto',
      photoAlt: 'Fotografía profesional de Gustavo Barillas',
      modalTitle: 'Gustavo Barillas — Fotografía de Perfil',
      modalCaption: 'Perito en Informática · Fundación Kinal · Mixco, Guatemala',
    },
    kpis: [
      { value: '300 h', label: 'Práctica Congreso RRHH' },
      { value: '4 años', label: 'Soporte TI (PC & impresoras)' },
      { value: '12', label: 'Certificaciones documentadas' },
      { value: '217', label: 'Tests (83+73 JUnit · 61 pytest)' },
    ],
    services: {
      eyebrow: '// ESPECIALIDADES',
      title: 'Las 3 áreas que mejor domino',
      items: [
        {
          title: 'Backend & Desktop Java',
          desc: 'Sistemas por capas en Java 21, JavaFX y MySQL 8.4 con procedimientos almacenados, triggers, cifrado TLS VERIFY_CA, reportes Apache POI e instaladores MSI.',
          tag: '83 + 73 pruebas JUnit 5',
        },
        {
          title: 'Web Moderna & Edge Cloud',
          desc: 'Sitios estáticos y SPAs bilingües desplegados en Cloudflare Pages/Workers + D1, APIs FastAPI con JWT y Supabase (PostgreSQL, RLS y Storage).',
          tag: 'Solenne · Chaos · CV',
        },
        {
          title: 'Soporte TI & Hardware',
          desc: 'Diagnóstico y mantenimiento preventivo/correctivo de PCs e impresoras Canon y HP DeskJet, recuperación de datos, redes locales y soldadura básica.',
          tag: '2022 – Presente (4 años)',
        },
      ],
    },
    projects: {
      eyebrow: '// CASOS DE ESTUDIO',
      title: 'Proyectos construidos y verificables',
      subtitle: 'Cada tarjeta combina capturas reales, arquitectura, seguridad y estado honesto del proyecto.',
      filters: { all: 'Todos', desktop: 'Desktop & SQL', web: 'Web & API' },
      openCase: 'Ver caso de estudio',
      live: 'Sitio en vivo',
      code: 'GitHub',
      privateBadge: 'Repo privado (cliente)',
      evoTitle: 'Evolución en GitHub (proyectos iniciales públicos)',
      evoDesc: 'Mantengo públicos mis primeros ejercicios de JavaFX y la versión previa de Cine Kinal para mostrar mi progreso real de julio a diciembre de 2026.',
      modal: {
        problem: 'El reto',
        solution: 'Solución e ingeniería',
        highlights: 'Puntos clave y seguridad',
        close: 'Cerrar',
        prev: 'Imagen anterior',
        next: 'Siguiente imagen',
      },
    },
    experience: {
      eyebrow: '// TRAYECTORIA',
      title: 'Experiencia y formación técnica',
      subtitle: 'Recorrido comprobable desde soporte independiente hasta desarrollo institucional y Fundación Kinal.',
    },
    stack: {
      eyebrow: '// ARSENAL TÉCNICO',
      title: 'Transparencia total en mi stack',
      subtitle: 'Separo con claridad lo probado en proyectos reales, lo que está en construcción/estudio y mis capacidades de hardware.',
    },
    certs: {
      eyebrow: '// CREDENCIALES · 2022–2026',
      title: 'Certificaciones y Formación por Escuela',
      subtitle: 'Todas incluyen acceso directo al diploma PDF local o validación pública. Se diferencia con honestidad entre exámenes aprobados, constancias y formación complementaria.',
      filters: {
        all: 'Todas',
        core: 'Núcleo Técnico',
        ai: 'IA & RAG',
        cloud: 'Cloud AWS',
        dev: 'Desarrollo & Web',
        comp: 'Complementaria',
      },
      viewPdf: 'Ver diploma PDF',
    },
    languages: {
      eyebrow: '// IDIOMAS & IA',
      title: 'Nivel real verificado',
      esTitle: 'Español',
      esVal: 'Nativo',
      enTitle: 'Inglés',
      enVal: 'A2 general / B1 en lectura técnica',
      enNote: 'Referencia diagnóstica Platzi (Reading B1 · Writing B1 · Listening A2 · Speaking A2). Documentación técnica y subtítulos en inglés.',
      aiTitle: 'Inteligencia Artificial (3 capas honestas)',
      aiItems: [
        'Prompting multi-modelo: Intermedio (contraste de soluciones entre modelos).',
        'Desarrollo asistido por IA: Básico–Intermedio (revisión de código y pruebas).',
        'APIs LLM, RAG y MCP: Teórico / en formación (certificado Commit Academy con examen; pipeline propio pendiente).',
      ],
    },
    contact: {
      eyebrow: '// CONECTEMOS',
      title: '¿Buscas a un junior con bases reales y ganas de construir?',
      subtitle: 'Disponible para prácticas, roles junior de desarrollo (Java / Web) o soporte técnico TI en modalidad presencial, híbrida o remota.',
      waBtn: 'Escribir por WhatsApp',
      gmailBtn: 'Redactar en Gmail',
      copyBtn: 'Copiar correo',
      copied: 'Correo copiado al portapapeles',
      copyFailed: 'No se pudo copiar el correo.',
      mailtoBtn: 'App de correo',
      cvBtn: 'Abrir CV Interactivo',
      footerNote: 'Construido con React 18, Vite 6 y Tailwind CSS 3 · Navegación por pestañas · Temas Híbrido / Pro / NERV · ES / EN.',
    },
    drago: {
      badge: 'Drago · Pyrus',
      hint: 'Guía rápida',
      openAria: 'Abrir asistente Drago',
      closeAria: 'Cerrar asistente Drago',
      speech: '¡Hola! ¿A qué sección del portafolio de Gustavo quieres saltar?',
      actions: {
        projects: 'Ver proyectos',
        certs: 'Ver certificaciones',
        theme: 'Probar modo NERV',
        themeAlt: 'Volver a modo Híbrido',
        cv: 'Abrir CV Web',
        contact: 'Ir a Contacto',
      },
    },
  },
  en: {
    metaTitle: 'Gustavo Barillas — Portfolio | Software, Full-Stack Web & IT Support',
    nav: {
      home: 'Home',
      projects: 'Projects',
      experience: 'Timeline',
      stack: 'Stack',
      certs: 'Certifications',
      contact: 'Contact',
      cvBtn: 'Web CV',
      tablistAria: 'Portfolio sections',
    },
    transition: {
      status: '// CHAOS × MILLENNIUM PORTAL',
    },
    overview: {
      featuredEyebrow: '// FEATURED',
      featuredTitle: 'Quick access to flagship work',
      viewAll: 'View all projects',
      exploreTab: 'Explore',
      serviceTabs: ['proyectos', 'stack', 'recorrido'],
    },
    themes: {
      label: 'Visual theme',
      hybrid: 'Hybrid',
      pro: 'Pro',
      nerv: 'NERV',
    },
    hero: {
      eyebrow: 'SYS_ID: GBARILLAS-2026256 · FUNDACIÓN KINAL [IN4AV]',
      status: 'Available · On-site, hybrid, or remote',
      role: 'Junior Software Developer · Full-Stack Web · IT Support',
      bio: 'I build reliable Java 21 / MySQL 8.4 systems with real security (TLS, BCrypt, JUnit 5) and modern web apps powered by React, FastAPI, Cloudflare, and Supabase—backed by a 300-hour Congress HR internship and 4 years servicing PCs & printers.',
      ctaProjects: 'Explore projects',
      ctaCv: 'Open Web Resume',
      ctaPdf: 'Download ATS PDF',
      photoZoom: 'Expand photo',
      photoAlt: 'Profile photo of Gustavo Barillas',
      modalTitle: 'Gustavo Barillas — Profile Photo',
      modalCaption: 'Computer Science Student · Fundación Kinal · Mixco, Guatemala',
    },
    kpis: [
      { value: '300 h', label: 'Congress HR internship' },
      { value: '4 yrs', label: 'IT support (PC & printers)' },
      { value: '12', label: 'Documented diplomas' },
      { value: '217', label: 'Tests (83+73 JUnit · 61 pytest)' },
    ],
    services: {
      eyebrow: '// CORE STRENGTHS',
      title: 'The 3 areas I do best',
      items: [
        {
          title: 'Java Backend & Desktop',
          desc: 'Layered Java 21, JavaFX, and MySQL 8.4 systems featuring stored procedures, triggers, TLS VERIFY_CA, Apache POI reporting, and Windows MSI packaging.',
          tag: '83 + 73 JUnit 5 tests',
        },
        {
          title: 'Modern Web & Edge Cloud',
          desc: 'Static storefronts and bilingual SPAs deployed on Cloudflare Pages/Workers + D1, FastAPI JWT backends, and Supabase (PostgreSQL, RLS, Storage).',
          tag: 'Solenne · Chaos · CV',
        },
        {
          title: 'IT Support & Hardware',
          desc: 'Preventive and corrective servicing for PCs and Canon/HP DeskJet printers, OS/data recovery, local network printing, and basic soldering.',
          tag: '2022 – Present (4 years)',
        },
      ],
    },
    projects: {
      eyebrow: '// CASE STUDIES',
      title: 'Built & verifiable projects',
      subtitle: 'Each card pairs real captures with architecture details, security controls, and honest project status.',
      filters: { all: 'All', desktop: 'Desktop & SQL', web: 'Web & API' },
      openCase: 'View case study',
      live: 'Live site',
      code: 'GitHub',
      privateBadge: 'Private repo (client)',
      evoTitle: 'GitHub evolution (early public repos)',
      evoDesc: 'I keep my early JavaFX exercises and initial Cine Kinal draft public to demonstrate genuine progress from July to December 2026.',
      modal: {
        problem: 'Challenge',
        solution: 'Solution & architecture',
        highlights: 'Key highlights & security',
        close: 'Close',
        prev: 'Previous image',
        next: 'Next image',
      },
    },
    experience: {
      eyebrow: '// TIMELINE',
      title: 'Experience & technical education',
      subtitle: 'Verifiable journey spanning independent hardware support, institutional engineering, and Fundación Kinal.',
    },
    stack: {
      eyebrow: '// TECHNICAL ARSENAL',
      title: 'Full transparency across my stack',
      subtitle: 'Clearly separating production-proven tools from active builds/training and hands-on IT support.',
    },
    certs: {
      eyebrow: '// CREDENTIALS · 2022–2026',
      title: 'Certifications & Training by Academy',
      subtitle: 'Every diploma links directly to its local PDF copy or public verification URL—transparently distinguishing passed exams from attendance records.',
      filters: {
        all: 'All',
        core: 'Technical Core',
        ai: 'AI & RAG',
        cloud: 'AWS Cloud',
        dev: 'Dev & Web',
        comp: 'Complementary',
      },
      viewPdf: 'View diploma PDF',
    },
    languages: {
      eyebrow: '// LANGUAGES & AI',
      title: 'Verified real-world level',
      esTitle: 'Spanish',
      esVal: 'Native',
      enTitle: 'English',
      enVal: 'A2 overall / B1 technical reading',
      enNote: 'Platzi diagnostic reference (Reading B1 · Writing B1 · Listening A2 · Speaking A2). Technical docs & English captions.',
      aiTitle: 'Artificial Intelligence (3 honest layers)',
      aiItems: [
        'Multi-model prompting: Intermediate (cross-checking outputs across models).',
        'AI-assisted development: Basic–Intermediate (code review & testing workflow).',
        'LLM APIs, RAG & MCP: Theoretical / in training (exam-verified Commit Academy workshop; custom pipeline pending).',
      ],
    },
    contact: {
      eyebrow: '// CONNECT',
      title: 'Looking for a junior developer with real fundamentals?',
      subtitle: 'Open to internships, junior software roles (Java / Web), or IT support positions—on-site, hybrid, or remote.',
      waBtn: 'Message on WhatsApp',
      gmailBtn: 'Compose in Gmail',
      copyBtn: 'Copy email',
      copied: 'Email copied to clipboard',
      copyFailed: 'Could not copy the email address.',
      mailtoBtn: 'Mail app',
      cvBtn: 'Open Web Resume',
      footerNote: 'Built with React 18, Vite 6, and Tailwind CSS 3 · Tabbed navigation · Hybrid / Pro / NERV themes · ES / EN.',
    },
    drago: {
      badge: 'Drago · Pyrus',
      hint: 'Quick jump',
      openAria: 'Open Drago assistant',
      closeAria: 'Close Drago assistant',
      speech: 'Hey! Where in Gustavo’s portfolio would you like to jump?',
      actions: {
        projects: 'View projects',
        certs: 'View certifications',
        theme: 'Try NERV mode',
        themeAlt: 'Back to Hybrid mode',
        cv: 'Open Web Resume',
        contact: 'Go to Contact',
      },
    },
  },
};
