"use client";

import React, { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Code2,
  Menu,
  SplitSquareHorizontal,
  X,
} from "lucide-react";
import { AudienceMode, siteData } from "@/data/portfolioData";

interface NavbarProps {
  mode: AudienceMode;
  onChangeMode: (nextMode: AudienceMode) => void;
}

const CLIENT_NAV_LINKS = siteData.navigation;

const TECH_NAV_LINKS = [
  { label: "Inicio", href: "tech-inicio" },
  { label: "Stack", href: "tech-stack" },
  { label: "Proyectos", href: "tech-proyectos" },
  { label: "Sobre mí", href: "tech-sobre-mi" },
  { label: "Contacto", href: "tech-contacto" },
];

export function Navbar({ mode, onChangeMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isClient = mode === "clientes";
  const isTech = mode === "tech";

  const navLinks = isClient ? CLIENT_NAV_LINKS : isTech ? TECH_NAV_LINKS : [];


  console.log(navLinks)
  const headerTheme = isClient
    ? "border-slate-200/80 bg-white/85 text-slate-900"
    : "border-white/10 bg-slate-950/85 text-slate-100";

  const pillContainerTheme = isClient
    ? "bg-slate-100 ring-1 ring-slate-200"
    : "bg-slate-900 ring-1 ring-white/10";

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.getElementById(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [activeSection, setActiveSection] = useState("");

  // Scroll spy: detecta la sección activa
  useEffect(() => {
    const handleScroll = () => {
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].href);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 560) {
            console.log(rect);
            setActiveSection(navLinks[i].href);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getNavButtonClassName = (href: string) => {
    console.log(href);
    // const activeClass = activeSection === href ? "active" : "";
    // const themeClass = isClient
    //   ? "text-slate-600 hover:text-emerald-700"
    //   : "text-slate-300 hover:text-cyan-300";

    // return `underline-animation text-sm font-medium transition-colors ${activeClass} ${themeClass}`;
  };
  const isSectionActive = (href: string) => activeSection === href;
  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${headerTheme}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onChangeMode("split")}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          title="Volver a la pantalla dividida"
        >
          <span
            className={`flex h-9 w-9 items-center justify-center  text-sm font-bold transition-transform group-hover:scale-105
               bg-emerald-600 text-white shadow-sm shadow-emerald-600/20
              `}
          >
            {isTech ? "</>" : "DS"}
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight sm:text-base">
              {isTech ? "Lautaro Di Salvo" : siteData.brand.shortName}
            </span>
            <span
              className={`block text-[11px] ${
                isClient ? "text-slate-500" : "text-slate-400"
              }`}
            >
              {isTech
                ? "Front-End / Fullstack Dev"
                : isClient
                  ? siteData.brand.role
                  : siteData.brand.name}
            </span>
          </div>
        </button>

        {/* Center anchor links when a mode is selected */}
        {navLinks.length > 0 && (
          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label="Navegación de sección"
          >
            {navLinks.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                aria-current={activeSection === item.href ? "true" : undefined}
                className={getNavButtonClassName(item.href)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {/* Mode switcher */}
        <div className="flex items-center gap-2">
          <div
            role="tablist"
            aria-label="Selector de enfoque"
            className={`flex items-center gap-1 radius-5050 p-1 ${pillContainerTheme}`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "split"}
              onClick={() => onChangeMode("split")}
              title="Vista dividida"
              className={`hidden items-center gap-1.5 radius-5050 px-3 py-1.5 text-xs font-semibold transition-all sm:inline-flex ${
                mode === "split"
                  ? isClient
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white/15 text-white shadow-sm"
                  : isClient
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-slate-400 hover:text-slate-100"
              }`}
            >
              <SplitSquareHorizontal className="h-3.5 w-3.5" />
              <span>Elegir</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={isClient}
              onClick={() => onChangeMode("clientes")}
              className={`inline-flex items-center gap-1.5 radius-5050 px-3 py-1.5 text-xs font-semibold transition-all ${
                isClient
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <BriefcaseBusiness className="h-3.5 w-3.5" />
              <span>Negocios</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={isTech}
              onClick={() => onChangeMode("tech")}
              className={`inline-flex items-center gap-1.5 radius-5050 px-3 py-1.5 text-xs font-semibold transition-all ${
                isTech
                  ? "bg-cyan-500 text-slate-950 shadow-sm"
                  : isClient
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-slate-300 hover:text-white"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Perfil Tech</span>
            </button>
          </div>

          {navLinks.length > 0 && (
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-9 w-9 items-center justify-center radius-5050 lg:hidden ${
                isClient
                  ? "text-slate-700 hover:bg-slate-100"
                  : "text-slate-200 hover:bg-white/10"
              }`}
              aria-label="Abrir menú"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && navLinks.length > 0 && (
        <div
          className={`border-t px-4 py-3 lg:hidden ${
            isClient
              ? "border-slate-200 bg-white text-slate-800"
              : "border-white/10 bg-slate-950 text-slate-100"
          }`}
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={`radius-5050 px-3 py-2 text-left text-sm font-medium ${
                  isClient ? "hover:bg-slate-100" : "hover:bg-white/10"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onChangeMode("split");
              }}
              className={`mt-1 flex items-center gap-2 radius-5050 px-3 py-2 text-left text-xs font-semibold ${
                isClient
                  ? "bg-slate-100 text-slate-700"
                  : "bg-white/5 text-slate-300"
              }`}
            >
              <SplitSquareHorizontal className="h-3.5 w-3.5" />
              Volver al selector dividido
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
