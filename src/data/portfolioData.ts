export type AudienceMode = "split" | "clientes" | "tech";

export interface TechUsedItem {
  id: number;
  nombre: string;
}

export interface TechProject {
  id: number;
  linkRepo?: string;
  linkweb?: string;
  tituloProyecto: string;
  date: string;
  desc: string;
  colaborative?: boolean;
  en_proceso?: boolean;
  imagenProyecto: string;
  TechUsada: TechUsedItem[];
}

export interface TechStackItem {
  id: number;
  tecnologia: string;
  img: string;
  category: "Frontend" | "Estado & Datos" | "Backend & DB" | "Herramientas";
}

export type ServiceIconKey =
  | "monitor"
  | "smartphone"
  | "search"
  | "messageCircle"
  | "sparkles"
  | "settings";

export type ContactIconKey = "whatsapp" | "linkedin" | "tiktok" | "Instagram";

export interface BusinessProject {
  id: number;
  tech: string;
  href: string;
  data: string;
  img: string;
  date: string;
}

export function normalizePublicPath(rawPath: string): string {
  if (!rawPath) return "";
  if (rawPath.startsWith("http://") || rawPath.startsWith("https://")) {
    return rawPath;
  }
  return rawPath.startsWith("./") ? `/${rawPath.slice(2)}` : rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
}

export const proyectos: TechProject[] = [
  {
    id: 657,
    linkRepo: "https://github.com/lautaroDSwebdev/nocountry-equino-project",
    linkweb: "https://horsetrust.netlify.app/equino",
    tituloProyecto: "Horse Trust",
    date: "FEB - MAR 2026",
    desc: "Marketplace personalizado para venta de caballos apuntado a nichos como carreras, salto, doma, recreacional",
    colaborative: true,
    en_proceso: false,
    imagenProyecto: "/clinicaHackacode.png",
    TechUsada: [
      { id: 1, nombre: "Next js" },
      { id: 827, nombre: "React Form" },
      { id: 7, nombre: "Typescript" },
      { id: 8, nombre: "Tailwind" },
      { id: 9, nombre: "Spring Boot" },
      { id: 10, nombre: "PostgreSQL" },
      { id: 11, nombre: "MongoDB" },
    ],
  },
  {
    id: 100,
    linkRepo: "https://github.com/justin-A18/clinic-administrator",
    linkweb: "https://clinic-administrator.vercel.app/",
    tituloProyecto: "Clinica Hackacode",
    date: "EN - AB 2025",
    desc: "Administrador de citas y compra de medicamentos personalizada con enfoque al uso de doctores y pacientes",
    colaborative: true,
    en_proceso: false,
    imagenProyecto: "/clinicaHackacode.png",
    TechUsada: [
      { id: 1, nombre: "Next js" },
      { id: 87, nombre: "React Query" },
      { id: 857, nombre: "Axios" },
      { id: 837, nombre: "Shad Cn" },
      { id: 827, nombre: "React Form" },
      { id: 7, nombre: "Typescript" },
      { id: 8, nombre: "Tailwind" },
      { id: 9, nombre: "Golang" },
      { id: 10, nombre: "PostgreSQL" },
    ],
  },
  {
    id: 101,
    linkRepo: "https://github.com/lautaroDSwebdev/farmacia_replica",
    linkweb: "https://farmaciapractica.netlify.app/",
    desc: "Marketplace falso de farmacia ya existente, puedes seleccionar productos, verlos en carrito y eliminarlos, tambien loguearte desde google y cambiar de tono claro a oscuro",
    tituloProyecto: "Mas Farmacias replica",
    date: "OC - 2024 / EN 2025",
    colaborative: false,
    en_proceso: false,
    imagenProyecto: "/farmacia.webp",
    TechUsada: [
      { id: 1, nombre: "React js" },
      { id: 87, nombre: "Redux Toolkit" },
      { id: 7, nombre: "Typescript" },
      { id: 8, nombre: "Tailwind" },
    ],
  },
  {
    id: 1,
    linkRepo: "https://github.com/Otorb/edutech",
    linkweb: "https://edusync-ten.vercel.app/",
    date: "MAY - JUN 2024",
    tituloProyecto: "EduSync",
    desc: "Sistema personalizado para administrar con precision examenes, comunicacion, avisos, calificaciones y conducta de alumnos enfocada al uso de alumnos, padres, tutores y profesores",
    colaborative: true,
    en_proceso: false,
    imagenProyecto: "/EduSync-logo.webp",
    TechUsada: [
      { id: 1, nombre: "React js" },
      { id: 6, nombre: "Node Js" },
      { id: 7, nombre: "PostgreSQL" },
      { id: 8, nombre: "Figma" },
    ],
  },
  {
    id: 2,
    linkRepo:
      "https://github.com/lautaroDSwebdev/prueba-tecnica-buscadorPerfilGitHub",
    linkweb: "https://prueba-tecnica-lautaro.netlify.app/",
    tituloProyecto: "Buscador de cuenta Github",
    desc: "Prueba tecnica que busca cualquier cuenta de github existente con sus repositorios",
    date: "MAR - AB 2024",
    colaborative: false,
    en_proceso: false,
    imagenProyecto: "/vista-desktop-mobile-githubsearch.webp",
    TechUsada: [
      { id: 1, nombre: "React js" },
      { id: 3, nombre: "Api Github" },
    ],
  },
  {
    id: 3,
    linkRepo: "https://github.com/lautaroDSwebdev/search-country",
    linkweb: "https://search-country-web.netlify.app/#/All",
    desc: "Primer proyecto de practica donde se buscan paises de todo el mundo de manera totalmente dinamica",
    date: "FEB - MAR 2024",
    tituloProyecto: "Buscador de Paises",
    colaborative: false,
    en_proceso: false,
    imagenProyecto: "/SearchCountry.webp",
    TechUsada: [
      { id: 1, nombre: "React js" },
      { id: 4, nombre: "Tailwind" },
    ],
  },
  {
    id: 4,
    linkRepo: "https://github.com/lautaroDSwebdev/My-Page",
    tituloProyecto: "Mi Portfolio",
    colaborative: false,
    desc: "Mi portfolio personal",
    date: "FEB - 2024 / HOY 2026",
    imagenProyecto: "/portfolio2025.webp",
    TechUsada: [
      { id: 1, nombre: "React js" },
      { id: 2, nombre: "Tailwind" },
      { id: 4, nombre: "Figma" },
    ],
  },
  {
    id: 5,
    linkRepo: "https://github.com/lautaroDSwebdev/proyecto-turismo-espacial",
    linkweb: "https://turismo-espacial-practica-front.netlify.app/",
    desc: "Proyecto donde se lleva al usuario a una navegacion espacial por la luna, algunos planetas y con informacion de pilotos y naves espaciales que viajaron al espacio",
    date: "NOV 2023 / EN 2024",
    tituloProyecto: "Space Turism",
    colaborative: false,
    en_proceso: false,
    imagenProyecto: "/space.webp",
    TechUsada: [
      { id: 1, nombre: "HTML" },
      { id: 2, nombre: "CSS" },
      { id: 3, nombre: "JavaScript" },
    ],
  },
];

export const dataApp = {
  es: {
    botonIdioma: "English",
    header: {
      saludo: "Hola!",
      nombre: "Soy",
      profesion: "Desarrollador Web",
    },
    InfoSocialMedia: {
      urlGithub: "https://github.com/lautaroDSwebdev",
      urlInstagram: "https://www.instagram.com/disawebs",
      nombregit: "github",
      urlLinkedin: "https://www.linkedin.com/in/lautaro-di-salvo-bb2308285/",
      nombreLinkedin: "linkedin",
      urlWhatsupp: "https://api.whatsapp.com/send?phone=5492494379804",
      nombreWahstapp: "whatsapp",
      urlmail: "mailto:lautarodisalvo5@gmail.com",
      emailRaw: "lautarodisalvo5@gmail.com",
      nombreMail: "mail",
      urlCV2027: "/CV-Web-Developer-Lautaro-Di-Salvo.pdf",
      nombreDriveCV: "mail",
    },
    mail: "Mail",
    facebook: "Facebook",
    whatsapp: "Whatsapp",
    sobreMi: {
      titulo: "Sobre Mí",
      tecnologias: "Tecnologias",
      proveniencia: "Soy de Argentina",
      aprendoYmejoro: "",
      experiencia: "+3 Años de experiencia como Desarrollador Front-End",
      sobremi1: "",
      porqueSigo:
        `Queriendo encontrar un rumbo en mi vida luego de abordar algunas carreras,
         opté por la programacion y elegí orientarme por el desarrollo web en el año 2022. 
        Actualmente soy un estudioso y apasionado desarrollador fullstack que le encanta colaborar 
        con otros desarrolladores u orientar a nuevos en este frustrante y opinionado camino,
         es muy reconfortante recibir feedback tanto de mi agilidad tecnica como de mi persona,
          es por eso que sigo mejorando y ayudando a mas gente con mucho cariño.`,
      selfie: "/mi-selfie2025.png",
    },
    sectionProjects: "Proyectos",
    contacto: {
      Contacto: "Contacto",
      nombreYapellido: "Tu nombre y apellido",
      agradecimiento: "Gracias por llegar hasta aquí",
      razonContacto: "Cuentame en que te puedo ayudar o colaborar",
      enviar: "Enviar",
      placeholdertextarea: "Comentario que desees agregar",
    },
  },
};

export const ArrayTech: TechStackItem[] = [
  { id: 4355354, tecnologia: "Html", img: "/html.svg", category: "Frontend" },
  { id: 435565645354, tecnologia: "Css", img: "/css.svg", category: "Frontend" },
  { id: 43545354, tecnologia: "Sass", img: "/sass.svg", category: "Frontend" },
  { id: 4545565645354, tecnologia: "Tailwind", img: "/tailwind.svg", category: "Frontend" },
  { id: 4355656453555644, tecnologia: "JavaScript", img: "/js.svg", category: "Frontend" },
  { id: 76876867, tecnologia: "TypeScript", img: "/iconoTS.svg", category: "Frontend" },
  { id: 43556564345354, tecnologia: "React Js", img: "/react.svg", category: "Frontend" },
  { id: 8765465, tecnologia: "Next Js", img: "/icono-next.svg", category: "Frontend" },
  { id: 6555565, tecnologia: "Astro Js", img: "/Astro.svg", category: "Frontend" },
  { id: 43653453453504, tecnologia: "ReduxToolkit", img: "/iconoRedux.svg", category: "Estado & Datos" },
  { id: 34576656453504, tecnologia: "ReactQuery", img: "/iconoReactQ.svg", category: "Estado & Datos" },
  { id: 35665765, tecnologia: "Java", img: "/Java.svg", category: "Backend & DB" },
  { id: 9856757, tecnologia: "Spring Boot", img: "/springboot.svg", category: "Backend & DB" },
  { id: 343435565645354, tecnologia: "Git", img: "/git.svg", category: "Herramientas" },
  { id: 4355656345354, tecnologia: "Figma", img: "/figma.svg", category: "Herramientas" },
  { id: 845345656453504, tecnologia: "Firebase", img: "/iconoFirebase.svg", category: "Backend & DB" },
  { id: 845345656453504, tecnologia: "MySQL", img: "/", category: "Backend & DB" },
  { id: 845345656453504, tecnologia: "Postman", img: "/", category: "Backend & DB" },
];

export const ecosystemBadgesFromProjects: string[] = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "React Query",
  "Redux Toolkit",
  "React Hook Form",
  "Shadcn/UI",
  "Axios",
  "Spring Boot",
  "Golang",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "GitHub API",
];

export const siteData = {
  brand: {
    name: "Lautaro Di Salvo",
    shortName: "DISAWebs",
    role: "Desarrollador Web Freelance",
  },
  navigation: [
    { label: "Inicio", href: "inicio" },
    { label: "Servicios", href: "servicios" },
    { label: "Portfolio", href: "portfolio" },
    { label: "Sobre mí", href: "sobre-mi" },
    { label: "Contacto", href: "contacto" },
  ],
  hero: {
    eyebrow: "+2 años creando soluciones web",
    title:
      "Una web profesional para que tu negocio tenga una mejor presencia online.",
    description:
      "Desarrollo páginas modernas, claras y adaptadas a cada negocio. El objetivo es que tus clientes encuentren tu información, entiendan lo que ofrecés y puedan contactarte fácilmente.",
    primaryCta: {
      label: "Hablemos por WhatsApp",
      href: "https://wa.me/5492494379804?text=Hola%20Lautaro,%20quiero%20consultarte%20por%20una%20p%C3%A1gina%20web.",
      icon: "whatsapp",
      external: true,
    },
    secondaryCta: {
      label: "Ver proyectos",
      href: "#portfolio",
      icon: "arrowDown",
      external: false,
    },
    badge: "Disponible para nuevos proyectos",
  },
  stats: [
    { value: "+2", label: "años de experiencia" },
    { value: "100%", label: "proyectos personalizados" },
    { value: "24/7", label: "tu negocio online" },
  ],
  services: {
    sectionLabel: "Lo que puedo hacer por tu negocio",
    title: "Una web pensada para generar confianza",
    description:
      "No se trata solamente de tener una página. Se trata de mostrar tu negocio de una forma profesional y facilitar el contacto con tus clientes.",
    items: [
      {
        icon: "monitor" as ServiceIconKey,
        title: "Páginas profesionales",
        description:
          "Sitios modernos y personalizados para presentar tu negocio, servicios, productos o marca personal.",
      },
      {
        icon: "smartphone" as ServiceIconKey,
        title: "Experiencia en cualquier dispositivo",
        description:
          "Tu página se adapta correctamente a celulares, tablets y computadoras para que tus clientes puedan navegar cómodamente.",
      },
      {
        icon: "search" as ServiceIconKey,
        title: "Presencia en internet",
        description:
          "Estructuro el contenido para que tu negocio comunique mejor quién sos, qué ofrecés y cómo pueden encontrarte.",
      },
      {
        icon: "messageCircle" as ServiceIconKey,
        title: "Contacto directo",
        description:
          "Integro accesos rápidos a WhatsApp y redes sociales para que una persona interesada pueda comunicarse sin vueltas.",
      },
      {
        icon: "sparkles" as ServiceIconKey,
        title: "Tecnología con criterio",
        description:
          "Utilizo herramientas de inteligencia artificial como apoyo para investigar, generar ideas, revisar y acelerar tareas, manteniendo el criterio y control humano en cada proyecto.",
      },
      {
        icon: "settings" as ServiceIconKey,
        title: "Acompañamiento",
        description:
          "Puedo ayudarte con ajustes, actualizaciones y mejoras para que tu página siga acompañando el crecimiento de tu negocio.",
      },
    ],
  },
  portfolio: {
    sectionLabel: "Trabajos seleccionados",
    title: "Algunos proyectos que desarrollé",
    description:
      "Una selección de sitios y experiencias web creadas para distintos objetivos. Entrá a cada proyecto para conocerlo.",
    projects: [
      {
        id: 4531,
        tech: "Next JS",
        href: "https://hotel-turista.netlify.app/",
        data: "Hotel Turista Tandil",
        img: "/hotel-turista.png",
        date: "ago - 2026",
      },
      {
        id: 3,
        tech: "Astro JS",
        href: "https://caprichoso.netlify.app/home/",
        data: "Caprichoso Web",
        img: "/imagen-caprichoso.png",
        date: "dic - 2024",
      },
      {
        id: 6,
        tech: "Wix",
        href: "https://lautarodisalvosmco.wixsite.com/prueba1smc",
        data: "Pagina Pizzeria",
        img: "/crocante.png",
        date: "2024",
      },
      {
        id: 2,
        tech: "React JS",
        href: "https://webdisalvo.netlify.app/",
        data: "Mi portfolio personal",
        img: "/imagen-portfolio.png",
        date: "2024 - now",
      },
      {
        id: 7,
        tech: "HTML",
        href: "https://sunnyside-practica.netlify.app/",
        data: "Sunnyside",
        img: "/sunnyside.png",
        date: "feb - 2023",
      },
      {
        id: 4,
        tech: "Next JS",
        href: "https://plazahotel.netlify.app/hotel",
        data: "Hotel Plaza",
        img: "/imagen-hotel-plaza.png",
        date: "mayo - 2025",
      },
    ] satisfies BusinessProject[],
  },
  about: {
    sectionLabel: "Sobre mí",
    title: "Detrás de cada proyecto hay una persona que se involucra.",
    paragraphs: [
      "Soy Lautaro Di Salvo, desarrollador web freelance con más de 2 años de experiencia creando proyectos para distintos objetivos y tipos de negocio.",
      "Me interesa entender primero qué necesita el cliente y, a partir de eso, construir una solución clara, moderna y fácil de usar.",
      "Trabajo de forma cercana durante el proceso para que el resultado final no sea solamente una página bonita, sino una herramienta útil para tu negocio.",
    ],
    photo: {
      src: "/my-photo.png",
      alt: "Foto de Lautaro Di Salvo",
    },
    cv: {
      label: "Ver mi CV",
      href: "/LautaroDiSalvoCVFullstackDev.pdf",
      icon: "fileText",
    },
    highlights: [
      "Más de 2 años desarrollando proyectos web",
      "Experiencia trabajando de forma individual y en equipo",
      "Enfoque en soluciones claras para clientes y negocios",
      "Comunicación directa durante el proyecto",
    ],
  },
  contact: {
    sectionLabel: "¿Tenés un proyecto en mente?",
    title: "Hablemos de tu próxima página web.",
    description:
      "Contame qué necesitás, qué tipo de negocio tenés o qué querés mejorar. Podemos conversar sin compromiso y definir el mejor camino para tu proyecto.",
    cards: [
      {
        icon: "whatsapp" as ContactIconKey,
        label: "WhatsApp",
        value: "Escribime directamente",
        href: "https://wa.me/5492494379804?text=Hola%20Lautaro,%20quiero%20consultarte%20por%20una%20p%C3%A1gina%20web.",
        external: true,
      },
      {
        icon: "linkedin" as ContactIconKey,
        label: "LinkedIn",
        value: "Conocé mi perfil profesional",
        href: "https://www.linkedin.com/in/lautaro-di-salvo-bb2308285/",
        external: true,
      },
      {
        icon: "tiktok" as ContactIconKey,
        label: "TikTok",
        value: "Mirá mi contenido",
        href: "https://www.tiktok.com/@lautadev_98",
        external: true,
      },
      {
        icon: "Instagram" as ContactIconKey,
        label: "Instagram",
        value: "Mirá mi contenido",
        href: "https://www.instagram.com/disawebs/",
        external: true,
      },
    ],
  },
  footer: {
    text: "Desarrollador Web Freelance",
    copyright: "© 2026 Lautaro Di Salvo. Todos los derechos reservados.",
  },
};

export function getAllProjectTechnologies(): string[] {
  const seen = new Set<string>();
  for (const project of proyectos) {
    for (const tech of project.TechUsada) {
      seen.add(tech.nombre);
    }
  }
  return Array.from(seen);
}
