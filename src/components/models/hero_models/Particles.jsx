import { useMemo } from "react";

export default function Particles({ count }) {
  const positions = useMemo(() => {
    const points = new Float32Array(count * 3);
    for (let index = 0; index < points.length; index += 3) {
      points[index] = (Math.random() - 0.5) * 14;
      points[index + 1] = (Math.random() - 0.5) * 8;
      points[index + 2] = (Math.random() - 0.5) * 6;
    }
    return points;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color={0xd4af37} transparent opacity={0.6} depthWrite={false} />
    </points>
  );
}
