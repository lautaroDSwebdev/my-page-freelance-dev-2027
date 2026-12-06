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
  Terminal,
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

export function TechView({ onSwitchToClient }: TechViewProps) {
  const [selectedStackCategory, setSelectedStackCategory] =
    useState<TechCategoryFilter>("Todas");
  const [selectedProjectTech, setSelectedProjectTech] = useState<string>("Todas");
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
    []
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
          t.nombre.toLowerCase().includes(q)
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
      }`
    );
    const body = encodeURIComponent(
      `Hola Lautaro,\n\nNombre: ${contactName || "-"}\nMotivo / Puesto / Proyecto: ${
        contactReason || "-"
      }\n\nMensaje:\n${contactMessage || "-"}\n`
    );
    return `mailto:${InfoSocialMedia.emailRaw}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hola Lautaro, te escribo desde tu perfil técnico.\nNombre: ${
        contactName || "-"
      }\nMotivo: ${contactReason || "-"}\n${contactMessage || ""}`
    );
    return `https://wa.me/5492494379804?text=${text}`;
  };

  const handleSubmitMail = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailtoHref();
  };

  return (
    <div className="bg-slate-950 text-slate-100">
      {/* HERO */}
      <section
        id="tech-inicio"
        className="relative overflow-hidden border-b border-white/10 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="pointer-events-none absolute inset-0 tech-grid-bg opacity-50" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium text-cyan-300">
              <Terminal className="h-3.5 w-3.5" />
              <span>
                {header.saludo} {header.nombre} Lautaro Di Salvo · {header.profesion}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              Perfil Técnico{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                Front-End &amp; Fullstack
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {sobreMi.experiencia}. Desarrollo aplicaciones web modernas con{" "}
              <span className="font-semibold text-white">
                Next.js, TypeScript, React y Tailwind CSS
              </span>
              , integrando backends en{" "}
              <span className="font-semibold text-white">
                Spring Boot, Golang y Node.js
              </span>{" "}
              con bases de datos PostgreSQL y MongoDB.
            </p>

            {/* Primary technical CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={InfoSocialMedia.urlCV2025}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-400"
              >
                <FileText className="h-4 w-4" />
                <span>Descargar CV 2026</span>
              </a>

              <a
                href={InfoSocialMedia.urlGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={InfoSocialMedia.urlLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right engineering snapshot */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs text-slate-400">
                <span>developer-profile.ts</span>
                <span className="text-emerald-400">● active</span>
              </div>

              <dl className="mt-4 space-y-3 font-mono text-xs sm:text-sm">
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-slate-400">ubicacion:</dt>
                  <dd className="text-right text-slate-100">Argentina</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-slate-400">foco_principal:</dt>
                  <dd className="text-right text-cyan-300">
                    Next.js · React · TS
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-slate-400">experiencia:</dt>
                  <dd className="text-right text-slate-100">+2 años (desde 2022)</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-slate-400">equipos_backend:</dt>
                  <dd className="text-right text-slate-100">
                    Spring Boot · Go · Node
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">proyectos_listados:</dt>
                  <dd className="text-right text-emerald-300">
                    {proyectos.length} repos &amp; demos
                  </dd>
                </div>
              </dl>

              <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950 p-3.5 text-xs text-slate-400">
                ¿Buscás contratar una web sin tecnicismos?{" "}
                <button
                  type="button"
                  onClick={onSwitchToClient}
                  className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:underline"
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
        className="border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Stack &amp; Herramientas
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {sobreMi.tecnologias}
              </h2>
            </div>

            {/* Category filter tabs */}
            <div className="flex flex-wrap gap-1.5">
              {STACK_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedStackCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedStackCategory === category
                      ? "bg-cyan-500 text-slate-950"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Icons Grid */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {filteredStack.map((tech) => (
              <div
                key={tech.id}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-3.5 transition-colors hover:border-cyan-400/40 hover:bg-slate-900"
              >
                <SafeImage
                  src={tech.img}
                  alt={tech.tecnologia}
                  fallbackLabel={tech.tecnologia}
                  variant="icon"
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-slate-100">
                    {tech.tecnologia}
                  </div>
                  <div className="truncate font-mono text-[10px] text-slate-400">
                    {tech.category}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Ecosystem from collaborative & fullstack projects */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/40 p-5">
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
          </div>
        </div>
      </section>

      {/* TECHNICAL PROJECTS WITH FILTERS */}
      <section
        id="tech-proyectos"
        className="border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Código, repositorios y demos
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {dataApp.es.sectionProjects} Técnicos
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
                Filtrá por tecnología, modalidad de trabajo o palabra clave para
                encontrar la experiencia exacta que estás buscando para tu equipo.
              </p>
            </div>

            {/* Search & Collab controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar proyecto o tech..."
                  aria-label="Buscar proyecto o tecnología"
                  className="w-56 rounded-xl border border-white/10 bg-slate-900 py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none sm:w-64"
                />
              </div>

              <div className="flex rounded-xl border border-white/10 bg-slate-900 p-1 text-xs">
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
                    className={`rounded-lg px-2.5 py-1 font-medium transition-colors ${
                      collabFilter === tab.key
                        ? "bg-cyan-500 text-slate-950"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tech filter pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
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
          </div>

          {/* Projects Grid */}
          {filteredProjects.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/60 p-10 text-center">
              <p className="text-sm text-slate-300">
                No se encontraron proyectos con los filtros actuales.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedProjectTech("Todas");
                  setCollabFilter("todos");
                  setSearchQuery("");
                }}
                className="mt-4 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
              >
                Limpiar filtros
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={`${project.id}-${project.tituloProyecto}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 transition-all hover:-translate-y-1 hover:border-cyan-400/50"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                    <SafeImage
                      src={project.imagenProyecto}
                      alt={project.tituloProyecto}
                      fallbackLabel={project.tituloProyecto}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3 flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold backdrop-blur-md ${
                          project.colaborative
                            ? "border border-indigo-400/40 bg-indigo-950/80 text-indigo-200"
                            : "border border-emerald-400/40 bg-emerald-950/80 text-emerald-200"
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
                    </div>

                    <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md">
                      {project.date}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300">
                        {project.tituloProyecto}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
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
                            className={`rounded-md px-2 py-0.5 font-mono text-[11px] transition-colors ${
                              selectedProjectTech === tech.nombre
                                ? "bg-cyan-500 font-semibold text-slate-950"
                                : "border border-white/10 bg-slate-950 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
                            }`}
                          >
                            {tech.nombre}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Action links */}
                    <div className="mt-5 flex items-center gap-2.5 border-t border-white/10 pt-4">
                      {project.linkRepo && (
                        <a
                          href={project.linkRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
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
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cyan-500 px-3 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-400"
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
          )}
        </div>
      </section>

      {/* TECHNICAL ABOUT */}
      <section
        id="tech-sobre-mi"
        className="border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-3">
              <div className="aspect-square overflow-hidden rounded-2xl bg-slate-950">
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
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Perfil &amp; Cultura de equipo
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {sobreMi.titulo}
            </h2>

            <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {sobreMi.proveniencia}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-cyan-200">
                {sobreMi.experiencia}
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {sobreMi.porqueSigo}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={InfoSocialMedia.urlCV2025}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-300"
              >
                <FileText className="h-4 w-4" />
                <span>Ver Curriculum Fullstack 2026</span>
              </a>
              <a
                href={InfoSocialMedia.urlGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-400/50"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Seguir en GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL CONTACT */}
      <section id="tech-contacto" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              {contacto.Contacto}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {contacto.razonContacto}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              {contacto.agradecimiento}. Si buscás sumar un desarrollador Front-End
              / Fullstack con Next.js, TypeScript y experiencia colaborativa,
              escribime directamente por acá o por cualquiera de mis canales.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900 p-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-cyan-400" />
                  <span className="font-mono text-xs text-slate-200 sm:text-sm">
                    {InfoSocialMedia.emailRaw}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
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
                <a
                  href={InfoSocialMedia.urlGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-slate-900 p-3.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={InfoSocialMedia.urlLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-slate-900 p-3.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={InfoSocialMedia.urlWhatsupp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-slate-900 p-3.5 text-xs font-semibold text-slate-200 hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmitMail}
              className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="tech-contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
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
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tech-contact-reason"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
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
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="tech-contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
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
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-6 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-400"
                >
                  <Send className="h-4 w-4" />
                  <span>{contacto.enviar} por Email</span>
                </button>

                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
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
