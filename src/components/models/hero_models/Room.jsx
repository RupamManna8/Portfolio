import React, { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";
import modelUrl from "../../../models/optimized-room.glb?url";

export default function Room({ scale = 1, position = [0, 0, 0], baseRotationY = 0 }) {
  const { scene } = useGLTF(modelUrl);
  const matTex = useTexture("/images/textures/mat1.png");
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetY = baseRotationY + THREE.MathUtils.clamp(state.pointer.x * 1.008, -0.82, 0.82);
    const targetX = THREE.MathUtils.clamp(state.pointer.y * 0.432, -0.42, 0.42);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 14 * delta);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 14 * delta);
  });

  useEffect(() => {
    if (!scene) return;
    scene.traverse((child) => {
      if (child.isMesh) {
        const nameLower = (child.name || "").toLowerCase();
        if (nameLower.includes("desk") || nameLower.includes("table") || nameLower.includes("floor") || nameLower.includes("wall") || nameLower.includes("room")) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
        if (child.material) {
          child.material.needsUpdate = true;
          if (child.material.map == null) child.material.map = matTex;
          if (typeof child.material.roughness === "number") child.material.roughness = Math.max(0.35, child.material.roughness);
          // subtle golden emissive tint to warm up highlights
          try {
            if (child.material.emissive !== undefined) {
              child.material.emissive = new THREE.Color(0x2b1606);
              if (child.material.emissiveIntensity === undefined) child.material.emissiveIntensity = 0.08;
              else child.material.emissiveIntensity = Math.max(0.06, child.material.emissiveIntensity);
            }
          } catch (e) {
            // ignore materials that don't support emissive
          }

          // If this mesh appears to be the desk/table, recolor it to a light black tone
          try {
            const name = (child.name || "").toLowerCase();
            const matName = (child.material.name || "").toLowerCase();
            if (
              name.includes("desk") ||
              name.includes("table") ||
              matName.includes("desk") ||
              matName.includes("table") ||
              matName.includes("wood")
            ) {
              if (child.material.color) child.material.color = new THREE.Color(0x111113); // light black
              if (typeof child.material.roughness === "number") child.material.roughness = Math.min(0.9, child.material.roughness + 0.15);
              if (child.material.metalness !== undefined) child.material.metalness = Math.max(0, child.material.metalness - 0.15);
            }
          } catch (e) {
            // ignore
          }
        }
      }
    });
  }, [scene, matTex]);

  return (
    <group ref={groupRef} scale={[scale, scale, scale]} position={position}>
      <primitive object={scene} dispose={null} />
    </group>
  );
}
