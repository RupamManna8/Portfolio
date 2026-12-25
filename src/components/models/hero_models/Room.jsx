import { useLayoutEffect, useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useMotionValueEvent } from "framer-motion";
import { MathUtils, Mesh } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import DeskDetails from "./DeskDetails.jsx";
import modelUrl from "../../../models/optimized-room.glb?url";

const restingX = 0.18;
const windowFixtures = /^(?:(?:_________6|radiator|railing)_|window)/;

const roomSurfaces = [
  [/^body1/, 0x55514c],
  [/^table_/, 0x584d42],
  [/^cabin/, 0x4c4843],
  [/^pillows|^chair_body|^_________6/, 0x434448],
  [/^window_/, 0x777671],
  [/^lamp_white/, 0xdad9d2, 0xfff3dd, 0.28],
  [/^handls|radiator/, 0x9a9a91],
  [/^emis/, 0x151e29, 0x293f57, 0.18],
  [/^window4/, 0x566b79, 0x414e59, 0.20],
  [/^monitor|keyboard|lamp_bl|comp_/, 0x27292b],
  [/^red_|railing/, 0x525655],
];

function extractWindowWall(enclosure) {
  const original = enclosure.geometry;
  const positions = original.getAttribute("position");
  const solid = [], wall = [];
  // The window wall and the floor are part of the same mesh in the room asset.
  for (let i = 0; i < original.index.count; i += 3) {
    const triangle = [0, 1, 2].map((offset) => original.index.getX(i + offset));
    const isWall = triangle.every((vertex) => positions.getX(vertex) < -2.94)
      && triangle.some((vertex) => positions.getY(vertex) > .34);
    (isWall ? wall : solid).push(...triangle);
  }
  enclosure.geometry = original.clone().setIndex(solid);
  const side = new Mesh(original.clone().setIndex(wall), enclosure.material.clone());
  enclosure.add(side);
  return { side, original };
}

export default function Room({ room, chair, angle, reduceMotion }) {
  const { scene } = useLoader(GLTFLoader, modelUrl);
  const invalidate = useThree((state) => state.invalidate);
  const initialRotation = useRef([restingX, MathUtils.degToRad(angle.get()), 0, "YXZ"]);
  const windowParts = useRef([]);
  const previousOpacity = useRef(null);

  useLayoutEffect(() => {
    const originals = new Map();
    const finishes = new Map();
    const chairParts = [];
    const fixtures = [];
    let enclosure;

    scene.traverse((mesh) => {
      if (!mesh.isMesh) return;
      if (/^chair_body|^pillows|^polySurface53/i.test(mesh.name)) {
        chairParts.push({ mesh, z: mesh.position.z });
      }
      const finish = roomSurfaces.find(([pattern]) => pattern.test(mesh.name));
      const [, color = 0x4d4b49, emissive = 0x000000, intensity = 0] = finish ?? [];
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
      if (mesh.name.startsWith("body1")) enclosure = mesh;
      if (windowFixtures.test(mesh.name)) {
        mesh.material = mesh.material.clone();
        fixtures.push(mesh);
      }
    });
    const { side, original } = extractWindowWall(enclosure);
    windowParts.current = [side, ...fixtures];
    previousOpacity.current = null;
    chair.current = chairParts;
    invalidate();

    return () => {
      enclosure.remove(side);
      enclosure.geometry.dispose();
      enclosure.geometry = original;
      side.geometry.dispose();
      windowParts.current.forEach((mesh) => {
        mesh.material.dispose();
        mesh.visible = true;
      });
      windowParts.current = [];
      chairParts.forEach(({ mesh, z }) => { mesh.position.z = z; });
      chair.current = [];
      originals.forEach((material, mesh) => { mesh.material = material; });
      finishes.forEach((surfaces) => surfaces.forEach((material) => material.dispose()));
    };
  }, [scene, invalidate, chair]);

  useMotionValueEvent(angle, "change", () => invalidate());

  useFrame((_, delta) => {
    const rotation = room.current.rotation;
    const target = MathUtils.degToRad(angle.get());
    const settled = reduceMotion || Math.abs(rotation.y - target) < .001;
    rotation.y = settled ? target : MathUtils.damp(rotation.y, target, 16, Math.min(delta, 1 / 30));
    const opacity = 1 - MathUtils.smoothstep(rotation.y, .46, 1.16);
    if (opacity !== previousOpacity.current) {
      for (const mesh of windowParts.current) {
        mesh.visible = opacity > 0;
        mesh.material.opacity = opacity;
        mesh.material.transparent = opacity < 1;
        mesh.material.depthWrite = opacity === 1;
      }
      previousOpacity.current = opacity;
    }
    if (!settled) invalidate();
  }, -3);

  return (
    <group ref={room} rotation={initialRotation.current}>
      <primitive object={scene} dispose={null} />
      <pointLight name="Window spill" position={[-2.62, 3.24, -.28]} intensity={9} distance={6} color="#8cbdfd" />
      <DeskDetails />
    </group>
  );
}
