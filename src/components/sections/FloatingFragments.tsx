
"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const COLORS = [
  "#3987FF",
  "#70AEFF",
  "#A8D3FF",
  "#DCEBFF",
  "#FFFFFF",
  "#54D6FF",
];

const SYMBOLS = ["✦", "✧", "+", "×", "⋆", "·", "◆", "∗"];

type Fragment = {
  id: number;
  x: number;
  y: number;
  size: number;
  depth: number;
  rotation: number;
  color: string;
  opacity: number;
  duration: number;
  delay: number;
  shape: number;
  symbol: string;
};

export default function FloatingFragments() {
  const reducedMotion = useReducedMotion();

  const fragments = useMemo(() => {
    return Array.from({ length: 120 }, (_, i): Fragment => {
      // Organic spatial distribution
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * 43;

      return {
        id: i,
        x: 50 + Math.cos(angle) * radius,
        y: 48 + Math.sin(angle) * radius * 0.95,
        size: 5 + Math.random() * 19,
        depth: Math.random(),
        rotation: Math.random() * 360,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        opacity: 0.2 + Math.random() * 0.8,
        duration: 4 + Math.random() * 9,
        delay: Math.random() * 6,
        shape: Math.floor(Math.random() * 6),
        symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      };
    });
  }, []);

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[600px]"
      role="img"
      aria-label="Floating abstract geometric fragments"
    >
      {/* Ambient atmosphere */}
      <div
        className="pointer-events-none absolute inset-[12%]
        rounded-full bg-accent/10 blur-[85px]
        dark:bg-accent/20"
      />

      {/* Secondary glow */}
      <div
        className="absolute left-[30%] top-[30%]
        h-[35%] w-[35%] rounded-full
        bg-sky-400/10 blur-[65px]"
      />

      {/* Spatial fragments */}
      <div
        className="absolute inset-0"
        style={{ perspective: "900px" }}
      >
        {fragments.map((f) => (
          <motion.div
            key={f.id}
            className="absolute flex items-center justify-center
            select-none"
            style={{
              left: `${f.x}%`,
              top: `${f.y}%`,
              width: f.size,
              height: f.size,
              color: f.color,
              opacity: f.opacity,
              fontSize: f.size,
              transformStyle: "preserve-3d",
              filter: `drop-shadow(0 0 ${f.depth * 9}px ${f.color})`,
            }}
            animate={
              reducedMotion
                ? undefined
                : {
                    x: [
                      0,
                      Math.sin(f.id * 2) * 18,
                      Math.cos(f.id) * 12,
                      0,
                    ],
                    y: [0, -20 - f.depth * 20, 12, 0],
                    rotate: [
                      f.rotation,
                      f.rotation + 90,
                      f.rotation + 180,
                      f.rotation + 360,
                    ],
                    scale: [1, 1.15, 0.85, 1],
                    opacity: [
                      f.opacity * 0.55,
                      f.opacity,
                      f.opacity * 0.7,
                      f.opacity,
                    ],
                  }
            }
            transition={{
              duration: f.duration,
              delay: f.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {f.shape === 0 && (
              <div
                className="h-full w-full rotate-45"
                style={{
                  background: f.color,
                  opacity: 0.65,
                  boxShadow: `0 0 15px ${f.color}70`,
                }}
              />
            )}

            {f.shape === 1 && (
              <div
                className="h-full w-full"
                style={{
                  background: f.color,
                  clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                  opacity: 0.75,
                }}
              />
            )}

            {f.shape === 2 && (
              <div
                className="h-full w-full rounded-full"
                style={{
                  background: f.color,
                  boxShadow: `0 0 12px ${f.color}`,
                }}
              />
            )}

            {f.shape === 3 && (
              <div
                className="h-[2px] w-full"
                style={{
                  background: f.color,
                  boxShadow: `0 0 8px ${f.color}`,
                }}
              />
            )}

            {f.shape === 4 && (
              <div
                className="h-full w-full border"
                style={{
                  borderColor: f.color,
                  transform: "rotate(45deg)",
                  boxShadow: `0 0 8px ${f.color}60`,
                }}
              />
            )}

            {f.shape === 5 && (
              <span
                style={{
                  color: f.color,
                  textShadow: `0 0 12px ${f.color}`,
                }}
              >
                {f.symbol}
              </span>
            )}
          </motion.div>
        ))}
      </div>

      {/* Central floating geometric structure */}
      <motion.div
        className="absolute left-1/2 top-1/2
        h-[100px] w-[100px]"
        style={{
          x: "-50%",
          y: "-50%",
          transformStyle: "preserve-3d",
        }}
        animate={
          reducedMotion
            ? undefined
            : {
                rotate: [0, 90, 180, 270, 360],
                y: ["-50%", "calc(-50% - 12px)", "-50%"],
              }
        }
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div
          className="absolute inset-0 rotate-45
          border border-[#3987FF]/60
          bg-[#3987FF]/5 backdrop-blur-sm"
          style={{
            boxShadow: "0 0 45px #3987FF25",
          }}
        />

        <div
          className="absolute inset-[22%]
          border border-sky-200/60
          rotate-12"
        />

        <div
          className="absolute inset-[38%]
          rounded-full bg-[#3987FF]/60
          blur-md"
        />
      </motion.div>
    </div>
  );
}
