"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { SpatialObject } from "./SpatialObject";
import { SpatialFallback } from "./SpatialFallback";
import type { SpatialCanvasProps } from "./SpatialCanvasProps";

/**
 * WebGL host for the Spatial Object.
 * - Detects WebGL support and falls back to a static SVG composition.
 * - Renders a single static frame when prefers-reduced-motion is set.
 * - The environment map is rendered locally from Lightformers (offline-safe).
 */
export function SpatialCanvas({ quality = "high" }: SpatialCanvasProps) {
  const reduce = useReducedMotion();
  // null = still checking, false = unsupported, true = available.
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const probe = document.createElement("canvas");
      const gl =
        probe.getContext("webgl2") ?? probe.getContext("webgl");
      setWebgl(Boolean(gl));
    } catch {
      setWebgl(false);
    }
  }, []);

  if (webgl === false) {
    return <SpatialFallback />;
  }

  if (webgl !== true) {
    // Still probing — render nothing; the frame around this canvas
    // shows its own caption, so no layout shift occurs.
    return <div className="h-full w-full" aria-hidden />;
  }

  return (
    <Canvas
      dpr={[1, quality === "high" ? 1.8 : 1.3]}
      camera={{ position: [0, 0.1, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduce ? "demand" : "always"}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 4]} intensity={0.6} />
      <pointLight position={[-4, -2, 2]} intensity={20} color="#3987ff" />

      <SpatialObject quality={quality} animated={!reduce} />

      {/* Locally-rendered studio environment: white key strips + blue rim. */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#0d0f13"]} />
        <Lightformer
          intensity={4}
          position={[0, 5, 0]}
          rotation-x={Math.PI / 2}
          scale={[10, 10, 1]}
          color="#ffffff"
        />
        <Lightformer
          intensity={2.2}
          position={[-5, 1, -1]}
          rotation-y={Math.PI / 2}
          scale={[6, 2, 1]}
          color="#dfe7ff"
        />
        <Lightformer
          intensity={2.6}
          position={[5, -1, 0]}
          rotation-y={-Math.PI / 2}
          scale={[6, 2, 1]}
          color="#3987ff"
        />
        <Lightformer
          intensity={1.2}
          position={[0, 0, 5]}
          scale={[8, 3, 1]}
          color="#8fb4ff"
        />
      </Environment>
    </Canvas>
  );
}
