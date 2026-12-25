export default function HeroLights() {
  return (
    <>
      <directionalLight position={[2, 5, 7]} intensity={1.55} color="#f1efeb" />
      <directionalLight position={[7, 2, -3]} intensity={1.15} color="#c3cbd0" />
    </>
  );
}
