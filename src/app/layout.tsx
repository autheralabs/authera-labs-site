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
  title:
    "Authera Labs | Governança de IA, cibersegurança e assinatura pós-quântica",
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
    images: [
      {
        url: "/og-image.jpg.jpeg",
        width: 1200,
        height: 630,
        alt: "Authera Labs — Identity, verified.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Authera Labs | Identity, verified.",
    description:
      "Proteja dados sensíveis no uso corporativo de IA, monitore riscos ativos e assine documentos com criptografia pós-quântica.",
    images: ["/og-image.jpg.jpeg"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AUTHERA LABS INOVA SIMPLES",
  alternateName: "Authera Labs",
  url: "https://autheralabs.com.br",
  logo: "https://autheralabs.com.br/og-image.jpg.jpeg",
  taxID: "66.419.793/0001-96",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Rua Dr. Ricardo Benetton Martins, 1.000 — Prédio 16, Parque II do Polo de Alta Tecnologia (Bosque das Palmeiras)",
    addressLocality: "Campinas",
    addressRegion: "SP",
    postalCode: "13086-510",
    addressCountry: "BR",
  },
  sameAs: [
    "https://www.linkedin.com/company/147111719/",
    "https://github.com/autheralabs/authera-labs-site",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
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