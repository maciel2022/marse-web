"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const galleryItems = [
  { title: "La Campagnola", image: "/images/gallery/la_campagnola.png" },
  { title: "Tanques de cerveza", image: "/images/gallery/tanques_cerveza.png" },
  {
    title: "Manifold y canerias",
    image: "/images/gallery/mainfolds.png",
  },
];

function GalleryCard({ item, index }: { item: (typeof galleryItems)[number]; index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({
    clientX,
    clientY,
    currentTarget,
  }: React.MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const rotateX = useTransform(mouseY, [0, 300], [8, -8]);
  const rotateY = useTransform(mouseX, [0, 350], [-8, 8]);

  const springConfig = { stiffness: 300, damping: 20 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const glowX = useTransform(mouseX, [0, 350], [0, 100]);
  const glowY = useTransform(mouseY, [0, 300], [0, 100]);
  const glowOpacity = useTransform(mouseX, [0, 350], [0, 0.4]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          mouseX.set(0);
          mouseY.set(0);
        }}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#2a2a4a] shadow-lg transition-shadow duration-300 hover:shadow-2xl cursor-pointer"
      >
        {/* Grid texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] z-[1]" />

        {/* Glow effect */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 z-[2]"
          style={{
            opacity: glowOpacity,
            background: `radial-gradient(150px at ${glowX}% ${glowY}%, #F26B2B, transparent 50%)`,
          }}
        />

        {item.image && (
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-[3] flex items-end justify-center pb-6">
          <span
            style={{ transform: "translateZ(30px)" }}
            className="text-white font-barlow-condensed font-bold text-xl drop-shadow-lg"
          >
            {item.title}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GalleryPreview() {
  return (
    <section id="galeria" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-marse-primary font-barlow-condensed font-semibold text-sm uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="font-barlow-condensed font-bold text-3xl md:text-4xl text-white mt-2 mb-4">
            Nuestros Trabajos
          </h2>
          <p className="text-gray-400">Galeria de fotos</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10" style={{ perspective: "1000px" }}>
          {galleryItems.map((item, index) => (
            <GalleryCard key={item.title} item={item} index={index} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/galeria">
            <Button
              size="lg"
              className="font-barlow-condensed"
            >
              Ver toda la galeria
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
