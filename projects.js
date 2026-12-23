// ============ Datos de proyectos (bilingüe) ============
// cat: ia | auto | full | back | desk | data
// flow: pasos del sistema (se dibujan como diagrama en lugar de una captura genérica)
// repo: solo repos públicos; private: true muestra "Código privado"
window.PROJECT_CATS = {
  es: { all: 'Todos', ia: 'IA & Agentes', auto: 'Automatización', full: 'Full Stack', back: 'Backend', desk: 'Escritorio', data: 'Datos' },
  en: { all: 'All', ia: 'AI & Agents', auto: 'Automation', full: 'Full Stack', back: 'Backend', desk: 'Desktop', data: 'Data' }
};

window.PROJECTS = [
  // ribbon: orden en la cinta 3D; su portada es media/proyectos/<id>.jpg (y .mp4 si video: true)
  {
    id: 'queukly', cat: 'full', ribbon: 1, video: true, live: 'https://queukly.lat', year: '2026', private: true,
    stack: ['Java 21', 'Spring Boot', 'React 19', 'PostgreSQL', 'Docker', 'Linux VPS', 'SSH'],
    flow: { es: ['Reserva por QR', 'API Spring Boot', 'Lock en PostgreSQL', 'WhatsApp al cliente'], en: ['QR booking', 'Spring Boot API', 'PostgreSQL lock', 'WhatsApp to client'] },
    title: { es: 'Queukly — SaaS de reservas y turnos', en: 'Queukly — Booking & queue SaaS' },
    desc: {
      es: 'SaaS multi-tenant para barberías y salones: agenda, fila virtual, membresías y confirmaciones automáticas por WhatsApp.',
      en: 'Multi-tenant SaaS for barbershops and salons: scheduling, virtual queue, memberships and automatic WhatsApp confirmations.'
    },
    long: {
      es: 'Backend en Spring Boot con ~25 módulos de dominio (citas, lista de espera, fila, pagos, inventario, promociones, reseñas, reportes) y frontend React 19 instalable como PWA. Evita reservas dobles con locks en PostgreSQL sin depender de Redis e integra WhatsApp mediante Evolution API autohospedada, con número propio para el negocio y para cada profesional.',
      en: 'Spring Boot backend with ~25 domain modules (appointments, waitlist, queue, payments, inventory, promos, reviews, reports) and an installable React 19 PWA. Prevents double bookings with PostgreSQL locks instead of Redis and integrates WhatsApp through a self-hosted Evolution API, with separate numbers for the business and each professional.'
    },
    highlights: {
      es: ['Autenticación JWT + Google OAuth2 y migraciones con Flyway', 'Links de reserva por QR, animaciones con Framer Motion y pruebas E2E con Playwright', 'Docker Compose (Postgres, backend, Nginx) desplegado en servidor Linux vía SSH'],
      en: ['JWT + Google OAuth2 auth and Flyway migrations', 'QR booking links, Framer Motion animations and Playwright E2E tests', 'Docker Compose (Postgres, backend, Nginx) deployed to a Linux server over SSH']
    }
  },
  {
    id: 'mesgora', cat: 'full', ribbon: 2, video: true, year: '2026', private: true,
    stack: ['Rust', 'Axum', 'Tokio', 'SQLite', 'WebSocket', 'rustls'],
    flow: { es: ['QR firmado de la mesa', 'Servidor Rust en el local', 'Comanda en cocina', 'Pago confirmado en caja'], en: ['Signed table QR', 'Rust server on site', 'Kitchen ticket', 'Payment confirmed at till'] },
    title: { es: 'Mesgora — pedidos y pagos desde la mesa', en: 'Mesgora — order and pay from the table' },
    desc: {
      es: 'Sistema para restaurantes en un solo binario de Rust: el cliente pide y paga por QR, y todo sigue funcionando si se cae internet.',
      en: 'Restaurant system in a single Rust binary: guests order and pay by QR, and everything keeps working when the internet drops.'
    },
    long: {
      es: 'Un equipo del local corre el servidor en Rust (Axum y Tokio), guarda todo en SQLite y sirve por el WiFi las pantallas de salón, cocina, caja, pagos y administración. Todas se actualizan en tiempo real por WebSocket. El cliente escanea el QR de su mesa, pide por rondas, divide la cuenta y paga por QR Bre-B; la caja confirma cada pago.',
      en: 'A machine on site runs the Rust server (Axum and Tokio), stores everything in SQLite and serves the floor, kitchen, till, payments and admin screens over WiFi. They all update in real time over WebSocket. Guests scan their table QR, order in rounds, split the bill and pay by Bre-B QR; the till confirms each payment.'
    },
    highlights: {
      es: ['QR firmados con HMAC: una mesa sin confirmar no envía nada a cocina', 'HTTPS en la red local con autoridad certificadora propia, sin depender de un dominio', 'PIN con argon2, permisos por rol revisados en el servidor y bitácora de anulaciones y pagos'],
      en: ['HMAC-signed QR codes: an unconfirmed table cannot send anything to the kitchen', 'HTTPS on the local network with its own certificate authority, no domain required', 'argon2 PINs, role permissions checked on the server and an audit log for voids and payments']
    }
  },
  {
    id: 'ops-agent', cat: 'ia', ribbon: 4, year: '2026', private: true,
    stack: ['Claude', 'Agent Skills', 'n8n', 'MySQL', 'RAG'],
    flow: { es: ['Ticket / proyecto', 'Agente + Skill', 'n8n · MySQL', 'Aprobación humana'], en: ['Ticket / project', 'Agent + Skill', 'n8n · MySQL', 'Human approval'] },
    title: { es: 'Agente de operaciones con Skills', en: 'Operations agent with Skills' },
    desc: {
      es: 'Skill para agentes de IA que operan proyectos, tickets, SLAs y migraciones de clientes en una empresa de software agro.',
      en: 'AI-agent skill that runs projects, tickets, SLAs and client migrations at an agri-software company.'
    },
    long: {
      es: 'Diseñé una skill que define cómo los agentes trabajan sobre la operación de la empresa: gestión de proyectos y tickets, seguimiento de SLAs y contratos, migración de clientes e integración con flujos de n8n. Incluye un agente de soporte con RAG y reglas de seguridad explícitas.',
      en: 'I designed a skill that defines how agents work on company operations: project and ticket management, SLA and contract tracking, client migration and n8n integration. It includes a RAG-based support agent and explicit safety rules.'
    },
    highlights: {
      es: ['Guardarraíles: sin secretos en contexto, sin datos inventados y aprobación humana antes de producción', 'Prompt engineering y manejo de contexto para tareas largas', 'Conectado a n8n, MySQL y una base vectorial (Qdrant) para soporte'],
      en: ['Guardrails: no secrets in context, no invented data, human approval before production', 'Prompt engineering and context management for long-running tasks', 'Connected to n8n, MySQL and a vector store (Qdrant) for support']
    }
  },
  {
    id: 'n8n-crm', cat: 'auto', ribbon: 7, year: '2026', private: true,
    stack: ['n8n', 'Webhooks', 'REST APIs', 'JavaScript'],
    flow: { es: ['Formulario', 'Webhook n8n', 'CRM: prospecto → cliente', 'Reunión agendada'], en: ['Form', 'n8n webhook', 'CRM: lead → client', 'Meeting booked'] },
    title: { es: 'Onboarding comercial en n8n', en: 'Sales onboarding in n8n' },
    desc: {
      es: 'Un formulario de primer contacto crea el prospecto, lo convierte en cliente y proyecto, y agenda la reunión solo.',
      en: 'A first-contact form creates the lead, converts it into a client and project, and books the meeting on its own.'
    },
    long: {
      es: 'Dos webhooks en n8n orquestan el ciclo comercial completo contra la API REST de una suite de operaciones: crean el prospecto en el CRM, lo promueven a cliente, abren el proyecto, calculan los espacios libres del calendario y reservan la reunión, sin intervención manual.',
      en: 'Two n8n webhooks orchestrate the full sales cycle against an operations suite REST API: they create the CRM lead, promote it to client, open the project, compute free calendar slots and book the meeting, with no manual steps.'
    },
    highlights: {
      es: ['Cálculo de disponibilidad de agenda dentro del flujo', 'Manejo de errores y reintentos por paso', 'Elimina tareas repetitivas del equipo comercial'],
      en: ['Calendar availability computed inside the flow', 'Per-step error handling and retries', 'Removes repetitive work from the sales team']
    }
  },
  {
    id: 'marketplace', cat: 'full', ribbon: 3, year: '2025', private: true,
    stack: ['Spring Boot 3', 'Next.js', 'Kafka', 'Redis', 'Elasticsearch', 'Caddy'],
    flow: { es: ['Tienda Next.js', 'API hexagonal', 'Kafka · Redis · ES', 'Factura electrónica'], en: ['Next.js store', 'Hexagonal API', 'Kafka · Redis · ES', 'E-invoice'] },
    title: { es: 'Marketplace multi-tenant', en: 'Multi-tenant marketplace' },
    desc: {
      es: 'Plataforma de e-commerce para Colombia con dominios propios por tienda, pagos, facturación electrónica y logística.',
      en: 'E-commerce platform for Colombia with custom domains per store, payments, e-invoicing and logistics.'
    },
    long: {
      es: 'Contribuidor principal del backend con arquitectura hexagonal (puertos y adaptadores). Integra pasarela de pagos local, facturación electrónica UBL 2.1, generación de guías de envío, eventos con Kafka, búsqueda con Elasticsearch y caché con Redis. Caddy emite SSL automático para el dominio de cada tienda.',
      en: 'Main backend contributor using hexagonal architecture (ports and adapters). Integrates a local payment gateway, UBL 2.1 e-invoicing, shipping labels, Kafka events, Elasticsearch search and Redis caching. Caddy issues automatic SSL for each store\'s domain.'
    },
    highlights: {
      es: ['CI/CD con GitHub Actions y GitLab CI, métricas con Prometheus y OpenAPI', 'PostgreSQL 16 + Flyway, MapStruct y pruebas end-to-end', 'Agentes y skills de Claude configurados en el repositorio'],
      en: ['CI/CD with GitHub Actions and GitLab CI, Prometheus metrics and OpenAPI', 'PostgreSQL 16 + Flyway, MapStruct and end-to-end tests', 'Claude agents and skills configured in the repository']
    }
  },
  {
    id: 'playwright-loaders', cat: 'auto', ribbon: 5, year: '2025', private: true,
    stack: ['Node.js', 'Playwright', 'Python', 'Excel'],
    flow: { es: ['Excel / JSON', 'Validación', 'Bot Playwright', 'ERP en producción'], en: ['Excel / JSON', 'Validation', 'Playwright bot', 'Production ERP'] },
    title: { es: 'Bots de carga masiva con Playwright', en: 'Playwright bulk-loading bots' },
    desc: {
      es: '~30 bots que cargan datos maestros en un ERP agroindustrial; uno migró 66.000 registros de forma reanudable.',
      en: '~30 bots that load master data into an agri-business ERP; one migrated 66,000 records resumably.'
    },
    long: {
      es: 'Automaticé la implementación de clientes: lotes, palmas, trabajadores, vehículos, plagas, enfermedades, trampas y campos de formularios dinámicos se cargan desde Excel con bots de Playwright, con checkpoints para reanudar cargas largas. Esta automatización apoyó la puesta en marcha de ~30 empresas agroindustriales.',
      en: 'I automated client onboarding: lots, palms, workers, vehicles, pests, diseases, traps and dynamic-form fields are loaded from Excel with Playwright bots, with checkpoints to resume long runs. This supported the go-live of ~30 agri-business companies.'
    },
    highlights: {
      es: ['Cargas reanudables con checkpoints', 'Validación previa de datos para evitar basura en producción', 'Horas de digitación manual convertidas en minutos'],
      en: ['Resumable loads with checkpoints', 'Pre-validation to keep bad data out of production', 'Hours of manual entry turned into minutes']
    }
  },

  // ---------- Índice ----------
  {
    id: 'cotadex', cat: 'full', year: '2026', private: true,
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Supabase'],
    title: { es: 'Cotadex — gestor de préstamos offline-first', en: 'Cotadex — offline-first loan manager' },
    desc: { es: 'App Android para prestamistas con abonos parciales y sincronización a la nube.', en: 'Android app for lenders with partial payments and cloud sync.' },
    long: {
      es: 'App Android con Kotlin y Jetpack Compose. Cada registro guarda su estado de sincronización (pendiente, sincronizado, error) y WorkManager + Hilt reintentan cada 15 minutos y al recuperar conexión, con resolución de conflictos contra Supabase.',
      en: 'Android app with Kotlin and Jetpack Compose. Each record keeps its sync status (pending, synced, error) and WorkManager + Hilt retry every 15 minutes and on reconnect, resolving conflicts against Supabase.'
    },
    highlights: {
      es: ['Arquitectura offline-first con Room', 'Recordatorios por WhatsApp', 'Scripts Python para importar CSV/Excel'],
      en: ['Offline-first architecture with Room', 'WhatsApp reminders', 'Python scripts to import CSV/Excel']
    }
  },
  {
    id: 'mcp-notes', cat: 'ia', year: '2026',
    stack: ['Python', 'MCP SDK', 'Yjs / CRDT'],
    title: { es: 'Servidores MCP para apps de notas', en: 'MCP servers for note apps' },
    desc: { es: 'Dos servidores MCP propios que permiten a agentes de IA leer y escribir en AppFlowy y SiYuan.', en: 'Two custom MCP servers that let AI agents read and write in AppFlowy and SiYuan.' },
    long: {
      es: 'Construí servidores Model Context Protocol para conectar agentes con mis notas: uno opera directamente sobre el almacén CRDT local de AppFlowy (pycrdt/Yjs) y otro envuelve la CLI de SiYuan. Incluye scripts que segmentan documentación extensa en páginas.',
      en: 'I built Model Context Protocol servers to connect agents to my notes: one works directly on AppFlowy\'s local CRDT store (pycrdt/Yjs) and the other wraps the SiYuan CLI. Includes scripts that split long documentation into pages.'
    },
    highlights: { es: ['Herramientas MCP expuestas a agentes', 'Edición segura de documentos CRDT'], en: ['MCP tools exposed to agents', 'Safe editing of CRDT documents'] }
  },
  {
    id: 'zk-subagents', cat: 'ia', year: '2026',
    stack: ['Claude Code', 'Subagentes', 'Java', 'ZK'],
    title: { es: 'Subagentes de Claude para Java/ZK', en: 'Claude subagents for Java/ZK' },
    desc: { es: 'Equipo de 4 subagentes especializados: backend, pruebas, revisión de código y UI en ZK.', en: 'A team of 4 specialized subagents: backend, tests, code review and ZK UI.' },
    long: {
      es: 'Configuré subagentes con instrucciones, herramientas y contexto acotados para acelerar el desarrollo en Java/ZK: uno para backend, otro para pruebas, uno revisor de código ZK y uno para interfaces.',
      en: 'I configured subagents with scoped instructions, tools and context to speed up Java/ZK development: one for backend, one for tests, a ZK code reviewer and one for UI.'
    },
    highlights: { es: ['Separación de responsabilidades entre agentes', 'Prompts y contexto diseñados por rol'], en: ['Separation of concerns across agents', 'Role-specific prompts and context'] }
  },
  {
    id: 'moodle-bot', cat: 'auto', year: '2026',
    stack: ['Python', 'Moodle API', 'Telegram Bot'],
    title: { es: 'Revisor universitario Moodle → Telegram', en: 'Moodle → Telegram study assistant' },
    desc: { es: 'Bot que revisa Moodle cada 10 minutos y avisa por Telegram de actividades, cambios y fechas límite.', en: 'Bot that checks Moodle every 10 minutes and alerts on Telegram about activities, changes and deadlines.' },
    long: {
      es: 'Consulta la API oficial de Moodle, detecta actividades nuevas, cambios de fecha y mensajes del docente, envía recordatorios a 72, 24 y 6 horas del cierre y un resumen diario. Las credenciales viven en el llavero de macOS y corre como tarea programada.',
      en: 'Queries the official Moodle API, detects new activities, due-date changes and teacher messages, sends reminders 72, 24 and 6 hours before deadlines and a daily digest. Credentials live in the macOS Keychain and it runs as a scheduled job.'
    },
    highlights: { es: ['Comandos del bot en Telegram', 'Secretos en el llavero, no en el código'], en: ['Telegram bot commands', 'Secrets in the Keychain, not in code'] }
  },
  {
    id: 'n8n-etl', cat: 'auto', year: '2025', private: true,
    stack: ['n8n', 'PostgreSQL', 'Docker'],
    flow: { es: ['Open-Meteo', 'Normalización', 'Control de calidad', 'PostgreSQL'], en: ['Open-Meteo', 'Normalize', 'QA check', 'PostgreSQL'] },
    title: { es: 'ETL de clima con n8n', en: 'Weather ETL with n8n' },
    desc: { es: 'Flujo n8n que extrae, valida y guarda datos del clima cada hora, con rama de errores.', en: 'n8n flow that extracts, validates and stores weather data hourly, with an error branch.' },
    long: {
      es: 'Prueba técnica: consume Open-Meteo, normaliza, pasa un punto de control de calidad y hace upsert en PostgreSQL. Se ejecuta cada hora, manualmente o por webhook, y expone un webhook GET con la última lectura. Todo dockerizado.',
      en: 'Technical test: consumes Open-Meteo, normalizes data, runs a QA checkpoint and upserts into PostgreSQL. Runs hourly, manually or by webhook, and exposes a GET webhook with the latest reading. Fully Dockerized.'
    },
    highlights: { es: ['Rama de errores y validación', 'Ejecución programada y por webhook'], en: ['Error branch and validation', 'Scheduled and webhook triggers'] }
  },
  {
    id: 'tickets', cat: 'auto', year: '2025', private: true,
    stack: ['Python', 'pandas', 'openpyxl', 'Tkinter'],
    title: { es: 'Conciliador de tiquetes de báscula', en: 'Weighbridge ticket reconciler' },
    desc: { es: 'Herramienta de escritorio que cruza tiquetes por proveedor y marca duplicados y diferencias.', en: 'Desktop tool that cross-matches tickets per supplier and flags duplicates and mismatches.' },
    long: {
      es: 'Arrastras los archivos y la app cruza el detalle de báscula contra las entradas por proveedor y tiquete, detecta filas duplicadas y genera un Excel con colores (OK, DUPLICADO, REVISAR).',
      en: 'Drop in the files and the app matches weighbridge detail against entries per supplier and ticket, detects duplicate rows and outputs a color-coded Excel (OK, DUPLICATE, REVIEW).'
    },
    highlights: { es: ['Arrastrar y soltar', 'Reporte Excel listo para revisar'], en: ['Drag and drop', 'Review-ready Excel report'] }
  },
  {
    id: 'palmgis', cat: 'desk', ribbon: 6, year: '2026', private: true,
    stack: ['Python', 'PyQt6', 'GeoPandas', 'Shapely'],
    title: { es: 'PalmGIS — cartografía de plantaciones', en: 'PalmGIS — plantation mapping' },
    desc: { es: 'App de escritorio que carga shapefiles sobre imagen satelital y audita líneas y palmas.', en: 'Desktop app that loads shapefiles over satellite imagery and audits rows and palms.' },
    long: {
      es: 'Ventana PyQt6 sin bordes con interfaz web "Liquid Glass" vía QWebEngine y puente JS↔Python. Módulos de sistemas de coordenadas, clustering, simbología, auditoría y exportación a Excel, con suite de pruebas en pytest.',
      en: 'Frameless PyQt6 window with a "Liquid Glass" web UI via QWebEngine and a JS↔Python bridge. Modules for CRS handling, clustering, symbology, auditing and Excel export, with a pytest suite.'
    },
    highlights: { es: ['Procesamiento geoespacial con GeoPandas/pyproj', 'Pruebas de rendimiento y formatos'], en: ['Geospatial processing with GeoPandas/pyproj', 'Performance and format tests'] }
  },
  {
    id: 'xau', cat: 'data', year: '2026',
    stack: ['Python', 'pandas', 'pytest'],
    title: { es: 'Banco de investigación cuantitativa XAUUSD', en: 'XAUUSD quant research bench' },
    desc: { es: 'Framework de backtesting honesto: walk-forward, costos reales y pruebas contra sesgo de anticipación.', en: 'Honest backtesting framework: walk-forward, real costs and tests against lookahead bias.' },
    long: {
      es: 'Herramienta de investigación (no ejecuta operaciones). Análisis walk-forward, modelado de spread y costos, dimensionamiento de riesgo, métricas y reportes. Descargador de datos reanudable y consciente de límites de tasa.',
      en: 'Research tool (places no trades). Walk-forward analysis, spread and cost modeling, risk sizing, metrics and reports. Resumable, rate-limit-aware data downloader.'
    },
    highlights: { es: ['10 pruebas que detectan lookahead bias', 'Importación de CSV de MT5'], en: ['10 tests that catch lookahead bias', 'MT5 CSV import'] }
  },
  {
    id: 'shipping', cat: 'full', year: '2025', private: true,
    stack: ['Spring Boot', 'React', 'TypeScript', 'Stripe'],
    title: { es: 'Plataforma de envíos multicarrier', en: 'Multicarrier shipping platform' },
    desc: { es: 'Contribución a un SaaS logístico B2B: comparación de tarifas, guías, recogidas y facturación.', en: 'Contributions to a B2B logistics SaaS: rate comparison, labels, pickups and billing.' },
    long: {
      es: 'Revisión de código backend, corrección de defectos y pruebas unitarias en una plataforma de envíos con integraciones de Stripe, Shopify y TikTok, WebAuthn y rate limiting. Flujos n8n por webhooks para seguimiento de estados y notificaciones.',
      en: 'Backend code review, bug fixing and unit tests on a shipping platform with Stripe, Shopify and TikTok integrations, WebAuthn and rate limiting. n8n webhook flows for status tracking and notifications.'
    },
    highlights: { es: ['Pruebas unitarias automatizadas', 'Notificaciones con n8n + webhooks'], en: ['Automated unit tests', 'Notifications with n8n + webhooks'] }
  },
  {
    id: 'zk-crud', cat: 'back', year: '2025',
    stack: ['Java', 'ZK', 'Maven', 'PostgreSQL'],
    repo: 'https://github.com/arrublas1208/Prueba-Tecnica-Juan-Jose-Arrublas---RIVER-SOFTWARE-TECHNOLOGIES',
    title: { es: 'Gestión de usuarios Java/ZK', en: 'Java/ZK user management' },
    desc: { es: 'Build Maven multimódulo: librería de autenticación independiente consumida por una app ZK MVC.', en: 'Multi-module Maven build: standalone auth library consumed by a ZK MVC app.' },
    long: {
      es: 'Librería de autenticación (BCrypt, repositorio JDBC, validaciones) consumida por una aplicación ZK MVC sobre Tomcat, con filtro de autenticación, sanitización contra XSS y PostgreSQL en Docker.',
      en: 'Auth library (BCrypt, JDBC repository, validation) consumed by a ZK MVC app on Tomcat, with an auth filter, XSS sanitization and PostgreSQL in Docker.'
    },
    highlights: { es: ['Seguridad: BCrypt y anti-XSS', 'Pruebas unitarias de la librería'], en: ['Security: BCrypt and anti-XSS', 'Library unit tests'] }
  },
  {
    id: 'cierres', cat: 'desk', year: '2025', private: true,
    stack: ['Python', 'PySide6', 'JSON'],
    title: { es: 'CierresMaker', en: 'CierresMaker' },
    desc: { es: 'Editor visual de configuraciones para reportes de cierre por día, semana, mes y año.', en: 'Visual config editor for daily, weekly, monthly and yearly closing reports.' },
    long: {
      es: 'Editor tipo grilla en PySide6 para construir y editar los JSON que definen los reportes de cierre: fórmulas, posiciones de celda y periodos.',
      en: 'PySide6 grid editor to build and edit the JSON files that define closing reports: formulas, cell positions and periods.'
    },
    highlights: { es: ['Reemplaza edición manual de JSON'], en: ['Replaces hand-editing JSON'] }
  },
  {
    id: 'timeproof', cat: 'back', year: '2025', private: true,
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Docker'],
    title: { es: 'BK_TimeProof (NestJS)', en: 'BK_TimeProof (NestJS)' },
    desc: { es: 'Backend TypeScript con NestJS, Prisma y despliegue en Render con Neon PostgreSQL.', en: 'TypeScript backend with NestJS, Prisma and Render deployment on Neon PostgreSQL.' },
    long: {
      es: 'Configuración para desarrollo y producción: cobertura de tests, CORS, health check, Dockerfile multi-stage y migraciones con Prisma.',
      en: 'Dev and prod setup: test coverage, CORS, health check, multi-stage Dockerfile and Prisma migrations.'
    },
    highlights: { es: ['Dockerfile multi-stage', 'Despliegue continuo en Render'], en: ['Multi-stage Dockerfile', 'Continuous deploy on Render'] }
  },
  {
    id: 'orvicorp', cat: 'full', ribbon: 8, video: true, year: '2026', private: true,
    stack: ['React 19', 'TypeScript', 'Tailwind', 'Motion'],
    title: { es: 'Orvicorp — sitio de estudio', en: 'Orvicorp — studio site' },
    desc: { es: 'Landing de mi estudio con video HLS de fondo, animaciones y un mockup animado del dashboard de Queukly.', en: 'Landing for my studio with HLS video background, animations and an animated Queukly dashboard mockup.' },
    long: {
      es: 'Sitio de marketing en React 19 + Vite con secciones de servicios y automatización, animaciones con Motion y video por streaming HLS.',
      en: 'Marketing site in React 19 + Vite with services and automation sections, Motion animations and HLS video streaming.'
    },
    highlights: { es: ['Video HLS con hls.js', 'Animaciones con Motion'], en: ['HLS video with hls.js', 'Motion animations'] }
  },
  {
    id: 'gestor-turnos', cat: 'desk', year: '2025',
    stack: ['Electron', 'JavaScript', 'Excel'],
    repo: 'https://github.com/arrublas1208/GESTOR-TURNOS',
    title: { es: 'Gestor de Turnos (Electron)', en: 'Shift Scheduler (Electron)' },
    desc: { es: 'App de escritorio para programación semanal de turnos con arrastrar y soltar.', en: 'Desktop app for weekly shift scheduling with drag and drop.' },
    long: {
      es: 'Gestiona empleados y turnos con reglas por cargo, bloqueo de novedades (descansos, vacaciones, incapacidad), exportación a Excel y respaldo en JSON. Empaquetada con instalador y versión portable.',
      en: 'Manages employees and shifts with role rules, time-off blocking (rest days, vacations, sick leave), Excel export and JSON backup. Packaged with installer and portable build.'
    },
    highlights: { es: ['Instalador y versión portable'], en: ['Installer and portable build'] }
  },
  {
    id: 'happyfeet', cat: 'back', year: '2025',
    stack: ['Java', 'MVC', 'MySQL', 'SOLID'],
    repo: 'https://github.com/arrublas1208/HAPPY-FEET',
    title: { es: 'HappyFeet Veterinaria', en: 'HappyFeet Veterinary' },
    desc: { es: 'Sistema Java MVC: pacientes, citas, inventario y facturación.', en: 'Java MVC system: patients, appointments, inventory and billing.' },
    long: {
      es: 'Módulos de pacientes, agenda con estados, consultas, inventario con alertas, proveedores, facturación con IVA y múltiples pagos, reportes y dashboard. Patrones Builder, Factory, Singleton, Observer y Repository.',
      en: 'Modules for patients, stateful scheduling, consultations, inventory with alerts, suppliers, VAT billing with multiple payments, reports and dashboard. Builder, Factory, Singleton, Observer and Repository patterns.'
    },
    highlights: { es: ['Patrones de diseño y SOLID'], en: ['Design patterns and SOLID'] }
  },
  {
    id: 'acme', cat: 'full', year: '2025',
    stack: ['JavaScript', 'Firebase'],
    repo: 'https://github.com/arrublas1208/Acme-Bank',
    title: { es: 'Acme Bank', en: 'Acme Bank' },
    desc: { es: 'Autogestión bancaria: autenticación, operaciones, estados de cuenta y certificados.', en: 'Self-service banking: auth, operations, statements and certificates.' },
    long: {
      es: 'Registro, recuperación de contraseña, depósitos, retiros, pagos de servicios, saldo, estados de cuenta y certificados digitales, con persistencia en Firebase.',
      en: 'Sign-up, password recovery, deposits, withdrawals, bill payments, balance, statements and digital certificates, persisted in Firebase.'
    },
    highlights: { es: ['Validaciones y diseño responsivo'], en: ['Validation and responsive design'] }
  },
  {
    id: 'sql', cat: 'data', year: '2025',
    stack: ['MySQL', 'SQL'],
    repo: 'https://github.com/arrublas1208/PROYECTO_SQL',
    title: { es: 'Proyecto SQL', en: 'SQL Project' },
    desc: { es: 'Esquemas, integridad referencial y consultas para reportes.', en: 'Schemas, referential integrity and reporting queries.' },
    long: { es: 'Definición de tablas, integridad referencial y consultas para reportes y análisis.', en: 'Table definitions, referential integrity and queries for reporting and analysis.' },
    highlights: { es: ['Modelado relacional'], en: ['Relational modeling'] }
  },
  {
    id: 'poblacion', cat: 'data', year: '2025',
    stack: ['Python', 'JSON'],
    repo: 'https://github.com/arrublas1208/Sistema-de-Gestion-de-Poblacion-PY',
    title: { es: 'Sistema de Gestión de Población', en: 'Population Management System' },
    desc: { es: 'Consola Python con reportes de población por país desde JSON.', en: 'Python console app with population reports per country from JSON.' },
    long: { es: 'Menú interactivo con reportes por rangos de años, crecimiento, totales y promedios. Sin dependencias externas.', en: 'Interactive menu with reports by year ranges, growth, totals and averages. No external dependencies.' },
    highlights: { es: ['Sin dependencias externas'], en: ['No external dependencies'] }
  },
  {
    id: 'bodas', cat: 'full', year: '2025',
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/arrublas1208/Planificador-de-Bodas',
    title: { es: 'Fotografía de Bodas', en: 'Wedding Photography' },
    desc: { es: 'Sitio con galería, paquetes y formulario de contacto.', en: 'Site with gallery, packages and contact form.' },
    long: { es: 'Sitio web de fotografía de bodas con galería interactiva, paquetes y contacto. Diseño minimalista y responsivo.', en: 'Wedding photography site with interactive gallery, packages and contact. Minimal, responsive design.' },
    highlights: { es: ['Diseño responsivo'], en: ['Responsive design'] }
  }
];
