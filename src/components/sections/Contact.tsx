"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contacto" className="py-20 bg-marse-dark text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-marse-primary font-barlow-condensed font-semibold text-sm uppercase tracking-wider">
            Escribinos
          </span>
          <h2 className="font-barlow-condensed font-bold text-3xl md:text-4xl text-white mt-2 mb-4">
            Contacto
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Si tiene alguna consulta, no dude en contactarnos
          </p>
        </div>

        {/* Datos de contacto - horizontal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 mb-12"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-marse-primary/20 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-marse-primary" />
            </div>
            <div>
              <h4 className="font-barlow-condensed font-semibold text-sm">Telefono</h4>
              <a
                href="tel:2236178972"
                className="text-gray-400 hover:text-marse-primary transition-colors text-sm"
              >
                223 6178972
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-marse-primary/20 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-marse-primary" />
            </div>
            <div>
              <h4 className="font-barlow-condensed font-semibold text-sm">Email</h4>
              <a
                href="mailto:info@marse.com.ar"
                className="text-gray-400 hover:text-marse-primary transition-colors text-sm"
              >
                info@marse.com.ar
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-marse-primary/20 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-marse-primary" />
            </div>
            <div>
              <h4 className="font-barlow-condensed font-semibold text-sm">Direccion</h4>
              <p className="text-gray-400 text-sm">
                Republica de Cuba 450, Mar del Plata, Bs As.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Formulario + Mapa lado a lado */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-full"
          >
            <form className="space-y-4 h-full flex flex-col">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  placeholder="Nombre / Empresa"
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
                <Input
                  type="email"
                  placeholder="Email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
              </div>
              <Input
                placeholder="Asunto"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
              <Textarea
                placeholder="Mensaje"
                rows={5}
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 resize-none flex-1"
              />
              <Button
                type="submit"
                size="lg"
                className="w-full font-barlow-condensed"
              >
                Enviar mensaje
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden h-full min-h-[300px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3143.4026945268674!2d-57.59006091538902!3d-38.01439049953907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584dec4ef81b89f%3A0x9b062e1a79bd71ed!2sRep%C3%BAblica%20de%20Cuba%20450%2C%20B7600%20Mar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1777407847947!5m2!1ses!2sar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación MARSE"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
