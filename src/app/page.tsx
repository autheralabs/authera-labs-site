import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { EcosystemTabs } from "@/components/sections/EcosystemTabs";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { Architecture } from "@/components/sections/Architecture";
import { VideoHighlight } from "@/components/sections/VideoHighlight";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { Footer } from "@/components/layout/Footer";
import { AiChatWidget } from "@/components/ui/AiChatWidget";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B101E] text-white">
      <Navbar />
      <main id="conteudo" className="flex-1">
        <Hero />
        <ProblemSection />
        {/* Fusão suave entre a 2ª e a 3ª tela */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-[5] -my-16 h-32 bg-gradient-to-b from-transparent via-[#0B101E] to-transparent"
        />
        <EcosystemTabs />
        <SolutionsSection />
        <Architecture />
        <VideoHighlight />
        {/* Fusão suave entre a 6ª e a 7ª tela */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-[5] -my-16 h-32 bg-gradient-to-b from-transparent via-[#0B101E] to-transparent"
        />
        <MetricsSection />
        <CtaSection />
      </main>
      <Footer />
      <AiChatWidget />
    </div>
  );
}