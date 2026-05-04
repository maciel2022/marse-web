"use client";

import { LogoMarquee } from "@/components/ui/logo-marquee";

const vendors = [
  { name: "Fernet Branca", src: "/images/vendors/fernetBranca_logo.png" },
  { name: "Havanna", src: "/images/vendors/havanna_logo.png" },
  { name: "La Campagnola", src: "/images/vendors/laCampagnola_logo.png" },
  { name: "Pepsico", src: "/images/vendors/pepsico_logo.png" },
  { name: "Toledo", src: "/images/vendors/toledo_logo.png" },
  { name: "Pharmamerican", src: "/images/vendors/pharmamerican_logo.png" },
  { name: "Tecsolpar", src: "/images/vendors/tecsolpar_logo.png" },
];

export default function Vendors() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-marse-primary font-barlow-condensed font-semibold text-sm uppercase tracking-wider">
            Confianza
          </span>
          <h2 className="font-barlow-condensed font-bold text-3xl md:text-4xl text-white mt-2 mb-4">
            Nuestros Clientes
          </h2>
        </div>
      </div>

      <LogoMarquee items={vendors} duration={30} direction="left" />
    </section>
  );
}
