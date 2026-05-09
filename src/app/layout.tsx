import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../global.css";

export const metadata: Metadata = {
  title: "Zynk",
  description: "Plataforma de competicao e recompensa baseada em desempenho."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
