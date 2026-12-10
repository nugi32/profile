
"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const SYMBOLS = ["✦", "+", "·", "✧", "×", "◆", "✳", "⋆", "∘", "∗"];

const COLORS = [
  "#3987FF",
  "#70AEFF",
  "#A8D3FF",
  "#E5F2FF",
  "#FFFFFF",
  "#54D6FF",
  "#B5C8FF",
];

interface Particle {
  id: number;
  x: number;
  y: number;
  symbol: string;
  color: string;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

export default function ChristmasTree() {
  const reducedMotion = useReducedMotion();

  const particles = useMemo<Particle[]>(() => {
    const result: Particle[] = [];

    // Tree particles
    for (let i = 0; i < 180; i++) {
      const y = Math.random() * 78;
      const spread = (y / 78) * 42;
      const x = 50 + (Math.random() * 2 - 1) * spread;

      result.push({
        id: i,
        x,
        y: y + 9,
        symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 7 + Math.random() * 12,
        opacity: 0.25 + Math.random() * 0.75,
        duration: 1.5 + Math.random() * 4,
        delay: Math.random() * 5,
      });
    }

    // Small ambient particles
    for (let i = 0; i < 24; i++) {
      result.push({
        id: 180 + i,
        x: 10 + Math.random() * 80,
        y: 5 + Math.random() * 85,
        symbol: "·",
        color: "#3987FF",
        size: 5 + Math.random() * 8,
        opacity: 0.15 + Math.random() * 0.3,
        duration: 3 + Math.random() * 4,
        delay: Math.random() * 5,
      });
    }

    return result;
  }, []);

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[600px] overflow-visible"
      role="img"
      aria-label="An animated Christmas tree made of glowing geometric symbols"
    >
      {/* Atmospheric glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[65%] w-[65%]
          -translate-x-1/2 -translate-y-1/2 rounded-full
          bg-accent/10 blur-[80px] dark:bg-accent/20"
      />

      {/* Tree star */}
      <motion.div
        className="absolute left-1/2 top-[5%] z-10
          -translate-x-1/2 text-3xl text-[#A8D3FF]
          drop-shadow-[0_0_15px_#3987FF]"
        animate={
          reducedMotion
            ? undefined
            : {
                opacity: [0.5, 1, 0.6],
                scale: [0.9, 1.15, 0.9],
              }
        }
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ✦
      </motion.div>

      {/* Symbol particles */}
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          aria-hidden="true"
          className="absolute select-none font-mono"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            color: particle.color,
            fontSize: particle.size,
            opacity: particle.opacity,
            textShadow: `0 0 ${particle.size}px ${particle.color}`,
          }}
          animate={
            reducedMotion
              ? undefined
              : {
                  opacity: [
                    particle.opacity * 0.35,
                    particle.opacity,
                    particle.opacity * 0.5,
                    particle.opacity,
                  ],
                  scale: [0.8, 1.2, 0.9, 1],
                  rotate: [0, 15, -10, 0],
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {particle.symbol}
        </motion.span>
      ))}

      {/* Tree trunk */}
      <div
        className="absolute bottom-[5%] left-1/2
          h-[9%] w-[7%] -translate-x-1/2
          rounded-sm bg-gradient-to-b
          from-[#3987FF]/70 to-[#1B4D91]/30
          blur-[1px]"
      />

      {/* Ground glow */}
      <div
        className="absolute bottom-[4%] left-1/2
          h-[2px] w-[40%] -translate-x-1/2
          rounded-full bg-accent/50 blur-md"
      />
    </div>
  );
}
