"use client";

import React from "react";
import { BriefcaseBusiness, Code2 } from "lucide-react";
import { AudienceMode, dataApp, siteData } from "@/data/portfolioData";

interface FooterProps {
  mode: AudienceMode;
  onChangeMode: (nextMode: AudienceMode) => void;
}

export function Footer({ mode, onChangeMode }: FooterProps) {
  const isClient = mode === "clientes";

  return (
    <footer
      className={`border-t px-4 py-8 text-sm transition-colors sm:px-6 lg:px-8 ${
        isClient
          ? "border-slate-200 bg-white text-slate-600"
          : "border-white/10 bg-slate-950 text-slate-400"
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div
            className={`font-bold ${
              isClient ? "text-slate-900" : "text-slate-100"
            }`}
          >
            {siteData.brand.name} · {siteData.brand.shortName}
          </div>
          <p className="mt-0.5 text-xs">{siteData.footer.copyright}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          {mode !== "clientes" && (
            <button
              type="button"
              onClick={() => onChangeMode("clientes")}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-semibold text-emerald-300 hover:bg-emerald-500/20"
            >
              <BriefcaseBusiness className="h-3.5 w-3.5" />
              <span>Enfoque freelance</span>
            </button>
          )}
          {mode !== "tech" && (
            <button
              type="button"
              onClick={() => onChangeMode("tech")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold ${
                isClient
                  ? "border border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200"
                  : "border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Enfoque Programador</span>
            </button>
          )}
          <a
            href={dataApp.es.InfoSocialMedia.urlGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
          <a
            href={dataApp.es.InfoSocialMedia.urlLinkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
