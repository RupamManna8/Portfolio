import React, { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Html, useProgress } from "@react-three/drei";
import * as THREE from "three";
import HeroLights from "./HeroLights";
import Particles from "./Particles";
import Room from "./Room";



export default function HeroExperience() {
  const dpr = useMemo(() => [1, 1.5], []);

  const isMobile = typeof window !== "undefined" && window.matchMedia?.("(max-width: 768px)")?.matches;
  const roomScale = isMobile ? 1.36 : 1.62;
  const roomPosition = isMobile ? [-0.52, -2.18, 0] : [-0.42, -1.78, 0];

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0.25, 20.2], fov: 45 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      shadows
      onCreated={({ gl }) => {
        gl.outputEncoding = THREE.sRGBEncoding;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.0;
      }}
      style={{ width: "100%", height: "100%", marginTop: isMobile ? "70px" : "100px" }}
    >
      <ambientLight intensity={0.28} color={0xffd27f} />
      <hemisphereLight skyColor={0xffe9c7} groundColor={0x000000} intensity={0.08} />

      <Suspense fallback={null}>
        <HeroLights />
        <Particles count={140} />
        <Room scale={roomScale} position={roomPosition} baseRotationY={0} />
        <Environment preset="studio" background={false} />
      </Suspense>
    </Canvas>
  );
}
