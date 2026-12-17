import type { Metadata } from "next";
import { Nunito, Fredoka } from "next/font/google";
import "./globals.css";
import { producto } from "@/content/producto";
import { AgenteVoz } from "@/components/AgenteVoz";

// Títulos: Fredoka (redondita y divertida).
const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// Textos: Nunito (suave y fácil de leer).
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: producto.nombre,
  description: producto.miniTexto,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${nunito.variable} ${fredoka.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <AgenteVoz />
      </body>
    </html>
  );
}
