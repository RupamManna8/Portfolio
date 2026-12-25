import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { Vector3 } from "three";
import HeroLights from "./HeroLights.jsx";
import Room from "./Room.jsx";
import DeveloperAvatar from "../avatar/DeveloperAvatar.jsx";

const mobileQuery = "(max-width: 767px)";
const roomCenter = new Vector3(-.20, 2.83, -.18);
const roomCorners = [-3.55, 3.14].flatMap((x) =>
  [0, 5.68].flatMap((y) => [-3.51, 3.14].map((z) => new Vector3(x, y, z).sub(roomCenter))),
);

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

function RoomLayout({ room, chair, angle, reduceMotion, stageRef }) {
  const { size, viewport, camera, invalidate } = useThree();
  const panel = useRef(null);
  const origin = useMemo(() => new Vector3(), []);
  const framing = useMemo(() => ({
    center: new Vector3(),
    point: new Vector3(),
    offset: new Vector3(),
  }), []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const measure = () => {
      const { left, top, width, height } = stage.getBoundingClientRect();
      panel.current = { left, top: top + window.scrollY, width, height };
      invalidate();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(stage.parentElement);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [stageRef, invalidate]);

  useFrame(() => {
    if (!panel.current) return;
    const { left, top, width, height } = panel.current;
    const y = top - window.scrollY;
    const unit = viewport.getCurrentViewport(camera, origin).height / size.height;
    const { center, point, offset } = framing;
    const group = room.current;
    const padding = Math.max(12, width * .025);
    const contentWidth = width - padding * 2;
    const contentHeight = height - padding * 2 - 28;
    const screenX = left + width / 2;
    const screenY = y + (height - 28) / 2;
    const depth = point.copy(origin).project(camera).z;
    center.set(screenX * 2 / size.width - 1, 1 - screenY * 2 / size.height, depth).unproject(camera);
    let scale = Math.min(contentWidth / 9.6, contentHeight / 7.8) * unit;

    // Fit the projected room, including perspective near the sides of the screen.
    // Leave the canvas full-width so the avatar can step out during the scroll sequence.
    for (let pass = 0; pass < 2; pass++) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const corner of roomCorners) {
        point.copy(corner).applyQuaternion(group.quaternion).multiplyScalar(scale).add(center).project(camera);
        const x = (point.x + 1) * size.width / 2;
        const y = (1 - point.y) * size.height / 2;
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
      const fit = Math.min(contentWidth / (maxX - minX), contentHeight / (maxY - minY));
      scale *= Math.min(1, fit * .96);
      offset.set((screenX - (minX + maxX) / 2) * unit, ((minY + maxY) / 2 - screenY) * unit, 0);
      center.add(offset.applyQuaternion(camera.quaternion));
    }
    group.scale.setScalar(scale);
    group.position.copy(center).sub(offset.copy(roomCenter).applyQuaternion(group.quaternion).multiplyScalar(scale));
    group.visible = y < size.height && y + height > 0;
  }, -2);

  return <Room room={room} chair={chair} angle={angle} reduceMotion={reduceMotion} />;
}

export default function HeroExperience({ active, stageRef, angle, onReady }) {
  const [mobile, setMobile] = useState(() => window.matchMedia(mobileQuery).matches);
  const reduceMotion = useReducedMotion();
  const room = useRef(null);
  const chair = useRef([]);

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
      style={{ position: "fixed", pointerEvents: "none" }}
    >
      <ambientLight intensity={0.38} color="#dfe8ef" />
      <hemisphereLight args={["#c4d6e6", "#495260", 0.60]} />
      <Suspense fallback={null}>
        <HeroLights />
        <RoomLayout
          room={room}
          chair={chair}
          stageRef={stageRef}
          angle={angle}
          reduceMotion={reduceMotion}
        />
        <DeveloperAvatar room={room} chair={chair} active={active} reduced={reduceMotion} />
        <SceneReady active={active} onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
