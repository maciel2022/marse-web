"use client";

import { motion } from "framer-motion";
import { ServiceCard } from "@/components/ui/service-card";

const services = [
  {
    title: "Industria Cervecera",
    icon: "/icons/tanque.png",
    slug: "industria-cervecera",
  },
  {
    title: "Metalurgica",
    icon: "/icons/mascara-de-soldadura.png",
    slug: "metalurgica",
  },
  {
    title: "Ensamblaje de maquinarias",
    icon: "/icons/transportador.png",
    slug: "ensamblaje",
  },
  {
    title: "Recuperacion de piezas",
    icon: "/icons/descompostura.png",
    slug: "recuperacion",
  },
  {
    title: "Fabricacion de piezas",
    icon: "/icons/maquina-del-torno-3.png",
    slug: "fabricacion",
  },
  {
    title: "Presupuestos a medida",
    icon: "/icons/presupuesto.png",
    slug: "presupuestos",
    buttonLabel: "Solicitar presupuesto",
    buttonHref: "/#contacto",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-marse-primary font-barlow-condensed font-semibold text-sm uppercase tracking-wider">
            Lo que hacemos
          </span>
          <h2 className="font-barlow-condensed font-bold text-3xl md:text-4xl text-white mt-2 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Nucleando expertos en cada industria
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: "1000px" }}>
          {services.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ServiceCard
                title={service.title}
                iconSrc={service.icon}
                href={service.buttonHref ?? `/galeria?filtro=${service.slug}`}
                buttonLabel={service.buttonLabel}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
