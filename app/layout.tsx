import type { Metadata, Viewport } from "next";
import { Figtree, Gloock } from "next/font/google";
import Script from "next/script";
import { LangProvider } from "./lang";
import { RevealObserver } from "./reveal";
import "./globals.css";

// Titoli in un serif caldo e disegnato, testo in un sans leggibile al telefono
const gloock = Gloock({ variable: "--font-gloock", subsets: ["latin"], weight: "400" });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Samarcanda · Ristorante, pizzeria e lounge bar a Case Nuove, vicino a Malpensa",
  description:
    "Pizza, carne e pesce in via Gustavo Moreno 25 a Case Nuove (Somma Lombardo), a pochi minuti a piedi dagli hotel di Malpensa. Prenota un tavolo online. Italian restaurant near Malpensa airport.",
  // Anteprima per il titolare: non deve finire nei motori di ricerca.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#2A170D",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" suppressHydrationWarning className={`${gloock.variable} ${figtree.variable} antialiased`}>
      <body>
        <Script id="js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js')"}
        </Script>
        <LangProvider>{children}</LangProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
