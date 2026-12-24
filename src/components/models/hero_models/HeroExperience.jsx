import { Suspense, useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import HeroLights from "./HeroLights.jsx";
import Particles from "./Particles.jsx";
import Room from "./Room.jsx";

const mobileQuery = "(max-width: 767px)";

function SceneReady({ active, onReady }) {
  const invalidate = useThree((state) => state.invalidate);
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    let firstFrame;
    let secondFrame;
    const cancel = () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
    const reveal = () => {
      cancel();
      if (!active) return;
      invalidate();
      // Wait for the scene to draw before fading out the poster.
      firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(() => onReady(true));
      });
    };
    const handleLoss = () => {
      cancel();
      onReady(false);
    };

    canvas.addEventListener("webglcontextlost", handleLoss);
    canvas.addEventListener("webglcontextrestored", reveal);
    reveal();

    return () => {
      cancel();
      canvas.removeEventListener("webglcontextlost", handleLoss);
      canvas.removeEventListener("webglcontextrestored", reveal);
    };
  }, [active, canvas, invalidate, onReady]);

  return null;
}

function RoomLayout({ mobile, interactive, stageRef }) {
  const { width, height } = useThree((state) => state.size);
  const fit = Math.min(1, width / Math.max(1, height) / (mobile ? 0.65 : 1.15));

  return (
    <Room
      scale={(mobile ? 1.36 : 1.62) * fit}
      position={mobile ? [-0.52, -2.18 * fit, 0] : [-0.42, -1.78 * fit, 0]}
      interactive={interactive}
      stageRef={stageRef}
    />
  );
}

export default function HeroExperience({ active, stageRef, onReady }) {
  const [mobile, setMobile] = useState(() => window.matchMedia(mobileQuery).matches);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const query = window.matchMedia(mobileQuery);
    const update = () => setMobile(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <Canvas
      className="hero-canvas"
      frameloop={active ? "demand" : "never"}
      dpr={mobile ? [1, 1.15] : [1, 1.25]}
      camera={{ position: [0, 0.25, 20.2], fov: 45 }}
      gl={{ alpha: true, antialias: !mobile }}
      fallback={null}
    >
      <ambientLight intensity={0.6} color={0xffd27f} />
      <hemisphereLight args={[0xffe9c7, 0x624332, 0.8]} />
      <Suspense fallback={null}>
        <HeroLights />
        <Particles count={mobile ? 40 : 80} />
        <RoomLayout
          mobile={mobile}
          interactive={active && !mobile && !reduceMotion}
          stageRef={stageRef}
        />
        <SceneReady active={active} onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
