export default function HeroLights() {
  return (
    <>
      <directionalLight position={[2, 5, 7]} intensity={2.05} color={0xffdfb9} />
      <directionalLight position={[7, 2, -3]} intensity={1.35} color={0xffad65} />
      <pointLight position={[-1, 3, -2]} intensity={11} color={0xffc180} />
    </>
  );
}
