import { useEffect, useLayoutEffect, useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { MathUtils } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import modelUrl from "../../../models/optimized-room.glb?url";

const restingX = 0.18;
const restingY = -0.46;

const roomSurfaces = [
  [/^body1/, 0x403027],
  [/^table_/, 0x624429],
  [/^cabin|pillows|window_/, 0x69442b],
  [/^lamp_white|handls|radiator/, 0x9b7652],
  [/^emis/, 0xeab878, 0xcd771e, 0.75],
  [/^window4/, 0xba8d63, 0x9d5524, 0.26],
  [/^monitor|keyboard|lamp_bl|comp_/, 0x262227],
  [/^red_|railing/, 0xbb8255],
];

export default function Room({ scale, position, interactive, stageRef }) {
  const { scene } = useLoader(GLTFLoader, modelUrl);
  const invalidate = useThree((state) => state.invalidate);
  const room = useRef(null);
  const target = useRef({ x: restingX, y: restingY });

  useLayoutEffect(() => {
    const originals = new Map();
    const finishes = new Map();

    scene.traverse((mesh) => {
      if (!mesh.isMesh) return;
      const finish = roomSurfaces.find(([pattern]) => pattern.test(mesh.name));
      const [, color = 0x453934, emissive = 0x000000, intensity = 0] = finish ?? [];
      const original = mesh.material;
      let surfaces = finishes.get(original);
      if (!surfaces) {
        surfaces = new Map();
        finishes.set(original, surfaces);
      }
      if (!surfaces.has(finish)) {
        const material = original.clone();
        material.color.setHex(color);
        material.emissive.setHex(emissive);
        material.emissiveIntensity = intensity;
        surfaces.set(finish, material);
      }
      originals.set(mesh, original);
      mesh.material = surfaces.get(finish);
    });
    invalidate();

    return () => {
      originals.forEach((material, mesh) => { mesh.material = material; });
      finishes.forEach((surfaces) => surfaces.forEach((material) => material.dispose()));
    };
  }, [scene, invalidate]);

  useEffect(() => {
    if (!interactive) return;
    const stage = stageRef.current;
    const move = (event) => {
      if (event.pointerType === "touch") return;
      const bounds = stage.getBoundingClientRect();
      target.current.x = restingX + (0.5 - (event.clientY - bounds.top) / bounds.height) * 0.22;
      target.current.y = restingY + ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.42;
      invalidate();
    };
    const reset = () => {
      target.current.x = restingX;
      target.current.y = restingY;
      invalidate();
    };

    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", reset);
    return () => {
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [interactive, invalidate, stageRef]);

  useFrame((_, delta) => {
    const rotation = room.current.rotation;
    const { x, y } = target.current;
    if (Math.abs(rotation.x - x) + Math.abs(rotation.y - y) < 0.001) {
      rotation.x = x;
      rotation.y = y;
      return;
    }
    rotation.x = MathUtils.damp(rotation.x, x, 12, Math.min(delta, 1 / 30));
    rotation.y = MathUtils.damp(rotation.y, y, 12, Math.min(delta, 1 / 30));
    invalidate();
  });

  return (
    <group ref={room} scale={scale} position={position} rotation={[restingX, restingY, 0]}>
      <primitive object={scene} dispose={null} />
    </group>
  );
}
