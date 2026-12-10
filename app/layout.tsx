import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Léo Leconte - CV",
  description: "CV de Léo Leconte, étudiant en BUT informatique",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="fr">
      <body>{children}</body>
      </html>
  );
}