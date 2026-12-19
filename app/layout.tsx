import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Delta X | Centro de Explicação", description: "O conhecimento transforma o futuro. Explicações do Ensino Primário ao II Ciclo em Seta Nova, Benguela." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-AO"><body>{children}</body></html>; }
