import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FamilyProvider } from "@/context/FamilyContext";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Núcleo Familiar — OS de Crianza y Bienestar",
  description:
    "Sistema Operativo de Crianza, Desarrollo Personal y Bienestar Animal basado en evidencia científica para Andrés y Viviana.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Núcleo Familiar",
  },
};

export const viewport: Viewport = {
  themeColor: "#3E6B5C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="font-sans antialiased bg-[#FAF8F5] text-[#1F2A24] selection:bg-[#3E6B5C]/20">
        <FamilyProvider>
          <AppShell>{children}</AppShell>
        </FamilyProvider>
      </body>
    </html>
  );
}
