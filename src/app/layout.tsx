import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Authera Labs | Identity, verified. — Cibersegurança, IA & Criptografia Pós-Quântica",
  description:
    "Plataforma de monitoramento autônomo SIEM + IA, governança corporativa de inteligência artificial (AI Gateway) e assinatura digital pós-quântica (Authera Sign).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} font-sans bg-[#06070D] text-zinc-100 antialiased selection:bg-[#8B5CF6]/30 selection:text-cyan-200`}
      >
        {children}
      </body>
    </html>
  );
}