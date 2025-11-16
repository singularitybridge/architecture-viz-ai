export function SceneLighting() {
  return (
    <>
      {/* Soft ambient light for base illumination */}
      <ambientLight intensity={0.6} color="#ffffff" />

      {/* Main key light from top-front-right (isometric direction) */}
      <directionalLight
        position={[10, 15, 10]}
        intensity={1.2}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0001}
      />

      {/* Fill light from opposite side for softer shadows */}
      <directionalLight
        position={[-8, 12, -8]}
        intensity={0.4}
        color="#e0f2fe"
      />

      {/* Top light for depth */}
      <directionalLight
        position={[0, 20, 0]}
        intensity={0.5}
        color="#ffffff"
      />

      {/* Rim light for edge definition */}
      <directionalLight
        position={[-10, 8, 10]}
        intensity={0.3}
        color="#bfdbfe"
      />
    </>
  );
}
