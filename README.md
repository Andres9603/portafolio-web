# ANDRÉS — Portafolio Web (`3D & DEV`)

[![Astro 7](https://img.shields.io/badge/Astro-7.4-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![React 19](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Deploy to GitHub Pages](https://github.com/Andres9603/portafolio-web/actions/workflows/deploy.yml/badge.svg)](https://github.com/Andres9603/portafolio-web/actions/workflows/deploy.yml)

**Demo en vivo:** [https://andres9603.github.io/portafolio-web/](https://andres9603.github.io/portafolio-web/)

Portafolio personal construido con una dirección de arte de **ruina biomecánica** (acero envejecido, pátina de óxido, vegetación y bioluminiscencia controlada en jade, ámbar y liquen) que reúne dos disciplinas en un mismo lugar: **visualización arquitectónica 3D / VR** y **desarrollo de software de bajo nivel y web interactiva**.

---

## Características principales

- **Hero con núcleo interactivo (`CyberCoreHero`)**: pieza biomecánica flotante con iluminación dual, parallax reactivo al puntero y pulso expansivo al hacer clic. Diseñada como contenedor desacoplado para montar posteriormente un `<canvas>` de Rust (`wgpu` + WASM).
- **Vitrina dual `PROYECTOS / PORTAFOLIO`**:
  - **`[ PROG / BAJO NIVEL ]`**: mini-IDE interactivo con explorador de archivos, resaltado de sintaxis y pestañas de *Diagnóstico*, *Performance* y *Arquitectura*.
  - **`[ VISUALIZACIÓN 3D / VR ]`**: comparador deslizable en tiempo real entre **malla Wireframe** y **render final PBR**, con ficha de especificaciones (`SPECS`) y contexto (`META`).
- **Atmósfera dinámica y ligera**: fondo pintado en capas, campo de esporas y hojas cayendo en `<canvas>` (`SporeField`) y marco de lianas/cables con parallax de scroll (`FoliageLayer`).
- **Sistema de diseño modular**: placas metálicas biseladas con remaches, tipografía industrial (`Orbitron`, `Chakra Petch` y `JetBrains Mono`) y activos WebP optimizados con canal alfa limpio.
- **Accesible y responsivo**: navegación móvil desplegable, resaltado activo por sección al hacer scroll (`IntersectionObserver`) y soporte para `prefers-reduced-motion`.

---

## Stack tecnológico

| Tecnología | Versión (`package.json`) | Rol en el proyecto |
| :--- | :--- | :--- |
| [Astro](https://astro.build) | `^7.4.13` | Framework estático, enrutado y arquitectura de islas |
| [React](https://react.dev) | `^19.3.1` | Componentes interactivos (`CyberCoreHero`, `PortfolioSplit`, capas dinámicas) |
| [Tailwind CSS](https://tailwindcss.com) | `^4.3.5` | Sistema de utilidades y tokens `@theme` vía `@tailwindcss/vite` |
| [TypeScript](https://www.typescriptlang.org) | Strict (`astro/tsconfigs/strict`) | Tipado de proyectos, componentes y utilidades |
| GitHub Actions + Pages | `deploy-pages@v4` | Compilación y despliegue automático desde `main` |

---

## Estructura del proyecto

```text
/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Pipeline CI/CD a GitHub Pages
├── public/
│   ├── favicon.svg
│   └── img/                    # Activos WebP optimizados (núcleo, fondo, follaje y renders 3D)
├── src/
│   ├── components/
│   │   ├── CyberCoreHero.tsx   # Pieza central interactiva del Hero
│   │   ├── FoliageLayer.tsx    # Marco de cables y lianas con parallax
│   │   ├── Navbar.astro        # Navegación superior fija y menú móvil
│   │   ├── PortfolioSplit.tsx  # Vitrina dual (mini-IDE + comparador Render/Wireframe)
│   │   ├── SectionHeading.astro# Cabecera reutilizable de secciones
│   │   └── SporeField.tsx      # Partículas bioluminiscentes y hojas en Canvas
│   ├── data/
│   │   └── projects.ts         # Catálogo tipado de proyectos de código y 3D
│   ├── layouts/
│   │   └── Layout.astro        # Documento base, fuentes y variables CSS con base URL
│   ├── lib/
│   │   └── asset.ts            # Helper para prefijar rutas con import.meta.env.BASE_URL
│   ├── pages/
│   │   └── index.astro         # Página principal (Hero, Proyectos, Sobre mí, Servicios, Contacto)
│   └── styles/
│       └── global.css          # Tokens de color, placas biseladas, animaciones y syntax theme
├── astro.config.mjs            # Configuración de Astro (site, base, React y Tailwind)
├── package.json
└── tsconfig.json
```

---

## Desarrollo local

**Requisito:** Node.js `>=22.23.4` (recomendado Node.js `24`).

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Compilar para producción en ./dist/
npm run build

# 4. Previsualizar la compilación de producción
npm run preview
```

Al ejecutar `npm run dev`, el sitio estará disponible localmente en:

```text
http://localhost:4321/portafolio-web/
```

---

## Personalización rápida

- **Proyectos y textos técnicos:** edita `DEV_PROJECTS` y `VISUAL_PROJECTS` en [`src/data/projects.ts`](src/data/projects.ts).
- **Imágenes y renders:** coloca tus archivos WebP en [`public/img/`](public/img/) y referéncialos mediante el helper `asset("img/archivo.webp")` de [`src/lib/asset.ts`](src/lib/asset.ts) para mantener compatibilidad con la subruta de GitHub Pages.
- **Datos de contacto:** actualiza el enlace `mailto:` de la sección `#contacto` en [`src/pages/index.astro`](src/pages/index.astro).
- **Dominio personalizado:** si publicas el sitio en la raíz de un dominio propio (sin `/portafolio-web`), actualiza `site` y elimina o ajusta `base` en [`astro.config.mjs`](astro.config.mjs).

---

## Despliegue en GitHub Pages

El despliegue está automatizado mediante [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Cada `push` a la rama `main` (o una ejecución manual con `workflow_dispatch`) compila la aplicación con `npm run build` y publica `./dist` en GitHub Pages.

Para habilitarlo por primera vez en el repositorio:

1. Ve a **Settings → Pages** en GitHub.
2. En **Build and deployment → Source**, selecciona **GitHub Actions**.
3. Ejecuta el workflow o realiza un `push` a `main` y verifica el estado en la pestaña **Actions**.

---

## Licencia

Proyecto personal de **Andrés** (Medellín, Colombia). Todos los derechos reservados sobre el contenido y el material visual del portafolio salvo indicación contraria.
