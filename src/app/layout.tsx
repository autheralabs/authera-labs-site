import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://autheralabs.com.br"),
  title: "Authera Labs | Governança de IA, cibersegurança e assinatura pós-quântica",
  description:
    "Governança corporativa de Inteligência Artificial (AI Gateway), defesa contínua (CyberGuard) e assinatura digital pós-quântica (Authera Sign) para empresas.",
  alternates: {
    canonical: "https://autheralabs.com.br",
  },
  openGraph: {
    title: "Authera Labs | Identity, verified.",
    description:
      "Proteja dados sensíveis no uso corporativo de IA, monitore riscos ativos e assine documentos com criptografia pós-quântica.",
    url: "https://autheralabs.com.br",
    siteName: "Authera Labs",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} font-sans bg-white text-slate-900 antialiased`}
      >
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Ir para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}