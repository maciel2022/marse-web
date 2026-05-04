"use client";

import { Phone, Mail, MapPin } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-marse-dark text-white text-sm py-2 hidden md:block">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <a
            href="tel:2236178972"
            className="flex items-center gap-2 hover:text-marse-primary transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>223 6178972</span>
          </a>
          <a
            href="mailto:info@marse.com.ar"
            className="flex items-center gap-2 hover:text-marse-primary transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>info@marse.com.ar</span>
          </a>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5" />
          <span>Republica de Cuba 450, Mar del Plata, Bs As.</span>
        </div>
      </div>
    </div>
  );
}
