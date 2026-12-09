"use client";

import React from "react";
import {
  ArrowUpRight,
  FileText,
  MessageCircle,
  Monitor,
  Scissors,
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
import { InstagramIcon, LinkedInIcon, TikTokIcon, WhatsAppIcon } from "./SocialIcons";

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
  Instagram: InstagramIcon,
};

export const SIMPLE_PROCESS_STEPS = [
  {
    step: "01",
    title: "Detectamos tus dolores y objetivos",
    description:
      "Charlamos por WhatsApp sobre tu día a día, qué tareas te quitan tiempo, qué frena tus ventas y qué necesitás resolver con tu web.",
  },
  {
    step: "02",
    title: "Diseño UX y desarrollo a medida con IA",
    description:
      "Combino diseño UX y desarrollo personalizado con IA para acelerar los procesos, creando una solución hecha a la medida de tu operación.",
  },
  {
    step: "03",
    title: "Tu web online y lista para convertir",
    description:
      "Queda funcionando en celulares y computadoras, pensada para aliviar tu carga diaria y llevar consultas reales directo a tu WhatsApp.",
  },
];

/* Paleta: tinta #1B2A5C, esmeralda #059669, papel #EEF1F6, fondo #E4E9F1, esmeralda claro (sobre tinta) #34D399 */
const PAPER_SHEET =
  "relative isolate border border-[#1B2A5C]/60 bg-[#EEF1F6] text-[#1B2A5C] before:absolute before:inset-0 before:-z-10 before:translate-x-2 before:translate-y-2 before:border before:border-[#059669]/60 before:bg-[#059669]/15";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]";

const BTN_INK = `inline-flex items-center gap-2 bg-[#1B2A5C] px-5 py-3 text-sm font-semibold text-[#EEF1F6] transition-colors hover:bg-[#059669] ${FOCUS}`;

const BTN_LINE = `inline-flex items-center gap-2 border border-[#1B2A5C]/60 px-5 py-3 text-sm font-semibold transition-colors hover:border-[#059669] hover:bg-[#059669] hover:text-white ${FOCUS}`;

const H2 =
  "font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl";

export function ClientView({ onSwitchToTech }: ClientViewProps) {
  return (
    <div className="bg-[#E4E9F1] text-[#1B2A5C]">
      {/* HERO */}
      <section
        id="inicio"
        className="border-b border-[#1B2A5C]/20 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm text-[#1B2A5C]/70">
              {siteData.hero.badge}, {siteData.hero.eyebrow}
            </p>

            <h1 className="font-display mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              {siteData.hero.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#1B2A5C]/80 sm:text-lg">
              {siteData.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={siteData.hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_INK}
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>{siteData.hero.primaryCta.label}</span>
              </a>

              <a href={siteData.hero.secondaryCta.href} className={BTN_LINE}>
                <span>{siteData.hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* Totales, como renglones de un presupuesto */}
            <dl className="mt-10 max-w-md border-t-2 border-[#1B2A5C] pt-3">
              {siteData.stats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2 py-1.5">
                  <dt className="text-sm">{stat.label}</dt>
                  <span
                    aria-hidden
                    className="flex-1 border-b border-dotted border-[#1B2A5C]/40"
                  />
                  <dd className="font-hand text-3xl leading-none text-[#059669]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hoja: cómo trabajo */}
          <div className="lg:col-span-5">
            <div className={`${PAPER_SHEET} rotate-[0.6deg] p-6 sm:p-8`}>
              <div className="border-b-2 border-[#1B2A5C] pb-3">
                <span className="font-display text-xl font-bold">¿Cómo trabajo?</span>
              </div>

              <h2 className="font-hand mt-4 text-3xl leading-tight text-[#059669] sm:text-4xl">
                Simple, claro y sin palabras técnicas
              </h2>

              <ol className="mt-4 border-t border-[#1B2A5C]/25">
                {SIMPLE_PROCESS_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="flex gap-4 border-b border-[#1B2A5C]/25 py-4"
                  >
                    <span
                      aria-hidden
                      className="font-hand w-6 shrink-0 text-3xl leading-none text-[#059669]"
                    >
                      {parseInt(item.step, 10)}.
                    </span>
                    <div>
                      <h3 className="text-sm font-bold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#1B2A5C]/80">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5 border-t-2 border-dashed border-[#1B2A5C]/50 pt-4 text-xs text-[#1B2A5C]/80">
                ¿Sos reclutador o buscás ver código fuente y tecnologías?{" "}
                <button
                  type="button"
                  onClick={onSwitchToTech}
                  className={`font-bold underline decoration-[#059669] decoration-2 underline-offset-4 ${FOCUS}`}
                >
                  Cambiar a Perfil Técnico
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
            <h2 className={H2}>{siteData.services.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-[#1B2A5C]/80">
              {siteData.services.description}
            </p>
          </div>

          <div className="mt-10 grid border-t-2 border-[#1B2A5C] md:grid-cols-2 md:gap-x-14">
            {siteData.services.items.map((service) => {
              const Icon = SERVICE_ICON_MAP[service.icon];
              return (
                <article
                  key={service.title}
                  className="animation_scroll flex gap-4 border-b border-[#1B2A5C]/25 py-6"
                >
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-[#059669]" />
                  <div>
                    <h3 className="font-display text-lg font-bold">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#1B2A5C]/80">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section
        id="portfolio"
        className="border-y border-[#1B2A5C]/20 bg-[#EEF1F6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 className={H2}>{siteData.portfolio.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-[#1B2A5C]/80">
              {siteData.portfolio.description}
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {siteData.portfolio.projects.map((project) => (
              <a
                key={`${project.id}-${project.data}`}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`animation_scroll group flex flex-col ${FOCUS}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1B2A5C]/60 bg-[#D3DAE7]">
                  <SafeImage
                    src={project.img}
                    alt={project.data}
                    fallbackLabel={project.data}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-0 top-0 border-b border-l border-[#1B2A5C]/60 bg-[#EEF1F6] px-2.5 py-1 text-xs font-semibold">
                    {project.date}
                  </span>
                </div>

                <div className="mt-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-[#059669]">
                      {project.data}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#1B2A5C]/70">
                      Web desarrollada con {project.tech}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#059669]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="sobre-mi" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className={`${PAPER_SHEET} -rotate-[0.6deg] p-3`}>
              <div className="aspect-square overflow-hidden bg-[#D3DAE7]">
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
            <h2 className={H2}>{siteData.about.title}</h2>

            <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-[#1B2A5C]/85">
              {siteData.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-7 grid gap-x-8 border-t border-[#1B2A5C]/25 sm:grid-cols-2">
              {siteData.about.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-baseline gap-3 border-b border-[#1B2A5C]/25 py-2.5 text-sm font-medium"
                >
                  <span
                    aria-hidden
                    className="font-hand text-xl leading-none text-[#059669]"
                  >
                    ✓
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href={siteData.about.cv.href}
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_LINE}
              >
                <FileText className="h-4 w-4" />
                <span>{siteData.about.cv.label}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT: el desprendible del presupuesto */}
      <section
        id="contacto"
        className="relative border-t-2 border-dashed border-[#059669] bg-[#1B2A5C] px-4 py-16 text-[#EEF1F6] sm:px-6 sm:py-20 lg:px-8"
      >
        <Scissors
          aria-hidden
          className="absolute -top-3 left-8 h-5 w-5 bg-[#E4E9F1] px-0.5 text-[#059669]"
        />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 className={H2}>{siteData.contact.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-[#EEF1F6]/80">
              {siteData.contact.description}
            </p>
          </div>

          <div className="mt-10 grid divide-y divide-[#EEF1F6]/20 border-y-2 border-[#059669] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {siteData.contact.cards.map((card) => {
              const Icon = CONTACT_ICON_MAP[card.icon];
              return (
                <a
                  key={card.label}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
                >
                  <div className="flex items-center gap-4">
                    <Icon className="h-6 w-6 shrink-0 text-[#34D399]" />
                    <div>
                      <div className="font-display text-base font-bold">
                        {card.label}
                      </div>
                      <div className="text-sm text-[#EEF1F6]/75">{card.value}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#34D399]" />
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}