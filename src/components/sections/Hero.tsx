"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

import { MeshGradient } from "@paper-design/shaders-react";
import LightningText from "@/components/ui/lightning-text";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      */}
      <MeshGradient
        className="absolute inset-0 w-full h-full"
        colors={[
          "rgba(15, 15, 26, 0)",
          "rgba(242, 107, 43, 0.8)",
          "rgba(255, 106, 0, 0.7)",
          "rgba(212, 87, 26, 0.6)",
        ]}
        speed={0.3}
        webGlContextAttributes={{ alpha: true }}
      />
      <div className="absolute inset-0 bg-marse-dark/65" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/logo/logo_MARSE.png"
            alt="MARSE"
            width={300}
            height={90}
            style={{ width: "auto", height: "auto" }}
            priority
            className="mx-auto mb-6"
          />
          <div className="relative w-full max-w-3xl mx-auto h-32 md:h-32 mb-8 mix-blend-screen">
            <LightningText
              text="Soluciones Creativas e Innovadoras"
              color="#F26B2B"
              className="w-full h-full"
            />
          </div>
          
          <a href="/#contacto">
            <Button
              size="lg"
              className="bg-marse-primary hover:bg-marse-primary-dark text-white font-barlow-condensed tracking-tight uppercase text-lg px-8 py-6 [text-shadow:-2px_2px_0px_#000]"
            >
              Solicitar presupuesto
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
