export function SceneLighting() {
  return (
    <>
      {/* Bright ambient light for clean look */}
      <ambientLight intensity={0.8} color="#ffffff" />

      {/* Main key light from front */}
      <directionalLight
        position={[0, 5, 10]}
        intensity={1.8}
        color="#ffffff"
        castShadow
      />

      {/* Fill light from top */}
      <directionalLight
        position={[0, 10, 0]}
        intensity={1.2}
        color="#ffffff"
      />

      {/* Side lights for dimension */}
      <directionalLight
        position={[10, 5, 5]}
        intensity={0.8}
        color="#f8fafc"
      />
      <directionalLight
        position={[-10, 5, 5]}
        intensity={0.8}
        color="#f8fafc"
      />
    </>
  );
}
