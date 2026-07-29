import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const title = "ArdaBuggyTour | Passeios de Buggy em Castelo de Paiva";
const description =
  "Passeios guiados de buggy 4x4 entre o Rio Arda, a serra e o Douro. Aventura off-road em Castelo de Paiva desde 95 €.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "passeios de buggy",
    "Castelo de Paiva",
    "Rio Arda",
    "buggy 4x4",
    "aventura Douro",
    "off-road Portugal",
  ],
  openGraph: {
    title: "ArdaBuggyTour — A natureza não tem travões",
    description,
    type: "website",
    locale: "pt_PT",
    alternateLocale: "en_GB",
    url: siteUrl,
    images: [
      {
        url: `${siteUrl}/og.png`,
        width: 1200,
        height: 630,
        alt: "ArdaBuggyTour — A natureza não tem travões",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArdaBuggyTour — A natureza não tem travões",
    description: "Aventura off-road em Castelo de Paiva.",
    images: [`${siteUrl}/og.png`],
  },
  icons: {
    icon: `${basePath}/images/logo.png`,
    shortcut: `${basePath}/images/logo.png`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
