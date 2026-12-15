import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { StickySubnav } from "@/components/layout/StickySubnav";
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
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <StickySubnav />
      <main id="conteudo" className="flex-1">
        <Hero />
        <ProblemSection />
        <EcosystemTabs />
        <SolutionsSection />
        <Architecture />
        <VideoHighlight />
        <MetricsSection />
        <CtaSection />
      </main>
      <Footer />
      <AiChatWidget />
    </div>
  );
}