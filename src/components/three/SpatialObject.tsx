"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

type SpatialObjectProps = {
  /** "high" = desktop quality; "low" = reduced geometry on mobile. */
  quality?: "high" | "low";
  /** False renders one static frame (respects prefers-reduced-motion). */
  animated?: boolean;
};

/**
 * The NUGLAB Spatial Object: a faceted chrome core wrapped in orbital
 * rings, a glass shard, a wireframe shell, and small emissive satellites.
 * Reflections come from a locally-rendered environment (Lightformers), so
 * no external HDRI files are fetched.
 */
export function SpatialObject({ quality = "high", animated = true }: SpatialObjectProps) {
  const group = useRef<THREE.Group>(null);
  const pivotA = useRef<THREE.Group>(null);
  const pivotB = useRef<THREE.Group>(null);
  const satA = useRef<THREE.Mesh>(null);
  const satB = useRef<THREE.Mesh>(null);
  const orbitA = useRef(0);
  const orbitB = useRef(2.1);

  useFrame((state, delta) => {
    if (!animated) return;
    const g = group.current;
    if (g) {
      const t = state.clock.elapsedTime;
      // Slow continuous spin, tilted subtly toward the pointer.
      g.rotation.y = t * 0.12;
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, state.pointer.y * 0.16, 2.5, delta);
      g.rotation.z = THREE.MathUtils.damp(g.rotation.z, state.pointer.x * 0.07, 2.5, delta);
    }
    // Satellites travel along their (pre-tilted) ring planes.
    orbitA.current += delta * 0.5;
    orbitB.current -= delta * 0.34;
    if (satA.current) {
      satA.current.position.set(Math.cos(orbitA.current) * 1.85, Math.sin(orbitA.current) * 1.85, 0);
    }
    if (satB.current) {
      satB.current.position.set(Math.cos(orbitB.current) * 2.2, Math.sin(orbitB.current) * 2.2, 0);
    }
  });

  const core = (
    /* Asymmetric faceted chrome core — non-uniform scale gives the
       sculpture an organic, non-spherical silhouette. */
    <mesh scale={[1.08, 0.94, 1.18]}>
      <icosahedronGeometry args={[1.12, quality === "high" ? 3 : 2]} />
      <meshPhysicalMaterial
        color="#cdd4df"
        metalness={1}
        roughness={0.22}
        flatShading
        envMapIntensity={1.1}
      />
    </mesh>
  );

  return (
    <group ref={group}>
      {animated ? (
        <Float speed={1.1} rotationIntensity={0.22} floatIntensity={0.45}>
          {core}
        </Float>
      ) : (
        core
      )}

      {/* Open arc shell — a partial wireframe dome, tilted, rather than a
          full enclosing sphere: keeps negative space visible. */}
      <mesh rotation={[0.45, 0.25, -0.2]}>
        <sphereGeometry args={[1.62, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
        <meshBasicMaterial color="#3987ff" wireframe transparent opacity={0.16} />
      </mesh>

      {/* Orbital ring A (chrome, tilted) + satellite */}
      <group ref={pivotA} rotation={[1.32, 0.3, 0.25]}>
        <mesh>
          <torusGeometry args={[1.85, 0.03, 16, 128]} />
          <meshPhysicalMaterial color="#d7dce4" metalness={1} roughness={0.14} envMapIntensity={1.2} />
        </mesh>
        <mesh ref={satA} position={[1.85, 0, 0]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color="#3987ff" />
        </mesh>
      </group>

      {/* Orbital ring B (darker metal, counter-tilted) + satellite */}
      <group ref={pivotB} rotation={[-0.55, 0.2, 0.85]}>
        <mesh>
          <torusGeometry args={[2.2, 0.02, 12, 128]} />
          <meshPhysicalMaterial color="#8b93a2" metalness={0.9} roughness={0.32} envMapIntensity={0.9} />
        </mesh>
        <mesh ref={satB} position={[-1.2, 1.86, 0]}>
          <sphereGeometry args={[0.038, 10, 10]} />
          <meshBasicMaterial color="#e8eefc" />
        </mesh>
      </group>

      {/* Glass shard */}
      <mesh position={[1.25, 0.95, -0.35]} rotation={[0.6, 0.4, 0.15]}>
        <tetrahedronGeometry args={[0.5, 0]} />
        <meshPhysicalMaterial
          color="#bcd2ff"
          metalness={0.1}
          roughness={0.08}
          transparent
          opacity={0.28}
          envMapIntensity={1.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Small chrome companion */}
      <mesh position={[-1.45, -0.75, 0.5]}>
        <icosahedronGeometry args={[0.16, 1]} />
        <meshPhysicalMaterial color="#e6e9ee" metalness={1} roughness={0.12} envMapIntensity={1.2} />
      </mesh>
    </group>
  );
}
