import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ELIXIR MARKET | Tout au même endroit",
  description: "Découvrez les produits proposés par les boutiques partenaires d'ELIXIR MARKET."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
