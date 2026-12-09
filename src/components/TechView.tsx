"use client";

import React, { useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Filter,
  Mail,
  MapPin,
  Search,
  Send,
  Users,
  User,
} from "lucide-react";
import {
  ArrayTech,
  dataApp,
  ecosystemBadgesFromProjects,
  getAllProjectTechnologies,
  proyectos,
  TechStackItem,
} from "@/data/portfolioData";
import { SafeImage } from "./SafeImage";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./SocialIcons";

interface TechViewProps {
  onSwitchToClient: () => void;
}

type TechCategoryFilter = "Todas" | TechStackItem["category"];
type CollabFilter = "todos" | "colaborativo" | "individual";

const STACK_CATEGORIES: TechCategoryFilter[] = [
  "Todas",
  "Frontend",
  "Estado & Datos",
  "Backend & DB",
  "Herramientas",
];

/* Paleta: base en tinta #1B2A5C (fondo #0C1228, panel #131E44, hundido #0F1836, línea #2A3B78),
   esmeralda #059669 para rellenos y #34D399 para texto sobre oscuro, texto #E4E9F5, apagado #A3AED0 */
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]";

const BTN_AMBER = `inline-flex items-center gap-2 bg-[#059669] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#047857] ${FOCUS}`;

const BTN_LINE = `inline-flex items-center gap-2 border border-[#3A4D8F] px-5 py-3 text-sm font-semibold text-[#E4E9F5] transition-colors hover:border-[#059669] hover:text-white ${FOCUS}`;

const INPUT =
  "w-full border border-[#2A3B78] bg-[#0F1836] px-4 py-3 text-sm text-white placeholder:text-[#7F8BB8] focus:border-[#34D399] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#34D399]";

const H2 =
  "font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl";

function CodeLine({
  n,
  indent = false,
  children,
}: {
  n: number;
  indent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span aria-hidden className="w-4 shrink-0 select-none text-right text-[#7F8BB8]">
        {n}
      </span>
      <span className={`min-w-0 break-words ${indent ? "pl-4" : ""}`}>{children}</span>
    </li>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <span className="text-[#8FA6EB]">{children}</span>;
}

function Str({ children }: { children: React.ReactNode }) {
  return <span className="text-[#34D399]">&quot;{children}&quot;</span>;
}

export function TechView({ onSwitchToClient }: TechViewProps) {
  const [selectedStackCategory, setSelectedStackCategory] =
    useState<TechCategoryFilter>("Todas");
  const [selectedProjectTech, setSelectedProjectTech] =
    useState<string>("Todas");
  const [collabFilter, setCollabFilter] = useState<CollabFilter>("todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Form state for technical / recruiter contact
  const [contactName, setContactName] = useState("");
  const [contactReason, setContactReason] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const { header, InfoSocialMedia, sobreMi, contacto } = dataApp.es;

  const projectTechnologies = useMemo(
    () => ["Todas", ...getAllProjectTechnologies()],
    [],
  );

  const filteredStack = useMemo(() => {
    if (selectedStackCategory === "Todas") return ArrayTech;
    return ArrayTech.filter((item) => item.category === selectedStackCategory);
  }, [selectedStackCategory]);

  const filteredProjects = useMemo(() => {
    return proyectos.filter((project) => {
      if (
        selectedProjectTech !== "Todas" &&
        !project.TechUsada.some((t) => t.nombre === selectedProjectTech)
      ) {
        return false;
      }

      if (collabFilter === "colaborativo" && !project.colaborative) {
        return false;
      }
      if (collabFilter === "individual" && project.colaborative) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const matchesTitle = project.tituloProyecto.toLowerCase().includes(q);
        const matchesDesc = project.desc.toLowerCase().includes(q);
        const matchesTech = project.TechUsada.some((t) =>
          t.nombre.toLowerCase().includes(q),
        );
        if (!matchesTitle && !matchesDesc && !matchesTech) {
          return false;
        }
      }

      return true;
    });
  }, [selectedProjectTech, collabFilter, searchQuery]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(InfoSocialMedia.emailRaw);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable
      window.location.href = InfoSocialMedia.urlmail;
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Contacto técnico${contactReason ? `: ${contactReason}` : ""}${
        contactName ? ` - ${contactName}` : ""
      }`,
    );
    const body = encodeURIComponent(
      `Hola Lautaro,\n\nNombre: ${contactName || "-"}\nMotivo / Puesto / Proyecto: ${
        contactReason || "-"
      }\n\nMensaje:\n${contactMessage || "-"}\n`,
    );
    return `mailto:${InfoSocialMedia.emailRaw}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hola Lautaro, te escribo desde tu perfil técnico.\nNombre: ${
        contactName || "-"
      }\nMotivo: ${contactReason || "-"}\n${contactMessage || ""}`,
    );
    return `https://wa.me/5492494379804?text=${text}`;
  };

  const handleSubmitMail = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailtoHref();
  };

  return (
    <div className="bg-[#0C1228] text-[#E4E9F5]">
      {/* HERO */}
      <section
        id="tech-inicio"
        className="border-b border-[#2A3B78] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* <p className="font-code text-sm text-[#8FA6EB]">
              {header.saludo} {header.nombre} Lautaro Di Salvo, {header.profesion}
            </p> */}

            <h1 className="font-display mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Desarrollador Front-End &amp; Backend
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E4E9F5]/85 sm:text-lg">
              {sobreMi.experiencia}. Desarrollo aplicaciones web modernas con{" "}
              <span className="font-semibold text-white">
                Next.js, TypeScript, React y Tailwind CSS
              </span>
              , integrando backends en{" "}
              <span className="font-semibold text-white">
                Spring Boot, Docker y Postman
              </span>{" "}
              con bases de datos MySQL y PostgreSQL.
            </p>

            {/* Primary technical CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={InfoSocialMedia.urlCV2027}
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_AMBER}
              >
                <FileText className="h-4 w-4" />
                <span>Descargar CV 2027</span>
              </a>

              <a
                href={InfoSocialMedia.urlGithub}
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_LINE}
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={InfoSocialMedia.urlLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_LINE}
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right engineering snapshot: archivo en el editor */}
          <div className="lg:col-span-5">
            <div className="border border-[#2A3B78] bg-[#131E44]">
              <div className="font-code flex items-end justify-between border-b border-[#2A3B78] bg-[#0F1836] text-xs">
                <span className="border-t-2 border-t-[#059669] bg-[#131E44] px-4 py-2 text-[#E4E9F5]">
                  developer-profile.ts
                </span>
                <span className="px-4 py-2 text-[#34D399]">active</span>
              </div>

              <ol className="font-code space-y-1.5 p-5 text-xs leading-relaxed sm:text-sm">
                <CodeLine n={1}>
                  <span className="text-[#8FA6EB]">const</span> perfil = {"{"}
                </CodeLine>
                <CodeLine n={2} indent>
                  <Key>ubicacion</Key>: <Str>Argentina</Str>,
                </CodeLine>
                <CodeLine n={3} indent>
                  <Key>foco_principal</Key>: <Str>Next.js · React - JS · TS</Str>,
                </CodeLine>
                <CodeLine n={4} indent>
                  <Key>experiencia</Key>: <Str>+3 años (desde 2022)</Str>,
                </CodeLine>
                <CodeLine n={5} indent>
                  <Key>equipos_backend</Key>: <Str>Java - Spring Boot · MySQL · Docker</Str>,
                </CodeLine>
                <CodeLine n={6} indent>
                  <Key>proyectos_listados</Key>:{" "}
                  <span className="text-[#34D399]">{proyectos.length}</span>,{" "}
                  <span className="text-[#A3AED0]">// repos &amp; demos</span>
                </CodeLine>
                <CodeLine n={7}>{"};"}</CodeLine>
              </ol>

              <div className="border-t border-[#2A3B78] p-5 text-xs text-[#A3AED0]">
                ¿Buscás contratar una web sin tecnicismos?{" "}
                <button
                  type="button"
                  onClick={onSwitchToClient}
                  className={`inline-flex items-center gap-1.5 font-semibold text-[#34D399] underline-offset-4 hover:underline ${FOCUS}`}
                >
                  <BriefcaseBusiness className="h-3.5 w-3.5" />
                  <span>Ir a vista para Negocios</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section
        id="tech-stack"
        className="border-b border-[#2A3B78] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>{sobreMi.tecnologias}</h2>

          {/* Category filter tabs */}
          <div className="font-code mt-6 flex flex-wrap border-b border-[#2A3B78]">
            {STACK_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedStackCategory(category)}
                aria-pressed={selectedStackCategory === category}
                className={`border-t-2 px-4 py-2 text-xs transition-colors ${FOCUS} ${
                  selectedStackCategory === category
                    ? "border-t-[#059669] bg-[#131E44] text-white"
                    : "border-t-transparent text-[#A3AED0] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Stack grid */}
          <div className="mt-8 grid grid-cols-2 border-l border-t border-[#2A3B78] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {filteredStack.map((tech) => (
              <div
                key={tech.id}
                className="flex items-center gap-3 border-b border-r border-[#2A3B78] bg-[#131E44] p-4"
              >
                <SafeImage
                  src={tech.img}
                  alt={tech.tecnologia}
                  fallbackLabel={tech.tecnologia}
                  variant="icon"
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">
                    {tech.tecnologia}
                  </div>
                  <div className="font-code truncate text-[10px] text-[#A3AED0]">
                    {tech.category}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Ecosystem from collaborative & fullstack projects */}
          {/*   <div className="mt-8  border border-white/10 bg-slate-900/40 p-5">
            <div className="mb-3 font-mono text-xs text-slate-400">
              Ecosistema usado en proyectos reales y colaborativos:
            </div>
            <div className="flex flex-wrap gap-2">
              {ecosystemBadgesFromProjects.map((badge) => (
                <span
                  key={badge}
                  className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-2.5 py-1 font-mono text-xs text-cyan-200"
                >
                  {badge}
                </span>
              ))}
            </div> 
          </div>*/}
        </div>
      </section>

      {/* TECHNICAL PROJECTS WITH FILTERS */}
      <section
        id="tech-proyectos"
        className="border-b border-[#2A3B78] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className={H2}>{dataApp.es.sectionProjects} Técnicos</h2>
              <p className="mt-3 max-w-2xl text-sm text-[#A3AED0] sm:text-base">
                Filtrá por tecnología, modalidad de trabajo o palabra clave para
                encontrar la experiencia exacta que estás buscando para tu
                equipo.
              </p>
            </div>

            {/* Search & Collab controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3AED0]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar proyecto o tech..."
                  aria-label="Buscar proyecto o tecnología"
                  className="w-56 border border-[#2A3B78] bg-[#131E44] py-2 pl-9 pr-3 text-xs text-white placeholder:text-[#7F8BB8] focus:border-[#34D399] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#34D399] sm:w-64"
                />
              </div>

              <div className="flex border border-[#2A3B78] bg-[#131E44] text-xs">
                {(
                  [
                    { key: "todos", label: "Todos" },
                    { key: "colaborativo", label: "Colaborativos" },
                    { key: "individual", label: "Individuales" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setCollabFilter(tab.key)}
                    aria-pressed={collabFilter === tab.key}
                    className={`px-3 py-2 font-medium transition-colors ${FOCUS} ${
                      collabFilter === tab.key
                        ? "bg-[#059669] text-white"
                        : "text-[#A3AED0] hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tech filter pills */}
          {/* <div className="mt-6 flex flex-wrap items-center gap-2 ">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Filter className="h-3.5 w-3.5" />
              Tech:
            </span>
            {projectTechnologies.map((techName) => (
              <button
                key={techName}
                type="button"
                onClick={() => setSelectedProjectTech(techName)}
                className={`rounded-full px-3 py-1 font-mono text-xs transition-all ${
                  selectedProjectTech === techName
                    ? "bg-cyan-500 font-semibold text-slate-950"
                    : "border border-white/10 bg-slate-900 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                }`}
              >
                {techName}
              </button>
            ))}
          </div> */}

          {/* Projects Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={`${project.id}-${project.tituloProyecto}`}
                className="animation_scroll group flex flex-col border border-[#2A3B78] bg-[#131E44] transition-colors hover:border-[#059669]/60"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#2A3B78] bg-[#0F1836]">
                  <SafeImage
                    src={project.imagenProyecto}
                    alt={project.tituloProyecto}
                    fallbackLabel={project.tituloProyecto}
                    className="h-full w-full object-cover"
                  />

                  <span
                    className={`font-code absolute left-0 top-0 inline-flex items-center gap-1 border-b border-r bg-[#0F1836] px-2.5 py-1 text-[10px] font-semibold ${
                      project.colaborative
                        ? "border-[#8FA6EB]/50 text-[#8FA6EB]"
                        : "border-[#059669]/50 text-[#34D399]"
                    }`}
                  >
                    {project.colaborative ? (
                      <>
                        <Users className="h-3 w-3" />
                        Colaborativo
                      </>
                    ) : (
                      <>
                        <User className="h-3 w-3" />
                        Individual
                      </>
                    )}
                  </span>

                  <span className="font-code absolute right-0 top-0 border-b border-l border-[#2A3B78] bg-[#0F1836] px-2.5 py-1 text-[10px] text-[#E4E9F5]">
                    {project.date}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {project.tituloProyecto}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3AED0]">
                      {project.desc}
                    </p>

                    {/* Tech badges */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.TechUsada.map((tech) => (
                        <button
                          key={`${project.tituloProyecto}-${tech.id}-${tech.nombre}`}
                          type="button"
                          onClick={() => setSelectedProjectTech(tech.nombre)}
                          title={`Filtrar por ${tech.nombre}`}
                          className={`font-code px-2 py-0.5 text-[11px] transition-colors ${FOCUS} ${
                            selectedProjectTech === tech.nombre
                              ? "bg-[#059669] font-semibold text-white"
                              : "border border-[#2A3B78] bg-[#0F1836] text-[#E4E9F5] hover:border-[#059669]/60 hover:text-white"
                          }`}
                        >
                          {tech.nombre}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action links */}
                  <div className="mt-5 flex items-center gap-2.5 border-t border-[#2A3B78] pt-4">
                    {project.linkRepo && (
                      <a
                        href={project.linkRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 border border-[#3A4D8F] px-3 py-2 text-xs font-semibold text-[#E4E9F5] transition-colors hover:border-[#059669] hover:text-white ${FOCUS}`}
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Código</span>
                      </a>
                    )}
                    {project.linkweb && (
                      <a
                        href={project.linkweb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 bg-[#059669] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#047857] ${FOCUS}`}
                      >
                        <span>Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL ABOUT */}
      <section
        id="tech-sobre-mi"
        className="border-b border-[#2A3B78] bg-[#1B2A5C] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="border border-[#2A3B78] bg-[#131E44] p-3">
              <div className="aspect-square overflow-hidden bg-[#0F1836]">
                <SafeImage
                  src={sobreMi.selfie}
                  alt="Lautaro Di Salvo"
                  fallbackLabel="Lautaro Di Salvo"
                  variant="avatar"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className={H2}>{sobreMi.titulo}</h2>

            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-[#E4E9F5]">
              <span className="inline-flex items-center gap-1.5 border border-[#2A3B78] bg-[#131E44] px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#34D399]" />
                {sobreMi.proveniencia}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#059669]/50 bg-[#131E44] px-3 py-1.5 text-[#34D399]">
                {sobreMi.experiencia}
              </span>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E4E9F5]/85">
              {sobreMi.porqueSigo}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={InfoSocialMedia.urlCV2027}
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_AMBER}
              >
                <FileText className="h-4 w-4" />
                <span>Ver Curriculum Fullstack 2027</span>
              </a>
              <a
                href={InfoSocialMedia.urlGithub}
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_LINE}
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Seguir en GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL CONTACT */}
      <section
        id="tech-contacto"
        className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className={H2}>{contacto.razonContacto}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A3AED0] sm:text-base">
              {contacto.agradecimiento}. Si buscás sumar un desarrollador
              Front-End / Fullstack con Next.js, TypeScript y experiencia
              colaborativa, escribime directamente por acá o por cualquiera de
              mis canales.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between border border-[#2A3B78] bg-[#131E44] p-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#34D399]" />
                  <span className="font-code text-xs text-[#E4E9F5] sm:text-sm">
                    {/* {InfoSocialMedia.emailRaw} */}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 border border-[#3A4D8F] px-2.5 py-1.5 text-xs font-semibold text-[#E4E9F5] transition-colors hover:border-[#059669] ${FOCUS}`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#34D399]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { href: InfoSocialMedia.urlGithub, label: "GitHub", Icon: GitHubIcon },
                  { href: InfoSocialMedia.urlLinkedin, label: "LinkedIn", Icon: LinkedInIcon },
                  { href: InfoSocialMedia.urlWhatsupp, label: "WhatsApp", Icon: WhatsAppIcon },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 border border-[#2A3B78] bg-[#131E44] p-3.5 text-xs font-semibold text-[#E4E9F5] transition-colors hover:border-[#059669] hover:text-white ${FOCUS}`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmitMail}
              className="border border-[#2A3B78] bg-[#131E44] p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="tech-contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[#E4E9F5]"
                  >
                    {contacto.nombreYapellido}
                  </label>
                  <input
                    id="tech-contact-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Ej: Sofía Méndez — Tech Recruiter"
                    className={INPUT}
                  />
                </div>

                <div>
                  <label
                    htmlFor="tech-contact-reason"
                    className="mb-1.5 block text-xs font-semibold text-[#E4E9F5]"
                  >
                    Puesto, proyecto o tecnología
                  </label>
                  <input
                    id="tech-contact-reason"
                    type="text"
                    required
                    value={contactReason}
                    onChange={(e) => setContactReason(e.target.value)}
                    placeholder="Ej: Frontend Next.js / TypeScript"
                    className={INPUT}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="tech-contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[#E4E9F5]"
                >
                  {contacto.placeholdertextarea}
                </label>
                <textarea
                  id="tech-contact-message"
                  rows={4}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Contame sobre la búsqueda, el equipo o el proyecto..."
                  className={INPUT}
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button type="submit" className={BTN_AMBER}>
                  <Send className="h-4 w-4" />
                  <span>{contacto.enviar} por Email</span>
                </button>

                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BTN_LINE}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Enviar por WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}