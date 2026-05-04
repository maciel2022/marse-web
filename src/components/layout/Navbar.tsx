"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { KineticNavigation } from "@/components/ui/kinetic-navigation";

const navLinks = [
  { label: "Inicio", href: "/#hero" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Galeria", href: "/galeria" },
  { label: "Contacto", href: "/#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 md:py-0 ${
        scrolled
          ? "bg-marse-dark/95 backdrop-blur-sm shadow-md md:py-2"
          : "bg-transparent md:py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/#hero" className="flex items-center">
          <Image
            src="/logo/logo_MARSE.png"
            alt="MARSE"
            width={120}
            height={36}
            style={{ width: "auto", height: "auto" }}
            priority
          />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-barlow-condensed tracking-tight font-semibold uppercase text-white transition-colors hover:text-marse-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Desktop */}
        <a href="/#contacto" className="hidden md:block">
          <Button className="font-barlow-condensed tracking-tight uppercase">
            Solicitar presupuesto
          </Button>
        </a>

        {/* Mobile Menu - Kinetic Navigation */}
        <div className="md:hidden">
          <KineticNavigation links={navLinks} />
        </div>
      </div>
    </nav>
  );
}
