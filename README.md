# Gustavo Barillas — Portafolio Web

Portafolio web interactivo y bilingüe (**ES / EN**) construido con **React 18 + Vite 6 + Tailwind CSS 3**, con tres temas visuales en vivo (**Híbrido** Navy/Ruby + HUD técnico, **Pro** corporativo claro y **NERV** retro-futurista inspirado en Evangelion/MAGI).

## Qué incluye

- **Arquitectura por pestañas (6 vistas dedicadas):** `Inicio`, `Proyectos`, `Recorrido`, `Stack`, `Certificaciones` y `Contacto`, con URL sincronizada (`?tab=...`), soporte Atrás/Adelante del navegador y navegación accesible con teclado (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **Transición Canvas 2D (`MillenniumChaosTransition`):** fusión del portal con puertas dobles y anillos discontinuos de *Galería Chaos* con geometría dorada original (pirámide invertida, emblema ocular luminoso y aro de glifos) inspirada en los *Artículos del Milenio*, adaptable a los 3 temas y optimizada en móvil y `prefers-reduced-motion`.
- **5 casos de estudio con capturas reales y carrusel modal:**
  1. **Inventario RRHH — Congreso de la República (300 h):** Java 21, JavaFX 21, MySQL 8.4 LTS, HikariCP, BCrypt, TLS `VERIFY_CA`, Apache POI, WiX MSI (`83` pruebas unitarias + `3` de integración). Edición pública sanitizada.
  2. **Solenne.gt (Cliente real · En línea):** HTML/CSS/JS, Vite 8, Cloudflare Pages / Worker + D1, Supabase Auth/PostgreSQL/RLS/Storage, OTP SMTP, mascota animada Lumi.
  3. **Galería Chaos (En desarrollo · En línea):** React 18, Vite 6, Tailwind CSS 3, React Router 7, Python FastAPI, SQLAlchemy, Alembic, JWT, Supabase PostgreSQL/Storage, Render Free, Cloudflare Workers (`61` pruebas en `pytest`).
  4. **Cine Kinal (v1.1.3):** Java 21, JavaFX 21, MySQL 8.0/8.4, JDBC, ZXing QR (`73` pruebas unitarias + `14` checks SQL).
  5. **CV Web Interactivo (Arquitectura Dual ES/EN):** `8` PDFs ATS de 1 página Carta y `12` certificaciones verificables.
- **Evolución en GitHub:** acceso a los repositorios públicos iniciales de JavaFX para mostrar progreso real.
- **12 certificaciones documentadas (2022–2026):** Bloque A (Núcleo Técnico: 6) y Bloque B (Formación Complementaria: 6), con filtros y acceso directo a los diplomas PDF locales o URLs de verificación oficial.
- **Transparencia de stack, inglés e IA:** separación clara entre tecnologías probadas, en construcción/formación y soporte TI (4 años); nivel honesto de inglés (`A2 general / B1 lectura técnica`).
- **Asistente Bakugan Drago:** accesos rápidos para saltar a proyectos, probar el modo NERV, abrir el CV o contactar por WhatsApp.

## Desarrollo local

```bash
npm install
npm run dev      # Servidor de desarrollo
npm run lint     # ESLint (--max-warnings 0)
npm test         # Pruebas de integridad de datos y recursos
npm run build    # Genera dist/ (base './', listo para GitHub Pages o Cloudflare)
npm run preview  # Vista previa local en 127.0.0.1:4178
```

## Despliegue

El build usa `base: './'` en `vite.config.js`, por lo que `dist/` funciona sin cambios tanto en una subruta (**GitHub Pages**) como en dominio raíz (**Cloudflare Workers / Pages**). Incluye `_headers`, `robots.txt` y `llms.txt` en `public/`.

Para incluir la URL canónica, `og:url` y las imágenes de vista previa de Open Graph y Twitter, define `VITE_SITE_URL` en `.env.production` o en el entorno de compilación con la URL pública completa, incluida la subruta si existe. Todas las pestañas comparten la URL canónica raíz del portafolio. Sin la variable se omiten esas etiquetas.
