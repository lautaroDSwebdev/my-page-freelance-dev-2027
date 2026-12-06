"use client";

import React from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  FileText,
  MessageCircle,
  Monitor,
  Search,
  Settings,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  ContactIconKey,
  ServiceIconKey,
  siteData,
} from "@/data/portfolioData";
import { SafeImage } from "./SafeImage";
import { LinkedInIcon, TikTokIcon, WhatsAppIcon } from "./SocialIcons";

interface ClientViewProps {
  onSwitchToTech: () => void;
}

const SERVICE_ICON_MAP: Record<
  ServiceIconKey,
  React.ComponentType<{ className?: string }>
> = {
  monitor: Monitor,
  smartphone: Smartphone,
  search: Search,
  messageCircle: MessageCircle,
  sparkles: Sparkles,
  settings: Settings,
};

const CONTACT_ICON_MAP: Record<
  ContactIconKey,
  React.ComponentType<{ className?: string }>
> = {
  whatsapp: WhatsAppIcon,
  linkedin: LinkedInIcon,
  tiktok: TikTokIcon,
};

const SIMPLE_PROCESS_STEPS = [
  {
    step: "01",
    title: "Me contás sobre tu negocio",
    description:
      "Charlamos por WhatsApp sobre qué ofrecés, a quién le vendés y qué querés lograr con tu página.",
  },
  {
    step: "02",
    title: "Diseño y armo tu web",
    description:
      "Me encargo de toda la parte técnica para que vos no tengas que preocuparte por códigos ni configuraciones.",
  },
  {
    step: "03",
    title: "Tu web online y lista",
    description:
      "La dejamos funcionando en celulares y computadoras, con accesos directos para que tus clientes te escriban.",
  },
];

export function ClientView({ onSwitchToTech }: ClientViewProps) {
  return (
    <div className="bg-stone-50 text-slate-900">
      {/* HERO */}
      <section
        id="inicio"
        className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-stone-50 to-emerald-50/40 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="pointer-events-none absolute inset-0 client-dot-bg opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{siteData.hero.badge}</span>
              <span className="text-emerald-400">•</span>
              <span>{siteData.hero.eyebrow}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              {siteData.hero.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {siteData.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={siteData.hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-all hover:bg-emerald-700"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>{siteData.hero.primaryCta.label}</span>
              </a>

              <a
                href={siteData.hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-400 hover:text-emerald-700"
              >
                <span>{siteData.hero.secondaryCta.label}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            {/* Stats */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-200 pt-7">
              {siteData.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-extrabold text-emerald-700 sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right reassurance card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                ¿Cómo trabajamos?
              </span>
              <h2 className="mt-1.5 text-xl font-bold text-slate-900">
                Simple, claro y sin palabras técnicas
              </h2>
              <div className="mt-6 space-y-5">
                {SIMPLE_PROCESS_STEPS.map((item) => (
                  <div key={item.step} className="flex gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xs font-extrabold text-emerald-800">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-stone-100 p-4 text-xs text-slate-600">
                ¿Sos reclutador o buscás ver código fuente y tecnologías?{" "}
                <button
                  type="button"
                  onClick={onSwitchToTech}
                  className="inline-flex items-center gap-1 font-bold text-emerald-700 underline-offset-2 hover:underline"
                >
                  Cambiar a Perfil Técnico
                  <Code2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicios" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {siteData.services.sectionLabel}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {siteData.services.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {siteData.services.description}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteData.services.items.map((service) => {
              const Icon = SERVICE_ICON_MAP[service.icon];
              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section
        id="portfolio"
        className="border-y border-slate-200/80 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {siteData.portfolio.sectionLabel}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {siteData.portfolio.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {siteData.portfolio.description}
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteData.portfolio.projects.map((project) => (
              <a
                key={`${project.id}-${project.data}`}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-stone-50 transition-all hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
                  <SafeImage
                    src={project.img}
                    alt={project.data}
                    fallbackLabel={project.data}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur-sm">
                    {project.date}
                  </span>
                </div>

                <div className="flex flex-1 items-center justify-between gap-3 p-5">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700">
                      {project.data}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      Web desarrollada con {project.tech}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors group-hover:border-emerald-300 group-hover:bg-emerald-600 group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="sobre-mi" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-lg">
              <div className="aspect-[4/4] overflow-hidden rounded-2xl bg-slate-100">
                <SafeImage
                  src={siteData.about.photo.src}
                  alt={siteData.about.photo.alt}
                  fallbackLabel={siteData.brand.name}
                  variant="avatar"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {siteData.about.sectionLabel}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {siteData.about.title}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {siteData.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {siteData.about.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={siteData.about.cv.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-emerald-400 hover:text-emerald-700"
              >
                <FileText className="h-4 w-4" />
                <span>{siteData.about.cv.label}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contacto"
        className="border-t border-slate-200/80 bg-emerald-950 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              {siteData.contact.sectionLabel}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {siteData.contact.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-emerald-100/80">
              {siteData.contact.description}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {siteData.contact.cards.map((card) => {
              const Icon = CONTACT_ICON_MAP[card.icon];
              return (
                <a
                  key={card.label}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-emerald-800/80 bg-emerald-900/50 p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-900"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-base font-bold text-white">
                        {card.label}
                      </div>
                      <div className="text-sm text-emerald-100/75">
                        {card.value}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-emerald-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
