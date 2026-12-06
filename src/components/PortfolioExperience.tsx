"use client";

import React, { useEffect, useState } from "react";
import { AudienceMode } from "@/data/portfolioData";
import { Navbar } from "./Navbar";
import { SplitGateHero } from "./SplitGateHero";
import { ClientView } from "./ClientView";
import { TechView } from "./TechView";
import { Footer } from "./Footer";

function parseModeParam(raw: string | null): AudienceMode {
  if (raw === "clientes" || raw === "negocios") return "clientes";
  if (raw === "tech" || raw === "reclutadores") return "tech";
  return "split";
}

export function PortfolioExperience() {
  const [mode, setMode] = useState<AudienceMode>("split");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = parseModeParam(params.get("modo"));
    if (initial !== "split") {
      setMode(initial);
    }
  }, []);

  const handleModeChange = (nextMode: AudienceMode) => {
    setMode(nextMode);
    const url = new URL(window.location.href);
    if (nextMode === "split") {
      url.searchParams.delete("modo");
    } else {
      url.searchParams.set("modo", nextMode);
    }
    window.history.replaceState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar mode={mode} onChangeMode={handleModeChange} />

      <main className="flex-1">
        {mode === "split" && (
          <SplitGateHero onSelectMode={(target) => handleModeChange(target)} />
        )}
        {mode === "clientes" && (
          <ClientView onSwitchToTech={() => handleModeChange("tech")} />
        )}
        {mode === "tech" && (
          <TechView onSwitchToClient={() => handleModeChange("clientes")} />
        )}
      </main>

      <Footer mode={mode} onChangeMode={handleModeChange} />
    </div>
  );
}
