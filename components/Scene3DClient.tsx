'use client';

import { Suspense, useMemo, useRef, useState, useEffect, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { ACESFilmicToneMapping, LinearSRGBColorSpace } from 'three';
import * as THREE from 'three';
import { toast } from 'sonner';
import { useConversation } from '@elevenlabs/react';
import { Phone, PhoneOff } from 'lucide-react';
import { Text, Billboard } from '@react-three/drei';

// Types
interface CharacterData {
  id: string;
  name: string;
  position: [number, number, number];
  rotation: number;
  scale: number;
}

interface LightData {
  position: [number, number, number];
  rotation: number;
  intensity: number;
  angle: number;
}

interface CameraData {
  position: [number, number, number];
  target: [number, number, number];
}

interface SceneState {
  characters: CharacterData[];
  light: LightData;
  camera: CameraData;
  selectedId: string | null;
}

// Character component with click handling and jump animation
function Character({
  data,
  isSelected,
  onSelect,
  jumpTrigger
}: {
  data: CharacterData;
  isSelected: boolean;
  onSelect: () => void;
  jumpTrigger: number;
}) {
  const { scene } = useGLTF('/models/Professor_Sproutling_1122205246_texture.glb');
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const groupRef = useRef<THREE.Group>(null);
  const jumpRef = useRef({ active: false, velocity: 0, baseY: data.position[1] });
  const lastJumpTrigger = useRef(jumpTrigger);

  // Update base Y when position changes
  useEffect(() => {
    jumpRef.current.baseY = data.position[1];
  }, [data.position[1]]);

  // Handle jump trigger
  useEffect(() => {
    if (jumpTrigger > lastJumpTrigger.current) {
      jumpRef.current.active = true;
      jumpRef.current.velocity = 0.15; // Jump velocity
    }
    lastJumpTrigger.current = jumpTrigger;
  }, [jumpTrigger]);

  // Animate jump
  useFrame(() => {
    if (!groupRef.current || !jumpRef.current.active) return;

    const jump = jumpRef.current;
    const currentY = groupRef.current.position.y;

    // Apply velocity and gravity
    groupRef.current.position.y += jump.velocity;
    jump.velocity -= 0.008; // Gravity

    // Check if landed
    if (currentY <= jump.baseY && jump.velocity < 0) {
      groupRef.current.position.y = jump.baseY;
      jump.active = false;
      jump.velocity = 0;
    }
  });

  return (
    <group
      ref={groupRef}
      position={data.position}
      rotation={[0, data.rotation, 0]}
      scale={data.scale * 2}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <primitive
        object={clonedScene}
        castShadow
        receiveShadow
      />
      {/* Selection indicator */}
      {isSelected && (
        <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.8, 1, 32]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
        </mesh>
      )}
      {/* Floating name tag */}
      <Billboard position={[0, 1.8, 0]} follow={true} lockX={false} lockY={false} lockZ={false}>
        <Text
          fontSize={0.15}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="black"
        >
          {data.name}
        </Text>
      </Billboard>
    </group>
  );
}

function Stage() {
  const { scene } = useGLTF('/models/theatre_stage_for_a_c_1122211051_texture.glb');

  return (
    <primitive
      object={scene}
      position={[0, 0, 0]}
      scale={12}
      receiveShadow
    />
  );
}

useGLTF.preload('/models/theatre_stage_for_a_c_1122211051_texture.glb');

function DustParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 200;

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const y = Math.random() * 10 + 2;
      const t = (12 - y) / 12;
      const radius = t * 3;
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * radius;

      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * r;

      velocities[i * 3] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.003;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }

    return { positions, velocities };
  }, []);

  useFrame(() => {
    if (!particlesRef.current) return;
    const posArray = particlesRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      posArray[i * 3] += velocities[i * 3];
      posArray[i * 3 + 1] += velocities[i * 3 + 1];
      posArray[i * 3 + 2] += velocities[i * 3 + 2];

      const y = posArray[i * 3 + 1];
      if (y > 12 || y < 2) velocities[i * 3 + 1] *= -1;

      const t = (12 - y) / 12;
      const maxRadius = t * 3;
      const x = posArray[i * 3];
      const z = posArray[i * 3 + 2];
      const currentRadius = Math.sqrt(x * x + z * z);

      if (currentRadius > maxRadius) {
        velocities[i * 3] *= -1;
        velocities[i * 3 + 2] *= -1;
      }
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ffffff"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Spotlight({ light, isSelected, onSelect }: { light: LightData; isSelected: boolean; onSelect: () => void }) {
  return (
    <group position={light.position}>
      <pointLight
        intensity={light.intensity}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Light bulb/sphere for selection */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
      >
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial
          color={isSelected ? "#3b82f6" : "#ffee88"}
        />
      </mesh>

      <DustParticles />
    </group>
  );
}

// Front fill light (separate from main spotlight)
function FillLight() {
  return (
    <spotLight
      position={[0, 4, 8]}
      angle={0.6}
      penumbra={0.5}
      intensity={100}
      color="#fff8e7"
    />
  );
}

// Click handler for deselection
function ClickHandler({ onDeselect }: { onDeselect: () => void }) {
  return (
    <mesh
      position={[0, -10, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      onClick={onDeselect}
    >
      <planeGeometry args={[100, 100]} />
      <meshBasicMaterial visible={false} />
    </mesh>
  );
}

// Camera tracker to save camera position
function CameraTracker({ onCameraChange }: { onCameraChange: (pos: [number, number, number], target: [number, number, number]) => void }) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  useFrame(() => {
    if (camera) {
      const pos: [number, number, number] = [camera.position.x, camera.position.y, camera.position.z];
      // Get target from controls if available
      const target: [number, number, number] = controlsRef.current
        ? [controlsRef.current.target.x, controlsRef.current.target.y, controlsRef.current.target.z]
        : [0, 1.5, 0];
      onCameraChange(pos, target);
    }
  });

  return null;
}

// UI Panel Component
function ControlPanel({
  state,
  onUpdateCharacter,
  onUpdateLight,
  onDeselect,
  onSave,
  isSaving
}: {
  state: SceneState;
  onUpdateCharacter: (id: string, updates: Partial<CharacterData>) => void;
  onUpdateLight: (updates: Partial<LightData>) => void;
  onDeselect: () => void;
  onSave: () => void;
  isSaving: boolean;
}) {
  const selectedCharacter = state.characters.find(c => c.id === state.selectedId);
  const isLightSelected = state.selectedId === 'light';

  return (
    <div className="absolute left-4 top-4 w-72 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 p-4 text-white font-sans">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-white/90">Scene Controls</h2>
        <button
          onClick={onSave}
          disabled={isSaving}
          className="px-3 py-1 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 rounded text-xs font-medium transition-colors"
        >
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>

      {!state.selectedId && (
        <div className="space-y-3">
          <p className="text-white/50 text-sm">Click on a character or light to select it</p>
          <p className="text-white/40 text-xs">Camera position will be saved when you click Save</p>
        </div>
      )}

      {selectedCharacter && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-medium">{selectedCharacter.name}</h3>
            <button
              onClick={onDeselect}
              className="text-xs text-white/50 hover:text-white"
            >
              Deselect
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-white/60 block mb-1">Position X</label>
              <input
                type="range"
                min="-10"
                max="10"
                step="0.1"
                value={selectedCharacter.position[0]}
                onChange={(e) => onUpdateCharacter(selectedCharacter.id, {
                  position: [parseFloat(e.target.value), selectedCharacter.position[1], selectedCharacter.position[2]]
                })}
                className="w-full accent-blue-500"
              />
              <span className="text-xs text-white/40">{selectedCharacter.position[0].toFixed(1)}</span>
            </div>

            <div>
              <label className="text-xs text-white/60 block mb-1">Position Y</label>
              <input
                type="range"
                min="-5"
                max="10"
                step="0.1"
                value={selectedCharacter.position[1]}
                onChange={(e) => onUpdateCharacter(selectedCharacter.id, {
                  position: [selectedCharacter.position[0], parseFloat(e.target.value), selectedCharacter.position[2]]
                })}
                className="w-full accent-blue-500"
              />
              <span className="text-xs text-white/40">{selectedCharacter.position[1].toFixed(1)}</span>
            </div>

            <div>
              <label className="text-xs text-white/60 block mb-1">Position Z</label>
              <input
                type="range"
                min="-10"
                max="10"
                step="0.1"
                value={selectedCharacter.position[2]}
                onChange={(e) => onUpdateCharacter(selectedCharacter.id, {
                  position: [selectedCharacter.position[0], selectedCharacter.position[1], parseFloat(e.target.value)]
                })}
                className="w-full accent-blue-500"
              />
              <span className="text-xs text-white/40">{selectedCharacter.position[2].toFixed(1)}</span>
            </div>

            <div>
              <label className="text-xs text-white/60 block mb-1">Rotation</label>
              <input
                type="range"
                min={-Math.PI}
                max={Math.PI}
                step="0.1"
                value={selectedCharacter.rotation}
                onChange={(e) => onUpdateCharacter(selectedCharacter.id, {
                  rotation: parseFloat(e.target.value)
                })}
                className="w-full accent-blue-500"
              />
              <span className="text-xs text-white/40">{((selectedCharacter.rotation * 180) / Math.PI).toFixed(0)}°</span>
            </div>

            <div>
              <label className="text-xs text-white/60 block mb-1">Scale</label>
              <input
                type="range"
                min="0.1"
                max="2"
                step="0.1"
                value={selectedCharacter.scale}
                onChange={(e) => onUpdateCharacter(selectedCharacter.id, {
                  scale: parseFloat(e.target.value)
                })}
                className="w-full accent-blue-500"
              />
              <span className="text-xs text-white/40">{selectedCharacter.scale.toFixed(1)}</span>
            </div>
          </div>
        </div>
      )}

      {isLightSelected && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-medium">Spotlight</h3>
            <button
              onClick={onDeselect}
              className="text-xs text-white/50 hover:text-white"
            >
              Deselect
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-white/60 block mb-1">Position X</label>
              <input
                type="range"
                min="-10"
                max="10"
                step="0.5"
                value={state.light.position[0]}
                onChange={(e) => onUpdateLight({
                  position: [parseFloat(e.target.value), state.light.position[1], state.light.position[2]]
                })}
                className="w-full accent-yellow-500"
              />
              <span className="text-xs text-white/40">{state.light.position[0].toFixed(1)}</span>
            </div>

            <div>
              <label className="text-xs text-white/60 block mb-1">Height (Y)</label>
              <input
                type="range"
                min="5"
                max="20"
                step="0.5"
                value={state.light.position[1]}
                onChange={(e) => onUpdateLight({
                  position: [state.light.position[0], parseFloat(e.target.value), state.light.position[2]]
                })}
                className="w-full accent-yellow-500"
              />
              <span className="text-xs text-white/40">{state.light.position[1].toFixed(1)}</span>
            </div>

            <div>
              <label className="text-xs text-white/60 block mb-1">Position Z</label>
              <input
                type="range"
                min="-10"
                max="10"
                step="0.5"
                value={state.light.position[2]}
                onChange={(e) => onUpdateLight({
                  position: [state.light.position[0], state.light.position[1], parseFloat(e.target.value)]
                })}
                className="w-full accent-yellow-500"
              />
              <span className="text-xs text-white/40">{state.light.position[2].toFixed(1)}</span>
            </div>

            <div>
              <label className="text-xs text-white/60 block mb-1">Rotation</label>
              <input
                type="range"
                min={-Math.PI}
                max={Math.PI}
                step="0.1"
                value={state.light.rotation}
                onChange={(e) => onUpdateLight({
                  rotation: parseFloat(e.target.value)
                })}
                className="w-full accent-yellow-500"
              />
              <span className="text-xs text-white/40">{((state.light.rotation * 180) / Math.PI).toFixed(0)}°</span>
            </div>

            <div>
              <label className="text-xs text-white/60 block mb-1">Intensity</label>
              <input
                type="range"
                min="50"
                max="500"
                step="10"
                value={state.light.intensity}
                onChange={(e) => onUpdateLight({
                  intensity: parseFloat(e.target.value)
                })}
                className="w-full accent-yellow-500"
              />
              <span className="text-xs text-white/40">{state.light.intensity}</span>
            </div>

            <div>
              <label className="text-xs text-white/60 block mb-1">Angle</label>
              <input
                type="range"
                min="0.2"
                max="1"
                step="0.05"
                value={state.light.angle}
                onChange={(e) => onUpdateLight({
                  angle: parseFloat(e.target.value)
                })}
                className="w-full accent-yellow-500"
              />
              <span className="text-xs text-white/40">{state.light.angle.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Scene3DClient() {
  const [state, setState] = useState<SceneState>({
    characters: [
      { id: 'char1', name: 'Bramble', position: [-2, 2, 0], rotation: 0, scale: 1 },
      { id: 'char2', name: 'Thistle', position: [2, 2, 0], rotation: 0, scale: 1 },
    ],
    light: {
      position: [0, 12, 0],
      rotation: 0,
      intensity: 300,
      angle: 0.5,
    },
    camera: {
      position: [0, 5, 16],
      target: [0, 1.5, 0],
    },
    selectedId: null,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [jumpTriggers, setJumpTriggers] = useState<Record<string, number>>({ char1: 0, char2: 0 });
  const cameraRef = useRef<{ position: [number, number, number]; target: [number, number, number] }>({
    position: [0, 5, 16],
    target: [0, 1.5, 0],
  });

  // ElevenLabs conversation
  const conversation = useConversation({
    onConnect: () => {
      console.log('✅ ElevenLabs connected');
      toast.success('Voice connected');
    },
    onDisconnect: () => {
      console.log('❌ ElevenLabs disconnected');
      toast.info('Voice disconnected');
    },
    onError: (error) => {
      console.error('ElevenLabs error:', error);
      toast.error('Voice error');
    },
    onMessage: (message) => {
      console.log('📨 Message:', message);
    },
    clientTools: {
      make_bramble_jump: async () => {
        console.log('🔧 make_bramble_jump');
        setJumpTriggers(prev => ({ ...prev, char1: prev.char1 + 1 }));
        return 'Bramble jumped!';
      },
      make_thistle_jump: async () => {
        console.log('🔧 make_thistle_jump');
        setJumpTriggers(prev => ({ ...prev, char2: prev.char2 + 1 }));
        return 'Thistle jumped!';
      },
      make_both_jump: async () => {
        console.log('🔧 make_both_jump');
        setJumpTriggers(prev => ({ char1: prev.char1 + 1, char2: prev.char2 + 1 }));
        return 'Both characters jumped!';
      }
    }
  });

  const handleStartConversation = useCallback(async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      const agentId = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;
      if (!agentId) {
        toast.error('Agent ID not configured');
        return;
      }
      await conversation.startSession({ agentId });
    } catch (error) {
      console.error('Failed to start:', error);
      toast.error('Failed to start voice');
    }
  }, [conversation]);

  const handleEndConversation = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  // Load stage data on mount
  useEffect(() => {
    fetch('/api/stage')
      .then(res => res.json())
      .then(data => {
        if (data.characters && data.light) {
          setState(prev => ({
            ...prev,
            characters: data.characters,
            light: { ...prev.light, ...data.light, rotation: data.light.rotation || 0 },
            camera: data.camera || prev.camera,
          }));
          if (data.camera) {
            cameraRef.current = data.camera;
          }
        }
      })
      .catch(console.error);
  }, []);

  const handleCameraChange = (pos: [number, number, number], target: [number, number, number]) => {
    cameraRef.current = { position: pos, target };
  };

  const handleSelect = (id: string) => {
    setState(prev => ({ ...prev, selectedId: id }));
  };

  const handleDeselect = () => {
    setState(prev => ({ ...prev, selectedId: null }));
  };

  const handleUpdateCharacter = (id: string, updates: Partial<CharacterData>) => {
    setState(prev => ({
      ...prev,
      characters: prev.characters.map(c =>
        c.id === id ? { ...c, ...updates } : c
      ),
    }));
  };

  const handleUpdateLight = (updates: Partial<LightData>) => {
    setState(prev => ({
      ...prev,
      light: { ...prev.light, ...updates },
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/stage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          characters: state.characters,
          light: state.light,
          camera: cameraRef.current,
        }),
      });
      if (res.ok) {
        toast.success('Stage saved successfully');
      } else {
        toast.error('Failed to save stage');
      }
    } catch (error) {
      console.error('Failed to save:', error);
      toast.error('Failed to save stage');
    }
    setIsSaving(false);
  };

  return (
    <div className="relative w-full h-full">
      <Canvas
        camera={{
          position: state.camera.position,
          fov: 50,
        }}
        className="w-full h-full"
        gl={{
          antialias: true,
          toneMapping: ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          outputColorSpace: LinearSRGBColorSpace,
        }}
        dpr={[1, 2]}
        shadows="soft"
      >
        <color attach="background" args={['#0a0a0f']} />
        <ambientLight intensity={0.8} color="#ffffff" />

        <CameraTracker onCameraChange={handleCameraChange} />

        <Spotlight
          light={state.light}
          isSelected={state.selectedId === 'light'}
          onSelect={() => handleSelect('light')}
        />
        <FillLight />

        <Suspense fallback={null}>
          <Stage />
        </Suspense>

        <Suspense fallback={null}>
          {state.characters.map((char) => (
            <Character
              key={char.id}
              data={char}
              isSelected={state.selectedId === char.id}
              onSelect={() => handleSelect(char.id)}
              jumpTrigger={jumpTriggers[char.id] || 0}
            />
          ))}
        </Suspense>

        <ClickHandler onDeselect={handleDeselect} />

        <OrbitControls
          makeDefault
          minDistance={5}
          maxDistance={30}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.2}
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
          target={state.camera.target}
        />
      </Canvas>

      <ControlPanel
        state={state}
        onUpdateCharacter={handleUpdateCharacter}
        onUpdateLight={handleUpdateLight}
        onDeselect={handleDeselect}
        onSave={handleSave}
        isSaving={isSaving}
      />

      {/* Voice Control Button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        {conversation.status === 'connected' && (
          <div className="text-white/70 text-sm mb-2 bg-black/50 px-3 py-1 rounded-full">
            {conversation.isSpeaking ? '🎙️ Speaking...' : '👂 Listening...'}
          </div>
        )}
        <button
          onClick={conversation.status === 'connected' ? handleEndConversation : handleStartConversation}
          className={`
            flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all shadow-lg
            ${conversation.status === 'connected'
              ? 'bg-red-600 hover:bg-red-500 text-white'
              : 'bg-green-600 hover:bg-green-500 text-white'
            }
          `}
        >
          {conversation.status === 'connected' ? (
            <>
              <PhoneOff className="w-5 h-5" />
              End Call
            </>
          ) : (
            <>
              <Phone className="w-5 h-5" />
              Talk to Professor
            </>
          )}
        </button>
      </div>
    </div>
  );
}

useGLTF.preload('/models/Professor_Sproutling_1122205246_texture.glb');
