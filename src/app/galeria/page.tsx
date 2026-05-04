import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GalleryPage from "@/components/sections/GalleryPage";

export const metadata: Metadata = {
  title: "Galeria | MARSE",
  description:
    "Galeria de trabajos realizados por MARSE. Industria cervecera, metalurgica, ensamblaje, fabricacion y recuperacion de piezas.",
};

export default function Galeria() {
  return (
    <>
      <Navbar />
      <main className="bg-gradient-to-b from-[#1A1A2E] via-[#3a3a60] to-[#555580] min-h-screen pt-28 pb-20">
        <Suspense>
          <GalleryPage />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
