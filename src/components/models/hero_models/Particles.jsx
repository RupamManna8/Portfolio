import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Particles({ count = 100 }) {
  const ref = useRef();

  const data = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = Math.random() * 6 - 1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      speeds[i] = Math.random() * 0.01 + 0.0025;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((_, delta) => {
    const positions = data.positions;
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] -= data.speeds[i] * (1 + delta * 6);
      if (positions[i * 3 + 1] < -2.5) positions[i * 3 + 1] = 6 + Math.random() * 2;
    }
    if (ref.current) ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={data.positions}
          count={data.positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.045} color={0xD4AF37} transparent opacity={0.9} depthWrite={false} />
    </points>
  );
}
