export function SceneLighting() {
  return (
    <>
      {/* Bright ambient light for overall illumination */}
      <ambientLight intensity={0.6} color="#ffffff" />

      {/* Main key light - bright from top */}
      <directionalLight
        position={[5, 10, 5]}
        intensity={1.8}
        color="#ffffff"
        castShadow
      />

      {/* Secondary key light for balance */}
      <directionalLight
        position={[-5, 8, -5]}
        intensity={1.2}
        color="#f0f9ff"
      />

      {/* Fill light from front for clarity */}
      <directionalLight
        position={[0, 5, 10]}
        intensity={1.0}
        color="#ffffff"
      />

      {/* Blue accent light for atmosphere */}
      <pointLight
        position={[0, 5, 0]}
        intensity={1.5}
        color="#60a5fa"
        distance={20}
      />

      {/* Purple accent light for depth */}
      <pointLight
        position={[-8, 3, -8]}
        intensity={1.0}
        color="#a78bfa"
        distance={15}
      />

      {/* Cyan accent light */}
      <pointLight
        position={[8, 3, 8]}
        intensity={1.0}
        color="#22d3ee"
        distance={15}
      />

      {/* Lighter fog for better visibility */}
      <fog attach="fog" args={['#1e293b', 20, 40]} />
    </>
  );
}
