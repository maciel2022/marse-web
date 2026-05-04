import type { Metadata } from "next";
import { Nunito, Rubik, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
});

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-barlow-condensed",
});

export const metadata: Metadata = {
  title: "MARSE | Soluciones Metalurgicas Creativas e Innovadoras",
  description:
    "Empresa metalurgica en Mar del Plata. Industria cervecera, ensamblaje de maquinarias, fabricacion y recuperacion de piezas.",
  keywords:
    "metalurgica, Mar del Plata, soldadura, ensamblaje, maquinarias, industria cervecera",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${nunito.variable} ${rubik.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        {/* Futuro: Bot de atencion al cliente */}
        {/* <ChatWidget /> */}
      </body>
    </html>
  );
}
