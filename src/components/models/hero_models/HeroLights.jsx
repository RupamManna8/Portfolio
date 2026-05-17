import React from "react";

export default function HeroLights() {
  return (
    <group>
      <spotLight position={[6, 8, 4]} angle={0.28} penumbra={0.35} intensity={2.0} castShadow color={0xffe0b2} />
      <spotLight position={[-2, 5.5, -1]} angle={0.6} penumbra={0.6} intensity={0.28} color={0xffcfa0} />
      <spotLight position={[4.5, 2.8, -3.8]} angle={0.7} penumbra={0.6} intensity={0.6} color={0xd49a3a} />
      <pointLight position={[0, 2.5, 3]} intensity={0.28} color={0xffd27f} />
      <pointLight position={[-4, 1.2, -2]} intensity={0.14} color={0xffd27f} />
    </group>
  );
}
