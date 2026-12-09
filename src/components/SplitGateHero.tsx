"use client";

import React from "react";
import { FileText, Scissors } from "lucide-react";
import { AudienceMode, dataApp, siteData } from "@/data/portfolioData";
import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./SocialIcons";

interface SplitGateHeroProps {
  onSelectMode: (mode: Exclude<AudienceMode, "split">) => void;
}

const CLIENT_POINTS = [
  "Explicaciones simples y trato directo de principio a fin",
  "Web adaptada a celulares, tablets y computadoras",
  "Botón directo a tu WhatsApp y redes sociales",
  "Ejemplos reales de negocios, hoteles y emprendimientos",
  "Integraciones de formulario para mensajeria a tus mails",
  "Desarrollo asistido y acelerado con inteligencia artificial",
];

const STACK = [
  "Next.js",
  "JavaSpring",
  "TypeScript",
  "React",
  "Node.js",
  "Tailwind",
  "React Query",
  "Redux Toolkit",
  "Java",
  "Spring Boot",
  "Spring Security",
  "JWT",
  "MySQL Worckbench",
  "Table Plus",
  "Docker",
  "Postman",
];

const STACK_ROWS = Array.from({ length: Math.ceil(STACK.length / 3) }, (_, i) =>
  STACK.slice(i * 3, i * 3 + 3)
);

function CodeLine({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span aria-hidden className="w-4 select-none text-right text-[#5B6878]">
        {n}
      </span>
      <span>{children}</span>
    </li>
  );
}

export function SplitGateHero({ onSelectMode }: SplitGateHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#10161D] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="relative mx-auto max-w-7xl">
        {/* Intro Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm text-slate-400">
            {siteData.brand.name}, {siteData.hero.badge}
          </p>

          <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Un mismo profesional, dos formas de ayudarte
          </h1>
        </div>

        {/* Split Dual Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* LEFT PATH: Non-technical clients & businesses */}
          <article className="card-hop relative isolate flex flex-col justify-between border border-[#059669]/60 bg-[#EEF1F6] p-7 text-[#059669] [--tilt:-0.6deg] before:absolute before:inset-0 before:-z-10 before:translate-x-2 before:translate-y-2 before:border before:border-[#059669]/30 before:bg-[#DCE2ED] sm:p-9">
            <div>
              <div className="flex items-baseline justify-between border-b-2 border-[#059669] pb-3">
                <span className="font-display text-xl font-bold">Presupuesto</span>
                <span className="text-sm text-[#059669]/70">Sin tecnicismos</span>
              </div>

              <p className="mt-5 flex items-baseline gap-2 text-sm">
                <span>Para</span>
                <span className="font-hand flex-1 border-b border-[#059669]/40 text-xl leading-none text-[#2447B8]">
                  Futuros clientes y negocios
                </span>
              </p>

              <p className="mt-5 text-sm">Detalle</p>
              <h2 className="font-hand mt-1 text-3xl leading-tight text-[#2447B8] sm:text-4xl">
                Quiero una página web para mi negocio
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#059669]/85">
                No necesitás saber nada de programación ni de sistemas. Te ayudo
                a tener una web clara y profesional para que tus clientes te
                encuentren, entiendan lo que ofrecés y te contacten por WhatsApp.
              </p>

              <ul className="mt-6 border-t border-[#059669]/30">
                {CLIENT_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-baseline gap-3 border-b border-[#059669]/30 py-2 text-sm font-medium"
                  >
                    <span
                      aria-hidden
                      className="font-hand text-xl leading-none text-[#2447B8]"
                    >
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desprendible */}
            <div className="relative mt-8 border-t-2 border-dashed border-[#059669]/60 pt-6">
              <Scissors
                aria-hidden
                className="absolute -top-3 left-4 h-5 w-5 bg-[#EEF1F6] px-0.5 text-[#059669]/70"
              />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectMode("clientes")}
                  className="flex-1 bg-[#059669] px-5 py-3 text-sm font-semibold text-[#EEF1F6] transition-colors hover:bg-[#2447B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2447B8] sm:flex-initial"
                >
                  Me interesa que hagas mi pagina
                </button>

                <a
                  href={siteData.hero.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold underline decoration-[#059669]/40 underline-offset-4 transition-colors hover:decoration-[#2447B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2447B8]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp directo</span>
                </a>
              </div>
            </div>
          </article>

          {/* RIGHT PATH: Technical recruiters, tech leads & hiring managers */}
          <article className="card-hop flex flex-col justify-between border border-[#2B3644] bg-[#1A222C] text-[#C5CEDA]">
            <div>
              <div className="font-code flex items-end justify-between border-b border-[#2B3644] bg-[#141A22] text-xs">
                <span className="border-t-2 border-t-[#E9B872] bg-[#1A222C] px-4 py-2 text-[#C5CEDA]">
                  perfil.tsx
                </span>
                <span className="px-4 py-2 text-[#5B6878]">+3 años exp.</span>
              </div>

              <div className="p-7 sm:p-9">
                <p className="text-sm text-[#8FB4D9]">Para RRHH y equipos tech</p>

                <h2 className="font-display mt-2 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Busco un desarrollador por puesto, proyecto o tecnología
                </h2>

                <p className="mt-4 text-base leading-relaxed text-[#C5CEDA]/85">
                  Revisá mi stack técnico, repositorios en GitHub, proyectos
                  colaborativos y propios con filtro por tecnología, arquitectura
                  Front-End / Fullstack y mi CV actualizado.
                </p>

                <ol className="font-code mt-6 space-y-1 border border-[#2B3644] bg-[#141A22] p-4 text-xs leading-relaxed">
                  <CodeLine n={1}>
                    <span className="text-[#8FB4D9]">const</span> stack = [
                  </CodeLine>
                  {STACK_ROWS.map((row, i) => (
                    <CodeLine key={i} n={i + 2}>
                      <span className="pl-4">
                        {row.map((tech) => (
                          <span key={tech}>
                            <span className="text-[#E9B872]">&quot;{tech}&quot;</span>,{" "}
                          </span>
                        ))}
                      </span>
                    </CodeLine>
                  ))}
                  <CodeLine n={STACK_ROWS.length + 2}>];</CodeLine>
                </ol>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[#2B3644] p-7 sm:px-9">
              <button
                type="button"
                onClick={() => onSelectMode("tech")}
                className="flex-1 bg-[#E9B872] px-5 py-3 text-sm font-semibold text-[#1A222C] transition-colors hover:bg-[#F2C98C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B872] sm:flex-initial"
              >
                Ver perfil técnico y repositorios
              </button>

              <a
                href={dataApp.es.InfoSocialMedia.urlCV2027}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#3A4757] px-4 py-3 text-sm font-semibold text-[#C5CEDA] transition-colors hover:border-[#E9B872] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B872]"
              >
                <FileText className="h-4 w-4" />
                <span>CV PDF</span>
              </a>
            </div>
          </article>
        </div>

        {/* Bottom quick links */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 sm:gap-6">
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
        </div>
      </div>
    </section>
  );
}