"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ShieldCheck,
  Cpu,
  FileSignature,
  Scale,
  Code2,
  Lock,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import { AutheraLogo } from "@/components/ui/AutheraLogo";
import {
  NAV_MEGA_MENU,
  WHATSAPP_NUMBER,
  ProductId,
  SolutionId,
} from "@/data/siteContent";

type MenuKey = "plataforma" | "solucoes" | null;

const PRODUCT_ICONS: Record<ProductId, React.ReactNode> = {
  gateway: <Cpu className="w-5 h-5 text-indigo-600" />,
  cyberguard: <ShieldCheck className="w-5 h-5 text-sky-700" />,
  sign: <FileSignature className="w-5 h-5 text-violet-600" />,
};

const SOLUTION_ICONS: Record<SolutionId, React.ReactNode> = {
  lgpd: <Scale className="w-5 h-5 text-indigo-600" />,
  engenharia: <Code2 className="w-5 h-5 text-sky-700" />,
  juridico: <Lock className="w-5 h-5 text-violet-600" />,
};

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectProduct = (productId: ProductId) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("authera:select-product", { detail: productId })
      );
    }
  };

  const handleSelectSolution = (solutionId: SolutionId) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("authera:select-solution", { detail: solutionId })
      );
    }
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Gostaria de conhecer as soluções da Authera Labs para nossa empresa."
  )}`;

  return (
    <header
      className="fixed top-3 inset-x-0 z-50 px-4 sm:px-6"
      onMouseLeave={() => setOpenMenu(null)}
    >
      {/* Barra Flutuante Fixa */}
      <div className="max-w-7xl mx-auto rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg shadow-slate-950/10 px-5 sm:px-7 h-16 flex items-center justify-between gap-4 transition-all">
        {/* Logo — rola suavemente ao topo quando já está na home */}
        <Link
          href="/"
          aria-label="Authera Labs — Voltar ao topo"
          className="shrink-0 cursor-pointer"
          onClick={handleLogoClick}
        >
          <AutheraLogo size="md" variant="light" />
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden lg:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("plataforma")}
          >
            <button
              type="button"
              aria-expanded={openMenu === "plataforma"}
              aria-haspopup="true"
              onClick={() =>
                setOpenMenu(openMenu === "plataforma" ? null : "plataforma")
              }
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition ${
                openMenu === "plataforma"
                  ? "text-indigo-600 bg-indigo-50/80"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/80"
              }`}
            >
              Plataforma
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openMenu === "plataforma" ? "rotate-180 text-indigo-600" : ""
                }`}
              />
            </button>
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("solucoes")}
          >
            <button
              type="button"
              aria-expanded={openMenu === "solucoes"}
              aria-haspopup="true"
              onClick={() =>
                setOpenMenu(openMenu === "solucoes" ? null : "solucoes")
              }
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition ${
                openMenu === "solucoes"
                  ? "text-indigo-600 bg-indigo-50/80"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/80"
              }`}
            >
              Soluções
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openMenu === "solucoes" ? "rotate-180 text-indigo-600" : ""
                }`}
              />
            </button>
          </div>

          <a
            href="#arquitetura"
            onMouseEnter={() => setOpenMenu(null)}
            className="px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 transition"
          >
            Arquitetura
          </a>

          <a
            href="#como-comecamos"
            onMouseEnter={() => setOpenMenu(null)}
            className="px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 transition"
          >
            Como começamos
          </a>
        </nav>

        {/* CTAs Desktop */}
        <div
          className="hidden lg:flex items-center gap-2.5"
          onMouseEnter={() => setOpenMenu(null)}
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:text-slate-950 border border-slate-300 hover:border-slate-400 transition"
          >
            WhatsApp
          </a>
          <a
            href="#agendar-demo"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-600/25 transition"
          >
            Agendar demonstração
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Botão Mobile */}
        <button
          type="button"
          aria-label="Abrir menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-full text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Painel Mega Menu Desktop */}
      {openMenu && (
        <div
          className="hidden lg:block max-w-7xl mx-auto mt-2.5 rounded-3xl bg-white/98 backdrop-blur-md border border-slate-200/90 shadow-2xl shadow-slate-950/12"
          onMouseEnter={() => setOpenMenu(openMenu)}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <div className="px-8 py-7">
            {openMenu === "plataforma" && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-4 pr-6 border-r border-slate-200/80 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-indigo-600">
                      Ecossistema Authera
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                      Segurança ponta a ponta para a era da IA
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Três camadas integradas para governar dados em modelos
                      generativos, proteger ambientes e blindar assinaturas.
                    </p>
                  </div>
                  <a
                    href="#ecossistema"
                    onClick={() => setOpenMenu(null)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Testar sandbox interativo
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="col-span-8 grid grid-cols-3 gap-4">
                  {NAV_MEGA_MENU.plataforma.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => handleSelectProduct(item.id)}
                      className="group p-4 rounded-2xl border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/30 transition flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center group-hover:bg-white transition">
                          {PRODUCT_ICONS[item.id]}
                        </div>
                        <div className="mt-3 font-display font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition">
                          {item.title}
                        </div>
                        <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                        Explorar
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {openMenu === "solucoes" && (
              <div className="grid grid-cols-3 gap-5">
                {NAV_MEGA_MENU.solucoes.map((sol) => (
                  <a
                    key={sol.id}
                    href={sol.href}
                    onClick={() => handleSelectSolution(sol.id)}
                    className="group p-5 rounded-2xl border border-slate-200/80 hover:border-indigo-300 hover:bg-slate-50/80 transition flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-50/70 flex items-center justify-center shrink-0">
                      {SOLUTION_ICONS[sol.id]}
                    </div>
                    <div>
                      <div className="font-display font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition">
                        {sol.title}
                      </div>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {sol.subtitle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Drawer Mobile */}
      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2.5 rounded-3xl bg-white border border-slate-200 shadow-xl px-6 py-6 space-y-6">
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-3">
              Plataforma
            </p>
            <div className="space-y-2">
              {NAV_MEGA_MENU.plataforma.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleSelectProduct(item.id)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50"
                >
                  <div className="mt-0.5">{PRODUCT_ICONS[item.id]}</div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500">{item.subtitle}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
            <a
              href="#solucoes"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-medium text-slate-700"
            >
              Soluções
            </a>
            <a
              href="#arquitetura"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-medium text-slate-700"
            >
              Arquitetura
            </a>
            <a
              href="#como-comecamos"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-medium text-slate-700"
            >
              Como começamos
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 text-center rounded-full text-sm font-medium text-slate-700 border border-slate-300"
            >
              WhatsApp
            </a>
            <a
              href="#agendar-demo"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-center rounded-full text-sm font-semibold text-white bg-indigo-600"
            >
              Agendar demonstração
            </a>
          </div>
        </div>
      )}
    </header>
  );
}