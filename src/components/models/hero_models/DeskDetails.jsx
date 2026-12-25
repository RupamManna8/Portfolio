import { useLayoutEffect, useMemo } from "react";
import { CanvasTexture, Object3D, SRGBColorSpace } from "three";

const screens = [
  { name: "Code editor", position: [-.8584, 2.3962, -2.3502], yaw: Math.PI / 8 },
  { name: "Terminal", position: [.5806, 2.3962, -2.629], yaw: 0 },
];

const editor = [
  [["import", "#c8a6fa"], [" { createServer } ", "#e2e8f0"], ["from", "#c8a6fa"], [' "node:http"', "#95d5ae"]],
  [],
  [["const", "#c8a6fa"], [" server = ", "#e2e8f0"], ["createServer", "#89c5f5"], ["((req, res) => {", "#e2e8f0"]],
  [["  res.", "#e2e8f0"], ["writeHead", "#89c5f5"], ["(200, {", "#e2e8f0"]],
  [['    "Content-Type"', "#95d5ae"], [': "application/json"', "#95d5ae"]],
  [["  })", "#e2e8f0"]],
  [["  res.", "#e2e8f0"], ["end", "#89c5f5"], ['(JSON.stringify({ status: "ok" }))', "#e2e8f0"]],
  [["})", "#e2e8f0"]],
  [],
  [["server.", "#e2e8f0"], ["listen", "#89c5f5"], ["(3000)", "#f3b88e"]],
];

const terminal = [
  [["$ npm run dev", "#e1edf3"]],
  [],
  [["  VITE   ready", "#98d9ba"]],
  [["  Local  ", "#82acc4"], ["http://localhost:3000", "#c5e9f9"]],
  [],
  [["  GET  /api/health     200  8 ms", "#98d9ba"]],
  [["  GET  /api/projects   200  24 ms", "#98d9ba"]],
  [["  GET  /api/skills     200  12 ms", "#98d9ba"]],
  [],
  [["$ ", "#e1edf3"], ["▌", "#98d9ba"]],
];

function makeDisplay(title, lines, lineNumbers) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 300;
  const context = canvas.getContext("2d");
  context.fillStyle = "#111d2b";
  context.fillRect(0, 0, 640, 300);
  context.fillStyle = "#25384b";
  context.fillRect(0, 0, 640, 34);
  context.fillStyle = "#31475c";
  context.fillRect(0, 280, 640, 20);
  context.font = "bold 17px monospace";
  context.fillStyle = "#cadcec";
  context.fillText(title, 16, 23);
  context.font = "18px monospace";
  lines.forEach((line, index) => {
    const y = 57 + index * 22;
    let x = lineNumbers ? 47 : 18;
    if (lineNumbers) {
      context.fillStyle = "#687e97";
      context.fillText(String(index + 1), 13, y);
    }
    for (const [token, color] of line) {
      context.fillStyle = color;
      context.fillText(token, x, y);
      x += context.measureText(token).width;
    }
  });
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function makeLampGlow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const context = canvas.getContext("2d");
  const glow = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, "rgba(255, 225, 185, .65)");
  glow.addColorStop(.35, "rgba(255, 169, 100, .22)");
  glow.addColorStop(1, "rgba(255, 155, 75, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, 64, 64);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export default function DeskDetails() {
  const displays = useMemo(() => [
    makeDisplay("server.js  /  workspace", editor, true),
    makeDisplay("Terminal  /  local development", terminal, false),
  ], []);
  const lampGlow = useMemo(makeLampGlow, []);
  const lampTarget = useMemo(() => {
    const target = new Object3D();
    target.position.set(-1.28, 1.65, -1.63);
    return target;
  }, []);
  useLayoutEffect(() => () => displays.forEach((texture) => texture.dispose()), [displays]);
  useLayoutEffect(() => () => lampGlow.dispose(), [lampGlow]);
  return (
    <group>
      {screens.map(({ name, position, yaw }, index) => (
        <mesh key={name} name={name} position={position} rotation={[0, yaw, 0]}>
          <planeGeometry args={[1.427, .660]} />
          <meshBasicMaterial map={displays[index]} toneMapped={false} />
        </mesh>
      ))}
      <pointLight name="Desk lamp" position={[-1.77, 2.82, -1.53]} intensity={3.4} distance={3.9} color="#fff0dc" />
      <sprite position={[-1.75, 2.86, -1.51]} scale={[1.03, 1.03, 1]}>
        <spriteMaterial map={lampGlow} transparent depthWrite={false} toneMapped={false} />
      </sprite>
      <primitive object={lampTarget} />
      <spotLight name="Lamp beam" position={[-1.78, 2.87, -1.59]} target={lampTarget} intensity={21} angle={.58} penumbra={.76} distance={3.5} color="#fff2e3" />
      <pointLight name="Monitor spill" position={[0, 2.32, -1.71]} intensity={2.65} distance={3.3} color="#a9d4fd" />
    </group>
  );
}
