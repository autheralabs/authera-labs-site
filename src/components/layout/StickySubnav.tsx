"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SUBNAV_ITEMS = [
  { id: "ecossistema", label: "Ecossistema" },
  { id: "solucoes", label: "Soluções" },
  { id: "arquitetura", label: "Arquitetura" },
  { id: "destaque", label: "Na prática" },
  { id: "como-comecamos", label: "Como começamos" },
  { id: "agendar-demo", label: "Agendar demo" },
];

export function StickySubnav() {
  const [activeId, setActiveId] = useState<string>("ecossistema");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 210;

      for (let i = SUBNAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(SUBNAV_ITEMS[i].id);
        if (section) {
          const top = section.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPosition) {
            setActiveId(SUBNAV_ITEMS[i].id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="hidden md:block sticky top-[5.25rem] z-40 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex justify-center">
        <nav
          aria-label="Navegação de seções"
          className="pointer-events-auto inline-flex items-center gap-6 px-6 h-10 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm"
        >
          {SUBNAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative h-full inline-flex items-center text-xs font-medium transition ${
                  isActive
                    ? "text-indigo-600 font-semibold"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="sticky-subnav-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}