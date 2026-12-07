import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";
import "./portal-reference.css";
import "./monitor.css";
import "./home-reference.css";

export const metadata: Metadata = { title: "InfoDengue — Centro de Salud de Pimentel", description: "Información y orientación sobre prevención del dengue en Pimentel." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
