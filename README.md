# Lautaro Di Salvo — DISAWebs (Enfoque Dividido en Next.js)

Aplicación web construida con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS** diseñada con un **enfoque dividido** para atender a dos audiencias distintas desde un mismo sitio:

1. **Enfoque para Clientes y Negocios (`/?modo=clientes`)**: pensado para personas sin conocimientos técnicos que quieren contratar una página web profesional, clara y con contacto directo por WhatsApp.
2. **Enfoque Técnico (`/?modo=tech`)**: pensado para reclutadores, tech leads y equipos que buscan un desarrollador por puesto, proyecto o tecnología, con filtros interactivos por stack, enlaces a repositorios en GitHub, demos en vivo y CV en PDF.

## Cómo ejecutar el proyecto

```bash
cd E:\paginaFreelanceEmpresas
npm install
npm run dev
```

Luego abrí `http://localhost:3000` en tu navegador.

### Enlaces directos compartibles

- Selector dividido inicial: `http://localhost:3000`
- Vista directa para negocios/clientes: `http://localhost:3000/?modo=clientes`
- Vista directa para perfil técnico/RRHH: `http://localhost:3000/?modo=tech`

## Assets en la carpeta `public/`

Los componentes usan un componente `SafeImage` con respaldo visual automático para que el sitio funcione incluso antes de copiar tus imágenes. Para mostrar tus imágenes y CVs reales, creá la carpeta `E:\paginaFreelanceEmpresas\public\` y copiá allí:

- **Fotos personales y CVs**:
  - `my-photo.png`
  - `mi-selfie2025.png`
  - `LautaroDiSalvoCVFullstackDev.pdf`
  - `curriculum-fullstack-2026-Lautaro-Di-Salvo.pdf`
- **Capturas de proyectos (Vista Negocios)**:
  - `hotel-turista.png`
  - `imagen-caprichoso.png`
  - `crocante.png`
  - `imagen-portfolio.png`
  - `sunnyside.png`
  - `imagen-hotel-plaza.png`
- **Capturas de proyectos (Vista Técnica)**:
  - `clinicaHackacode.png`
  - `farmacia.webp`
  - `EduSync-logo.webp`
  - `vista-desktop-mobile-githubsearch.webp`
  - `SearchCountry.webp`
  - `portfolio2025.webp`
  - `space.webp`
- **Íconos SVG de tecnologías (`ArrayTech`)**:
  - `html.svg`, `css.svg`, `sass.svg`, `tailwind.svg`, `js.svg`, `iconoTS.svg`, `react.svg`, `icono-next.svg`, `Astro.svg`, `iconoRedux.svg`, `iconoReactQ.svg`, `Java.svg`, `springboot.svg`, `git.svg`, `figma.svg`, `wix.svg`, `iconoFirebase.svg`
