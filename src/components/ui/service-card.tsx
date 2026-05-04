"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

import Image from "next/image";

interface ServiceCardProps {
  title: string;
  iconSrc: string;
  href: string;
  buttonLabel?: string;
  className?: string;
}

export const ServiceCard = React.forwardRef<HTMLDivElement, ServiceCardProps>(
  ({ className, title, iconSrc, href, buttonLabel }, ref) => {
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
        ref={ref}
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
        className={`group relative h-[280px] w-full rounded-2xl bg-[#2a2a4a] shadow-lg transition-shadow duration-300 hover:shadow-2xl overflow-hidden ${className ?? ""}`}
      >
        {/* Grid texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Glow effect */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0"
          style={{
            opacity: glowOpacity,
            background: `radial-gradient(100px at ${glowX}% ${glowY}%, #F26B2B, transparent 50%)`,
          }}
        />

        <div
          style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
          className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center"
        >
          {/* Icon */}
          <motion.div
            style={{ transform: "translateZ(40px)" }}
            className="w-20 h-20 rounded-full bg-white/60 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-marse-primary group-hover:shadow-[0_0_20px_rgba(242,107,43,0.5)]"
          >
            <Image
              src={iconSrc}
              alt={title}
              width={48}
              height={48}
              style={{ width: "auto", height: "auto" }}
            />
          </motion.div>

          {/* Title */}
          <h3
            style={{ transform: "translateZ(30px)" }}
            className="font-barlow-condensed font-bold text-lg text-white mb-5"
          >
            {title}
          </h3>

          {/* Button */}
          <a
            href={href}
            style={{ transform: "translateZ(30px)" }}
            className="inline-block px-5 py-2 rounded-lg bg-marse-primary/10 border border-marse-primary/40 text-marse-primary font-barlow-condensed font-medium text-sm uppercase transition-all duration-300 hover:bg-marse-primary hover:text-white hover:border-marse-primary hover:shadow-[0_0_20px_rgba(242,107,43,0.4)]"
          >
            {buttonLabel ?? "Ver trabajos"}
          </a>
        </div>
      </motion.div>
    );
  }
);

ServiceCard.displayName = "ServiceCard";

