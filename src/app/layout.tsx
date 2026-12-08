import "./globals.css";
import BackToTop from '@/components/BackToTop';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from "next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        {children}
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  metadataBase: new URL("https://bartportfolio.vercel.app"),
  title: "Jérémie Baruti | Développeur Full-Stack junior à Kinshasa",
  description: "Jérémie Baruti, développeur web full-stack junior à Kinshasa (RDC) : applications web et desktop avec PHP/Laravel, React/Next.js et Tailwind CSS. Découvrez mes projets, compétences et expériences.",
  keywords: ["Jérémie Baruti", "développeur full-stack", "Kinshasa", "RDC", "Laravel", "React", "Next.js", "portfolio"],
  alternates: { canonical: "/" },
  // Aperçu lors d'un partage sur WhatsApp, LinkedIn, Facebook…
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "Jérémie Baruti | Portfolio",
    title: "Jérémie Baruti | Portfolio",
    description: "Développeur web full-stack junior à Kinshasa. Découvrez mes projets et réalisations.",
    images: [{ url: "/images/jeremie_baruti.webp", alt: "Jérémie Baruti" }],
  },
};