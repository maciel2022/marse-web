"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CircularCarousel } from "@/components/ui/circular-carousel";
import { Phone, Users, ShieldCheck, FileText } from "lucide-react";

const highlights = [
  { icon: Users, label: "Atencion personalizada" },
  { icon: ShieldCheck, label: "Staff profesional" },
  { icon: FileText, label: "Garantia asegurada" },
  { icon: Phone, label: "Presupuestos a medida" },
];

const carouselItems = [
  {
    src: "/images/about/carousel1.png",
    caption:
      "Hace años nació MARSE con una idea clara: transformar el metal en soluciones reales para la industria, el comercio y la producción. Desde sus comienzos, la empresa construyó su camino con trabajo constante, compromiso y una visión basada en la calidad. Cada reparación realizada, cada pieza recuperada y cada proyecto entregado fue consolidando una trayectoria marcada por la confianza de sus clientes y la excelencia en cada detalle.",
  },
  {
    src: "/images/about/carousel2.png",
    caption:
      "Con el paso del tiempo, MARSE se convirtió en sinónimo de capacidad técnica y profesionalismo. Su equipo de especialistas trabaja con tecnología, conocimiento y experiencia para brindar soluciones a medida: fabricación de maquinarias, estructuras metálicas, trabajos en acero inoxidable, reconstrucción de componentes mecánicos y desarrollo de piezas nuevas según necesidad. Cada desafío es asumido con precisión, creatividad y la solidez que solo los años de oficio pueden ofrecer.",
  },
  {
    src: "/images/about/carousel3.png",
    caption:
      "Hoy, MARSE continúa evolucionando en un mundo en constante cambio, manteniendo intactos los valores que la hicieron crecer: responsabilidad, seriedad y pasión por lo que hace. Más que una metalúrgica, es un aliado estratégico para quienes necesitan respuestas confiables, soluciones duraderas y un equipo preparado para convertir ideas en realidad. Su historia sigue escribiéndose junto a cada cliente, proyecto y nuevo desafío.",
  },
];

export default function AboutUs() {
  return (
    <section id="nosotros" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-marse-primary font-barlow-condensed font-semibold text-sm uppercase tracking-wider">
            Acerca de nosotros
          </span>
          <h2 className="font-barlow-condensed font-bold text-3xl md:text-4xl text-white mt-2 mb-4">
            Nuestra Historia
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Soluciones metalurgicas a medida con años de experiencia. En MARSE
            nos especializamos en brindar servicios de alta calidad para la
            industria, con un equipo profesional comprometido con la excelencia.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <CircularCarousel
            items={carouselItems}
            autoplay
            colors={{
              label: "#ffffff",
              sublabel: "#9ca3af",
              caption: "#d1d5db",
              arrowBackground: "#1A1A2E",
              arrowForeground: "#f1f1f7",
              arrowHoverBackground: "#F26B2B",
            }}
            fontSizes={{
              label: "1.5rem",
              caption: "1rem",
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-3xl mx-auto">
            {highlights.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-marse-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-marse-primary" />
                </div>
                <span className="text-sm font-medium text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4">
            <a href="/#contacto">
              <Button className="font-barlow-condensed">
                Solicitar presupuesto
              </Button>
            </a>
            <a
              href="tel:2236178972"
              className="flex items-center gap-2 text-gray-300 hover:text-marse-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium text-sm">223 6178972</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
