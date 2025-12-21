'use client';

import { Suspense, useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Sky, Cloud } from '@react-three/drei';
import * as THREE from 'three';
import { Home, RotateCcw, Eye, Grid3X3, Camera, Layers, TreePine } from 'lucide-react';

// Color palette - sophisticated architectural tones
const COLORS = {
  concrete: '#e8e4df',
  concreteLight: '#f5f3f0',
  concreteDark: '#d4d0cb',
  wood: '#8b6f4a',
  woodDark: '#5c4a32',
  woodLight: '#a68b5b',
  glass: '#c4dde8',
  poolWater: '#6bb8cc',
  poolTile: '#1a3a4a',
  grass: '#5a7a52',
  grassLight: '#6b8a62',
  stone: '#9a9590',
  accent: '#2c3e50',
};

// Modern House Component - Refined Design
function ModernHouse({ wireframe = false }: { wireframe?: boolean }) {
  // Materials with useMemo to prevent recreation
  const materials = useMemo(() => ({
    concrete: new THREE.MeshStandardMaterial({
      color: COLORS.concrete,
      roughness: 0.85,
      metalness: 0.05,
      wireframe
    }),
    concreteLight: new THREE.MeshStandardMaterial({
      color: COLORS.concreteLight,
      roughness: 0.9,
      metalness: 0.02,
      wireframe
    }),
    concreteDark: new THREE.MeshStandardMaterial({
      color: COLORS.concreteDark,
      roughness: 0.8,
      metalness: 0.05,
      wireframe
    }),
    wood: new THREE.MeshStandardMaterial({
      color: COLORS.wood,
      roughness: 0.65,
      metalness: 0.0,
      wireframe
    }),
    woodDark: new THREE.MeshStandardMaterial({
      color: COLORS.woodDark,
      roughness: 0.7,
      metalness: 0.0,
      wireframe
    }),
    woodLight: new THREE.MeshStandardMaterial({
      color: COLORS.woodLight,
      roughness: 0.6,
      metalness: 0.0,
      wireframe
    }),
    glass: new THREE.MeshStandardMaterial({
      color: COLORS.glass,
      roughness: 0.05,
      metalness: 0.4,
      transparent: true,
      opacity: 0.35,
      wireframe
    }),
    poolWater: new THREE.MeshStandardMaterial({
      color: COLORS.poolWater,
      roughness: 0.0,
      metalness: 0.3,
      transparent: true,
      opacity: 0.9,
      wireframe
    }),
    poolTile: new THREE.MeshStandardMaterial({
      color: COLORS.poolTile,
      roughness: 0.4,
      metalness: 0.1,
      wireframe
    }),
    stone: new THREE.MeshStandardMaterial({
      color: COLORS.stone,
      roughness: 0.9,
      metalness: 0.0,
      wireframe
    }),
  }), [wireframe]);

  return (
    <group position={[0, 0, 0]}>
      {/* === MAIN BUILDING === */}

      {/* Ground floor - main volume */}
      <mesh position={[0, 1.4, 0]} castShadow receiveShadow material={materials.concrete}>
        <boxGeometry args={[12, 2.8, 8]} />
      </mesh>

      {/* Upper floor - cantilevered */}
      <mesh position={[2, 4.2, 0]} castShadow receiveShadow material={materials.concreteLight}>
        <boxGeometry args={[14, 2.6, 7]} />
      </mesh>

      {/* Side wing - lower */}
      <mesh position={[-8, 1.4, 0]} castShadow receiveShadow material={materials.concrete}>
        <boxGeometry args={[5, 2.8, 10]} />
      </mesh>

      {/* Roof overhang accent */}
      <mesh position={[2, 5.55, 0]} castShadow material={materials.concreteDark}>
        <boxGeometry args={[14.4, 0.15, 7.4]} />
      </mesh>

      {/* === WOODEN ACCENT FEATURES === */}

      {/* Main wooden accent wall */}
      <mesh position={[9.01, 2.8, 0]} castShadow receiveShadow material={materials.wood}>
        <boxGeometry args={[0.15, 5.6, 6]} />
      </mesh>

      {/* Wooden slat screen - decorative */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={`slat-${i}`} position={[-10.55, 1.4, -3.5 + i * 1]} castShadow material={materials.woodDark}>
          <boxGeometry args={[0.08, 2.6, 0.15]} />
        </mesh>
      ))}

      {/* === GLASS WINDOWS === */}

      {/* Main front windows - ground floor */}
      <mesh position={[6.01, 1.4, 0]} material={materials.glass}>
        <boxGeometry args={[0.08, 2.2, 5]} />
      </mesh>

      {/* Corner glass - ground floor */}
      <mesh position={[0, 1.4, 4.01]} material={materials.glass}>
        <boxGeometry args={[6, 2.2, 0.08]} />
      </mesh>

      {/* Upper floor - panoramic window */}
      <mesh position={[9, 4.2, 0]} material={materials.glass}>
        <boxGeometry args={[0.08, 2, 5]} />
      </mesh>

      {/* Side wing windows */}
      <mesh position={[-8, 1.4, 5.01]} material={materials.glass}>
        <boxGeometry args={[3.5, 2.2, 0.08]} />
      </mesh>

      {/* === ENTRANCE === */}

      {/* Entrance canopy */}
      <mesh position={[6, 3.2, 6]} castShadow material={materials.concrete}>
        <boxGeometry args={[4, 0.2, 3]} />
      </mesh>

      {/* Canopy support */}
      <mesh position={[7.5, 1.6, 7]} castShadow material={materials.concrete}>
        <boxGeometry args={[0.25, 3.2, 0.25]} />
      </mesh>

      {/* Front door */}
      <mesh position={[6.01, 1.3, 5.5]} material={materials.woodDark}>
        <boxGeometry args={[0.1, 2.4, 1.4]} />
      </mesh>

      {/* Door frame accent */}
      <mesh position={[6.05, 1.3, 5.5]} material={materials.accent}>
        <boxGeometry args={[0.02, 2.6, 1.6]} />
      </mesh>

      {/* === OUTDOOR LIVING === */}

      {/* Main deck */}
      <mesh position={[4, 0.08, -5]} receiveShadow material={materials.woodLight}>
        <boxGeometry args={[10, 0.16, 6]} />
      </mesh>

      {/* Deck border detail */}
      <mesh position={[4, 0.02, -8.05]} receiveShadow material={materials.stone}>
        <boxGeometry args={[10.4, 0.04, 0.3]} />
      </mesh>

      {/* === POOL === */}

      {/* Pool shell */}
      <mesh position={[4, -0.4, -11]} receiveShadow material={materials.poolTile}>
        <boxGeometry args={[8, 0.8, 4]} />
      </mesh>

      {/* Pool water */}
      <mesh position={[4, 0.02, -11]} material={materials.poolWater}>
        <boxGeometry args={[7.6, 0.04, 3.6]} />
      </mesh>

      {/* Pool edge coping */}
      <mesh position={[4, 0.05, -11]} receiveShadow material={materials.concreteLight}>
        <boxGeometry args={[8.4, 0.1, 4.4]} />
      </mesh>
      <mesh position={[4, -0.1, -11]} receiveShadow material={materials.poolTile}>
        <boxGeometry args={[7.8, 0.2, 3.8]} />
      </mesh>

      {/* === GARAGE === */}

      {/* Garage volume */}
      <mesh position={[-8, 1.2, 8]} castShadow receiveShadow material={materials.concrete}>
        <boxGeometry args={[5, 2.4, 6]} />
      </mesh>

      {/* Garage door */}
      <mesh position={[-8, 1, 11.01]} material={materials.woodDark}>
        <boxGeometry args={[4, 2, 0.12]} />
      </mesh>

      {/* Garage door lines */}
      {[0.5, 0, -0.5].map((y, i) => (
        <mesh key={`garage-line-${i}`} position={[-8, 1 + y, 11.08]} material={materials.stone}>
          <boxGeometry args={[3.8, 0.02, 0.02]} />
        </mesh>
      ))}

      {/* === LANDSCAPING PLANTERS === */}

      {/* Main planter */}
      <mesh position={[0, 0.35, 6]} castShadow receiveShadow material={materials.concreteDark}>
        <boxGeometry args={[8, 0.7, 1.2]} />
      </mesh>

      {/* Planter soil */}
      <mesh position={[0, 0.72, 6]} receiveShadow>
        <boxGeometry args={[7.6, 0.04, 0.8]} />
        <meshStandardMaterial color="#3d3028" roughness={1} wireframe={wireframe} />
      </mesh>

      {/* Side planter */}
      <mesh position={[-10.8, 0.25, 0]} castShadow receiveShadow material={materials.concreteDark}>
        <boxGeometry args={[0.8, 0.5, 6]} />
      </mesh>

      {/* === OUTDOOR FURNITURE === */}

      {/* Lounge chairs */}
      {[1, 5].map((x) => (
        <group key={`lounge-${x}`} position={[x, 0, -5]}>
          {/* Base */}
          <mesh position={[0, 0.2, 0]} castShadow material={materials.woodLight}>
            <boxGeometry args={[0.9, 0.08, 2.2]} />
          </mesh>
          {/* Backrest */}
          <mesh position={[0, 0.35, -0.85]} rotation={[0.4, 0, 0]} castShadow material={materials.woodLight}>
            <boxGeometry args={[0.85, 0.06, 0.8]} />
          </mesh>
          {/* Legs */}
          {[[-0.35, 0.8], [-0.35, -0.8], [0.35, 0.8], [0.35, -0.8]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.08, lz]} castShadow material={materials.stone}>
              <boxGeometry args={[0.06, 0.16, 0.06]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Side table */}
      <mesh position={[3, 0.3, -5]} castShadow material={materials.stone}>
        <cylinderGeometry args={[0.3, 0.3, 0.4, 16]} />
      </mesh>

      {/* === DRIVEWAY === */}
      <mesh position={[-8, 0.02, 14]} receiveShadow material={materials.stone}>
        <boxGeometry args={[6, 0.04, 8]} />
      </mesh>

      {/* Driveway accent lines */}
      {[-10, -8, -6].map((x, i) => (
        <mesh key={`drive-line-${i}`} position={[x, 0.05, 14]} receiveShadow material={materials.concreteDark}>
          <boxGeometry args={[0.08, 0.02, 7.5]} />
        </mesh>
      ))}

      {/* === PATHWAY === */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={`path-${i}`} position={[6 - i * 0.8, 0.03, 8 + i * 1.2]} receiveShadow material={materials.stone}>
          <boxGeometry args={[0.7, 0.04, 0.7]} />
        </mesh>
      ))}
    </group>
  );
}

// Stylized Trees
function Trees({ wireframe = false }: { wireframe?: boolean }) {
  const treePositions: [number, number, number][] = [
    [-14, 0, -8],
    [-15, 0, 2],
    [-13, 0, 10],
    [12, 0, -14],
    [14, 0, -6],
    [-12, 0, -14],
  ];

  const foliageMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#4a6741',
    roughness: 0.9,
    metalness: 0,
    wireframe
  }), [wireframe]);

  const trunkMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#4a3728',
    roughness: 0.9,
    metalness: 0,
    wireframe
  }), [wireframe]);

  return (
    <group>
      {treePositions.map((pos, i) => {
        const scale = 0.8 + Math.random() * 0.4;
        return (
          <group key={i} position={pos} scale={scale}>
            {/* Trunk */}
            <mesh position={[0, 1.5, 0]} castShadow material={trunkMaterial}>
              <cylinderGeometry args={[0.15, 0.25, 3, 8]} />
            </mesh>
            {/* Foliage layers */}
            <mesh position={[0, 4, 0]} castShadow material={foliageMaterial}>
              <coneGeometry args={[1.8, 3, 8]} />
            </mesh>
            <mesh position={[0, 5.5, 0]} castShadow material={foliageMaterial}>
              <coneGeometry args={[1.4, 2.5, 8]} />
            </mesh>
            <mesh position={[0, 6.8, 0]} castShadow material={foliageMaterial}>
              <coneGeometry args={[1, 2, 8]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// Shrubs for landscaping
function Shrubs({ wireframe = false }: { wireframe?: boolean }) {
  const positions: [number, number, number][] = [
    [-3, 0.5, 6], [-1.5, 0.45, 6], [0, 0.5, 6], [1.5, 0.45, 6], [3, 0.5, 6],
    [-10.8, 0.4, -2], [-10.8, 0.35, 0], [-10.8, 0.4, 2],
  ];

  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#3d5a35',
    roughness: 0.95,
    metalness: 0,
    wireframe
  }), [wireframe]);

  return (
    <group>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos} castShadow material={material}>
          <sphereGeometry args={[0.35 + (i % 3) * 0.05, 8, 6]} />
        </mesh>
      ))}
    </group>
  );
}

// Ground with multiple zones
function Ground({ wireframe = false }: { wireframe?: boolean }) {
  const grassMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: COLORS.grass,
    roughness: 0.95,
    metalness: 0,
    wireframe
  }), [wireframe]);

  return (
    <group>
      {/* Main grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={grassMaterial}>
        <planeGeometry args={[80, 80]} />
      </mesh>
    </group>
  );
}

// Scene content
function SceneContent({ wireframe, showTrees }: { wireframe: boolean; showTrees: boolean }) {
  return (
    <>
      {/* Environment & Lighting */}
      <Sky
        distance={450000}
        sunPosition={[100, 20, 100]}
        inclination={0.6}
        azimuth={0.25}
        rayleigh={0.5}
      />

      <ambientLight intensity={0.5} color="#ffeedd" />

      {/* Main sun light */}
      <directionalLight
        position={[20, 30, 20]}
        intensity={2}
        castShadow
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-camera-far={80}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-bias={-0.0001}
        color="#fff5e6"
      />

      {/* Fill light */}
      <directionalLight
        position={[-10, 10, -10]}
        intensity={0.4}
        color="#e6f0ff"
      />

      {/* Rim light */}
      <directionalLight
        position={[-20, 15, 10]}
        intensity={0.3}
        color="#fff0dd"
      />

      <Suspense fallback={null}>
        <ModernHouse wireframe={wireframe} />
        {showTrees && <Trees wireframe={wireframe} />}
        <Shrubs wireframe={wireframe} />
      </Suspense>

      <Ground wireframe={wireframe} />

      <ContactShadows
        position={[0, 0.001, 0]}
        opacity={0.35}
        scale={60}
        blur={2.5}
        far={15}
        color="#1a2a1a"
      />

      {/* Subtle clouds */}
      <Cloud position={[-30, 25, -40]} speed={0.1} opacity={0.3} />
      <Cloud position={[40, 30, -30]} speed={0.15} opacity={0.25} />

      <OrbitControls
        makeDefault
        minDistance={12}
        maxDistance={60}
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI / 2.15}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        target={[0, 2, 0]}
      />
    </>
  );
}

// View presets
const VIEW_PRESETS = [
  { name: 'Front', position: [0, 8, 25] as [number, number, number] },
  { name: 'Aerial', position: [20, 25, 20] as [number, number, number] },
  { name: 'Pool', position: [15, 6, -15] as [number, number, number] },
  { name: 'Entry', position: [12, 5, 15] as [number, number, number] },
];

// Control Panel - Premium Design
function ControlPanel({
  wireframe,
  setWireframe,
  showTrees,
  setShowTrees,
  onViewChange,
  activeView,
}: {
  wireframe: boolean;
  setWireframe: (v: boolean) => void;
  showTrees: boolean;
  setShowTrees: (v: boolean) => void;
  onViewChange: (view: string) => void;
  activeView: string;
}) {
  return (
    <div className="absolute left-5 top-5 flex flex-col gap-4">
      {/* Logo */}
      <div className="bg-white rounded-2xl shadow-xl px-5 py-4 border border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center shadow-lg">
            <Home className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 tracking-tight">ArchViz</h1>
            <p className="text-[11px] text-slate-400 font-medium uppercase tracking-widest">Modern Residence</p>
          </div>
        </div>
      </div>

      {/* View Controls */}
      <div className="bg-white rounded-2xl shadow-xl p-4 border border-slate-100">
        <div className="flex items-center gap-2 mb-3">
          <Camera className="w-3.5 h-3.5 text-slate-400" />
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Camera Views</h3>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {VIEW_PRESETS.map((view) => (
            <button
              key={view.name}
              onClick={() => onViewChange(view.name)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeView === view.name
                  ? 'bg-slate-900 text-white shadow-lg'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {view.name}
            </button>
          ))}
        </div>
      </div>

      {/* Display Options */}
      <div className="bg-white rounded-2xl shadow-xl p-4 border border-slate-100">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-3.5 h-3.5 text-slate-400" />
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Display</h3>
        </div>

        <div className="space-y-2">
          <button
            onClick={() => setWireframe(!wireframe)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
              wireframe
                ? 'bg-slate-900 text-white'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
            <span className="text-xs font-semibold">Wireframe</span>
          </button>

          <button
            onClick={() => setShowTrees(!showTrees)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
              showTrees
                ? 'bg-slate-900 text-white'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <TreePine className="w-4 h-4" />
            <span className="text-xs font-semibold">Landscape</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Specs Panel - Premium Design
function SpecsPanel() {
  const specs = [
    { label: 'Living Area', value: '4,200', unit: 'sq ft' },
    { label: 'Bedrooms', value: '4', unit: 'rooms' },
    { label: 'Bathrooms', value: '3.5', unit: 'baths' },
    { label: 'Lot Size', value: '0.45', unit: 'acres' },
  ];

  const features = ['Open Plan', 'Pool', 'Smart Home', '2-Car Garage'];

  return (
    <div className="absolute right-5 top-5 w-72">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-5 py-4">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Property Overview</p>
          <h2 className="text-white font-bold text-lg">Villa Moderna</h2>
        </div>

        {/* Stats */}
        <div className="p-4">
          <div className="grid grid-cols-2 gap-3">
            {specs.map((spec, i) => (
              <div key={i} className="bg-slate-50 rounded-xl p-3">
                <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{spec.label}</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-bold text-slate-900">{spec.value}</span>
                  <span className="text-[10px] text-slate-400">{spec.unit}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">Key Features</p>
            <div className="flex flex-wrap gap-2">
              {features.map((feature) => (
                <span
                  key={feature}
                  className="px-3 py-1.5 bg-slate-900 text-white text-[11px] font-semibold rounded-full"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Design Style */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2">Architecture</p>
            <p className="text-sm text-slate-600">Contemporary Minimalist with L-shaped layout, cantilever design, and indoor-outdoor integration.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Navigation hint
function NavigationHint() {
  return (
    <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
      <div className="bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-xl border border-slate-100">
        <div className="flex items-center gap-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
              <span className="text-[10px] font-bold text-slate-500">L</span>
            </div>
            <span className="text-slate-500 font-medium">Rotate</span>
          </div>
          <div className="w-px h-4 bg-slate-200" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
              <span className="text-[10px] font-bold text-slate-500">�scroll</span>
            </div>
            <span className="text-slate-500 font-medium">Zoom</span>
          </div>
          <div className="w-px h-4 bg-slate-200" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
              <span className="text-[10px] font-bold text-slate-500">R</span>
            </div>
            <span className="text-slate-500 font-medium">Pan</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main component
export function ArchitectScene() {
  const [wireframe, setWireframe] = useState(false);
  const [showTrees, setShowTrees] = useState(true);
  const [activeView, setActiveView] = useState('Aerial');
  const [cameraKey, setCameraKey] = useState(0);

  const currentView = VIEW_PRESETS.find(v => v.name === activeView) || VIEW_PRESETS[1];

  const handleViewChange = (viewName: string) => {
    setActiveView(viewName);
    setCameraKey(k => k + 1);
  };

  return (
    <div className="relative w-full h-full bg-slate-100">
      <Canvas
        key={cameraKey}
        camera={{
          position: currentView.position,
          fov: 40,
          near: 0.1,
          far: 1000,
        }}
        shadows="soft"
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        dpr={[1, 2]}
      >
        <SceneContent wireframe={wireframe} showTrees={showTrees} />
      </Canvas>

      <ControlPanel
        wireframe={wireframe}
        setWireframe={setWireframe}
        showTrees={showTrees}
        setShowTrees={setShowTrees}
        onViewChange={handleViewChange}
        activeView={activeView}
      />

      <SpecsPanel />
      <NavigationHint />
    </div>
  );
}
