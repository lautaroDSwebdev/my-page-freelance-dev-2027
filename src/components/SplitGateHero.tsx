"use client";

import React from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  FileText,
  Terminal,
} from "lucide-react";
import { AudienceMode, dataApp, siteData } from "@/data/portfolioData";
import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./SocialIcons";

interface SplitGateHeroProps {
  onSelectMode: (mode: Exclude<AudienceMode, "split">) => void;
}

export function SplitGateHero({ onSelectMode }: SplitGateHeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Subtle split backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-40 tech-grid-bg" />
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Intro Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>
              {siteData.brand.name} · {siteData.hero.badge}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Un mismo profesional,{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
              dos formas de ayudarte
            </span>
          </h1>

          {/* <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Diseñé esta página con enfoque dividido para que encuentres exactamente
            lo que buscás, sin vueltas ni información de más. Elegí tu perfil:
          </p> */}
        </div>

        {/* Split Dual Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* LEFT PATH: Non-technical clients & businesses */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-stone-50 via-white to-emerald-50/70 p-7 text-slate-900 shadow-2xl shadow-emerald-950/30 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-emerald-800">
                  <BriefcaseBusiness className="h-3.5 w-3.5" />
                  Futuros Clientes y Negocios
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Sin tecnicismos
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Quiero una página web para mi negocio
              </h2>

              <p className="mt-3 text-base leading-relaxed text-slate-600">
                No necesitás saber nada de programación ni de sistemas. Te ayudo
                a tener una web clara y profesional para que tus clientes te
                encuentren, entiendan lo que ofrecés y te contacten por WhatsApp.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Explicaciones simples y trato directo de principio a fin",
                  "Web adaptada a celulares, tablets y computadoras",
                  "Botón directo a tu WhatsApp y redes sociales",
                  "Ejemplos reales de negocios, hoteles y emprendimientos",
                  "Integraciones de formulario para mensajeria a tus mails",
                  "Desarrollo asistido y acelerado con inteligencia artificial",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-slate-200/80 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectMode("clientes")}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-700 sm:flex-initial"
                >
                  <span>Me interesa que hagas mi pagina</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <a
                  href={siteData.hero.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-400 hover:text-emerald-700"
                >
                  <WhatsAppIcon className="h-4 w-4 text-emerald-600" />
                  <span>WhatsApp directo</span>
                </a>
              </div>
            </div>
          </article>

          {/* RIGHT PATH: Technical recruiters, tech leads & hiring managers */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-7 text-slate-100 shadow-2xl shadow-cyan-950/40 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/70 sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-cyan-300">
                  <Code2 className="h-3.5 w-3.5" />
                  Para RRHH &amp; Equipos Tech
                </span>
                <span className="font-mono text-xs text-slate-400">
                  +3 años exp.
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Busco un desarrollador por puesto, proyecto o tecnología
              </h2>

              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Revisá mi stack técnico, repositorios en GitHub, proyectos
                colaborativos y propios con filtro por tecnología, arquitectura
                Front-End / Fullstack y mi CV actualizado.
              </p>

              {/* Compact terminal/stack preview */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/90 p-4 font-mono text-xs">
                <div className="mb-2.5 flex items-center gap-2 text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  <span>stack-principal.json</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Next.js",
                    "TypeScript",
                    "React",
                    "Node.js",
                    "Tailwind",
                    "React Query",
                    "Redux Toolkit",
                    "Spring Boot",
                    "Docker",
                    "Postman",
                    "MySQL",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-cyan-500/20 bg-cyan-500/10 px-2 py-0.5 text-[11px] text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectMode("tech")}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-cyan-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-400 sm:flex-initial"
                >
                  <span>Ver perfil técnico y repositorios</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <a
                  href={dataApp.es.InfoSocialMedia.urlCV2027}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  <FileText className="h-4 w-4 text-cyan-300" />
                  <span>CV PDF</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Bottom quick links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 sm:gap-6">
          <a
            href={dataApp.es.InfoSocialMedia.urlGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
          <GitHubIcon className="h-4 w-4" />
            <span>Github / lautaroDSwebdev</span>
          </a>
          <a
            href={dataApp.es.InfoSocialMedia.urlInstagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>instagram / disawebs</span>
          </a>
          <a
            href={dataApp.es.InfoSocialMedia.urlLinkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          {/* <a
            href={dataApp.es.InfoSocialMedia.urlmail}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <span>{dataApp.es.InfoSocialMedia.emailRaw}</span>
          </a> */}
        </div>
      </div>
    </section>
  );
}
