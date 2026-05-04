"use client";

import { motion } from "framer-motion";
import { UserCheck, Wrench, Cog, PhoneCall } from "lucide-react";
import { GradientCard } from "@/components/ui/gradient-card";

const features = [
  {
    icon: UserCheck,
    title: "Atencion personalizada",
    description:
      "Cada proyecto recibe un trato unico, adaptado a las necesidades especificas de nuestros clientes.",
    gradientFrom: "#F26B2B",
    gradientTo: "#FF9500",
  },
  {
    icon: Wrench,
    title: "Trabajos a medida",
    description:
      "Diseñamos y fabricamos soluciones personalizadas para cada requerimiento industrial.",
    gradientFrom: "#D4571A",
    gradientTo: "#1A1A2E",
  },
  {
    icon: Cog,
    title: "Ensamblaje de maquinarias",
    description:
      "Expertos en ensamblaje y puesta en marcha de maquinarias industriales de todo tipo.",
    gradientFrom: "#FF9500",
    gradientTo: "#D4571A",
  },
  {
    icon: PhoneCall,
    title: "Atencion inmediata",
    description:
      "Respuesta rapida y eficiente ante cualquier consulta o emergencia industrial.",
    gradientFrom: "#1A1A2E",
    gradientTo: "#FF6A00",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-marse-primary font-barlow-condensed font-semibold text-sm uppercase tracking-wider">
            Nuestras ventajas
          </span>
          <h2 className="font-barlow-condensed font-bold text-3xl md:text-4xl text-white mt-2 mb-4">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Estamos aqui para mejorar la eficiencia de su negocio
            exponencialmente
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GradientCard
                gradientFrom={feature.gradientFrom}
                gradientTo={feature.gradientTo}
              >
                <div className="flex flex-col items-start h-full">
                  <div className="w-14 h-14 rounded-xl bg-white/60 flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-marse-primary" />
                  </div>
                  <h3 className="font-barlow-condensed font-bold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
