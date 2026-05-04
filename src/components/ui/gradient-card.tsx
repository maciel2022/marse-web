"use client";

import React from "react";

interface GradientCardProps {
  children: React.ReactNode;
  gradientFrom?: string;
  gradientTo?: string;
}

export function GradientCard({
  children,
  gradientFrom = "#F26B2B",
  gradientTo = "#D4571A",
}: GradientCardProps) {
  return (
    <>
      <div className="group relative w-full h-full min-h-[280px] transition-all duration-500">
        {/* Skewed gradient panels */}
        <span
          className="absolute top-0 left-[30px] w-1/2 h-full rounded-xl transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[10px] group-hover:w-[calc(100%-50px)]"
          style={{
            background: `linear-gradient(315deg, ${gradientFrom}, ${gradientTo})`,
          }}
        />
        <span
          className="absolute top-0 left-[30px] w-1/2 h-full rounded-xl transform skew-x-[15deg] blur-[30px] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[10px] group-hover:w-[calc(100%-50px)]"
          style={{
            background: `linear-gradient(315deg, ${gradientFrom}, ${gradientTo})`,
          }}
        />

        {/* Animated blurs */}
        <span className="pointer-events-none absolute inset-0 z-10">
          <span className="absolute top-0 left-0 w-0 h-0 rounded-xl opacity-0 bg-white/10 backdrop-blur-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-500 group-hover:top-[-30px] group-hover:left-[30px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-100 animate-[blob_2s_ease-in-out_infinite]" />
          <span className="absolute bottom-0 right-0 w-0 h-0 rounded-xl opacity-0 bg-white/10 backdrop-blur-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-500 group-hover:bottom-[-30px] group-hover:right-[30px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-100 animate-[blob_2s_ease-in-out_infinite_-1s]" />
        </span>

        {/* Content */}
        <div className="relative z-20 left-0 h-full p-6 bg-white/5 backdrop-blur-[10px] shadow-lg rounded-xl text-white transition-all duration-500 group-hover:left-[-15px] group-hover:p-8">
          {children}
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translateY(10px); }
          50% { transform: translate(-10px); }
        }
      `}</style>
    </>
  );
}

