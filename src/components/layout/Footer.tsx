"use client";

import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { label: "Inicio", href: "/#hero" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Galeria", href: "/galeria" },
  { label: "Contacto", href: "/#contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-marse-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contacto */}
          <div>
            <h3 className="font-barlow-condensed font-bold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-marse-primary shrink-0" />
                Republica de Cuba 450, Mar del Plata, Bs As.
              </li>
              <li>
                <a
                  href="mailto:info@marse.com.ar"
                  className="flex items-center gap-2 hover:text-marse-primary transition-colors"
                >
                  <Mail className="w-4 h-4 text-marse-primary shrink-0" />
                  info@marse.com.ar
                </a>
              </li>
              <li>
                <a
                  href="tel:2236178972"
                  className="flex items-center gap-2 hover:text-marse-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-marse-primary shrink-0" />
                  223 6178972
                </a>
              </li>
            </ul>
          </div>

          {/* Navegacion */}
          <div>
            <h3 className="font-barlow-condensed font-bold text-lg mb-4">Navegacion</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-marse-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Logo */}
          <div className="flex flex-col items-center">
            <Image
              src="/logo/logo_MARSE.png"
              alt="MARSE"
              width={180}
              height={54}
              style={{ width: "auto", height: "auto" }}
            />
            <p className="text-sm text-gray-400 mt-4 text-center">
              Soluciones Creativas e Innovadoras
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-marse-dark-deeper">
        <Separator className="bg-white/10" />
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-xs text-gray-500">
            MARSE. Todos los Derechos Reservados. Desarrollado por{" "}
            <span className="text-marse-primary font-medium">HOTCHILLIDEVS</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
