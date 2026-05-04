"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface LogoItem {
  name: string;
  src: string;
}

interface LogoMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  items: LogoItem[];
  duration?: number;
  direction?: "left" | "right";
}

export const LogoMarquee = React.forwardRef<HTMLDivElement, LogoMarqueeProps>(
  (
    {
      className,
      items,
      duration = 25,
      direction = "left",
      ...props
    },
    ref
  ) => {
    const isLeft = direction === "left";
    const id = React.useId().replace(/:/g, "");

    return (
      <div
        ref={ref}
        className={cn("relative w-full overflow-hidden py-6", className)}
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
        {...props}
      >
        <style>{`
          @keyframes marquee-${id} {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
        <div
          className="flex whitespace-nowrap"
          style={{
            animation: `marquee-${id} ${duration}s linear infinite`,
            animationDirection: isLeft ? "normal" : "reverse",
          }}
        >
          {[0, 1].map((setIndex) => (
            <div key={setIndex} className="flex items-center shrink-0">
              {items.map((item) => (
                <div
                  key={`${setIndex}-${item.name}`}
                  className="mx-8 flex items-center justify-center w-[140px] h-[80px] rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 p-4 transition-all duration-300 hover:bg-white/20 hover:border-marse-primary/30"
                >
                  <Image
                    src={item.src}
                    alt={item.name}
                    width={120}
                    height={60}
                    style={{
                      width: "auto",
                      height: "auto",
                      maxHeight: "50px",
                    }}
                    className="object-contain opacity-70 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }
);

LogoMarquee.displayName = "LogoMarquee";

export default LogoMarquee;
