import type { Metadata } from "next";
import { Inter_Tight, Newsreader } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { LightboxProvider } from "@/components/Interactive";
import { owner } from "@/content/site";
import "./globals.css";

const sans = Inter_Tight({
  variable: "--font-sans-face",
  subsets: ["latin"],
});

const display = Newsreader({
  variable: "--font-display-face",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: `Portafolio profesional | ${owner.short}`,
  description: `Portafolio profesional de ${owner.name}, ${owner.career}, ${owner.university}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${sans.variable} ${display.variable} antialiased`}>
      <body className="min-h-full">
        <LightboxProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </LightboxProvider>
      </body>
    </html>
  );
}
