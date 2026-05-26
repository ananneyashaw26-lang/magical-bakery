'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import {
  Float,
  Environment,
  Stars,
  Cloud,
  MeshDistortMaterial,
  MeshWobbleMaterial,
  Sparkles,
} from '@react-three/drei';
import * as THREE from 'three';

/* ====== ICE CREAM TOWER ====== */
function IceCreamTower() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15 + 0.5;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef} position={[0, 0.5, 0]}>
        {/* Cone */}
        <mesh position={[0, -1.2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.8, 2, 32]} />
          <meshStandardMaterial color="#D4A574" roughness={0.6} />
        </mesh>
        {/* Waffle texture rings */}
        {[0, 0.3, 0.6].map((y, i) => (
          <mesh key={i} position={[0, -0.6 + y, 0]} rotation={[Math.PI, 0, 0]}>
            <torusGeometry args={[0.5 - i * 0.1, 0.03, 8, 32]} />
            <meshStandardMaterial color="#C4955A" roughness={0.8} />
          </mesh>
        ))}
        {/* Scoop 1 - Strawberry */}
        <mesh position={[0, 0.2, 0]}>
          <sphereGeometry args={[0.85, 32, 32]} />
          <MeshDistortMaterial
            color="#FF4F87"
            roughness={0.3}
            metalness={0.1}
            distort={0.15}
            speed={2}
          />
        </mesh>
        {/* Scoop 2 - Vanilla */}
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.75, 32, 32]} />
          <MeshDistortMaterial
            color="#FFF2E7"
            roughness={0.25}
            metalness={0.05}
            distort={0.12}
            speed={1.5}
          />
        </mesh>
        {/* Scoop 3 - Chocolate */}
        <mesh position={[0, 2.1, 0]}>
          <sphereGeometry args={[0.65, 32, 32]} />
          <MeshDistortMaterial
            color="#5C3A2E"
            roughness={0.35}
            metalness={0.15}
            distort={0.1}
            speed={2.5}
          />
        </mesh>
        {/* Cherry on top */}
        <mesh position={[0, 2.8, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#FF2E63" roughness={0.2} metalness={0.3} />
        </mesh>
        {/* Cherry stem */}
        <mesh position={[0.05, 3.1, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#2D5016" />
        </mesh>
        {/* Dripping sauce */}
        {[0, 1.2, 2.4, 3.6, 5].map((angle, i) => (
          <mesh
            key={`drip-${i}`}
            position={[
              Math.cos(angle) * 0.7,
              0.6 - i * 0.15,
              Math.sin(angle) * 0.7,
            ]}
          >
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial
              color="#E6A15A"
              roughness={0.1}
              metalness={0.4}
              transparent
              opacity={0.9}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

/* ====== FLOATING DONUT ====== */
function FloatingDonut({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.3 * speed;
      ref.current.rotation.z = state.clock.elapsedTime * 0.2 * speed;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
    }
  });

  return (
    <Float speed={speed * 2} rotationIntensity={0.4}>
      <mesh ref={ref} position={position}>
        <torusGeometry args={[0.35, 0.18, 16, 32]} />
        <MeshWobbleMaterial
          color={color}
          roughness={0.3}
          metalness={0.1}
          factor={0.1}
          speed={speed}
        />
      </mesh>
    </Float>
  );
}

/* ====== CHOCOLATE HOUSE ====== */
function ChocolateHouse({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      {/* Base */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#5C3A2E" roughness={0.7} />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 1.1, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.7, 0.7, 4]} />
        <meshStandardMaterial color="#3B1F1F" roughness={0.5} />
      </mesh>
      {/* Door */}
      <mesh position={[0, 0.25, 0.41]}>
        <planeGeometry args={[0.2, 0.35]} />
        <meshStandardMaterial color="#E6A15A" emissive="#E6A15A" emissiveIntensity={0.3} />
      </mesh>
      {/* Windows */}
      {[-0.2, 0.2].map((x, i) => (
        <mesh key={i} position={[x, 0.55, 0.41]}>
          <planeGeometry args={[0.12, 0.12]} />
          <meshStandardMaterial
            color="#FFD700"
            emissive="#FFD700"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
      {/* Dripping frosting */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={`frost-${i}`}
          position={[
            Math.cos((i * Math.PI) / 2) * 0.4,
            0.78,
            Math.sin((i * Math.PI) / 2) * 0.4,
          ]}
        >
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#FFF2E7" roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

/* ====== CANDY CANE ====== */
function CandyCane({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.04, 0.04, 1.2, 8]} />
        <meshStandardMaterial color="#FF2E63" roughness={0.3} />
      </mesh>
      {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((y, i) => (
        i % 2 === 0 && (
          <mesh key={i} position={[0, -0.5 + y, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.1, 8]} />
            <meshStandardMaterial color="white" roughness={0.2} />
          </mesh>
        )
      ))}
    </group>
  );
}

/* ====== MARSHMALLOW TREE ====== */
function MarshmallowTree({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={ref} position={position}>
      {/* Trunk - pretzel stick */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.8, 8]} />
        <meshStandardMaterial color="#8B6914" roughness={0.8} />
      </mesh>
      {/* Marshmallow top */}
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <MeshWobbleMaterial color="#FFE4E8" roughness={0.2} factor={0.15} speed={1} />
      </mesh>
      <mesh position={[0.2, 0.85, 0.15]}>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshStandardMaterial color="#FFD4DC" roughness={0.2} />
      </mesh>
      <mesh position={[-0.15, 0.9, -0.1]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color="#FFC8D4" roughness={0.2} />
      </mesh>
    </group>
  );
}

/* ====== FLOATING BROWNIE ====== */
function FloatingBrownie({ position, speed = 1 }: { position: [number, number, number]; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.5 * speed;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.7 * speed) * 0.2;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.3}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[0.4, 0.2, 0.4]} />
        <meshStandardMaterial color="#2A1515" roughness={0.8} />
      </mesh>
    </Float>
  );
}

/* ====== CARAMEL RIVER ====== */
function CaramelRiver() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current && ref.current.material instanceof THREE.MeshStandardMaterial) {
      const mat = ref.current.material;
      mat.emissiveIntensity = 0.2 + Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <mesh ref={ref} position={[0, -0.3, -2]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[12, 1.5, 32, 32]} />
      <MeshDistortMaterial
        color="#E6A15A"
        emissive="#E6A15A"
        emissiveIntensity={0.2}
        roughness={0.1}
        metalness={0.6}
        distort={0.2}
        speed={3}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

/* ====== CHOCOLATE FOUNTAIN ====== */
function ChocolateFountain({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.children.forEach((child, i) => {
        if (i > 2) {
          child.position.y = Math.sin(state.clock.elapsedTime * 2 + i) * 0.1 + 1.5;
        }
      });
    }
  });

  return (
    <group ref={ref} position={position}>
      {/* Base bowl */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.6, 0.3, 16]} />
        <meshStandardMaterial color="#8B6914" roughness={0.5} metalness={0.3} />
      </mesh>
      {/* Middle pillar */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 1, 8]} />
        <meshStandardMaterial color="#D4A574" roughness={0.4} />
      </mesh>
      {/* Top bowl */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.3, 0.35, 0.2, 16]} />
        <meshStandardMaterial color="#8B6914" roughness={0.5} metalness={0.3} />
      </mesh>
      {/* Chocolate stream particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI) / 4) * 0.25,
            1.5,
            Math.sin((i * Math.PI) / 4) * 0.25,
          ]}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial
            color="#3B1F1F"
            roughness={0.1}
            metalness={0.5}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ====== LOLLIPOP ====== */
function Lollipop({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 1, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.15}
          roughness={0.2}
          metalness={0.2}
        />
      </mesh>
      {/* Spiral decoration */}
      <mesh position={[0, 1.15, 0.01]}>
        <torusGeometry args={[0.15, 0.02, 8, 32]} />
        <meshStandardMaterial color="white" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

/* ====== GROUND ====== */
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial
        color="#D4A574"
        roughness={0.9}
        metalness={0.05}
      />
    </mesh>
  );
}

/* ====== CANDY PARTICLES ====== */
function CandyParticles() {
  const count = 60;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line react-hooks/purity
      pos[i * 3] = (Math.random() - 0.5) * 20;
      // eslint-disable-next-line react-hooks/purity
      pos[i * 3 + 1] = Math.random() * 10;
      // eslint-disable-next-line react-hooks/purity
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (ref.current) {
      const positions = ref.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += 0.005;
        if (positions[i * 3 + 1] > 10) {
          positions[i * 3 + 1] = -1;
        }
      }
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#FFD700"
        size={0.08}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

/* ====== MOUSE LIGHT ====== */
function MouseLight() {
  const lightRef = useRef<THREE.PointLight>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (lightRef.current) {
      const x = (state.pointer.x * viewport.width) / 2;
      const y = (state.pointer.y * viewport.height) / 2;
      lightRef.current.position.set(x, y + 3, 5);
    }
  });

  return (
    <pointLight
      ref={lightRef}
      color="#FF4F87"
      intensity={2}
      distance={15}
      decay={2}
    />
  );
}

/* ====== MAIN SCENE ====== */
export function ChocolateVillageScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
    }
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} color="#FFF2E7" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.2}
        color="#FFF2E7"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-5, 5, -5]} intensity={0.8} color="#FF4F87" />
      <pointLight position={[5, 3, -3]} intensity={0.6} color="#A855F7" />
      <pointLight position={[0, 2, 5]} intensity={0.5} color="#E6A15A" />
      <MouseLight />

      {/* Environment */}
      <Environment preset="sunset" />
      <Stars radius={50} depth={50} count={1000} factor={3} saturation={0.5} fade speed={0.5} />
      <fog attach="fog" args={['#2A1515', 8, 30]} />

      {/* Sparkles */}
      <Sparkles count={100} scale={15} size={3} speed={0.5} color="#FFD700" />
      <Sparkles count={50} scale={12} size={2} speed={0.3} color="#FF4F87" />

      {/* Clouds */}
      <Cloud position={[-4, 6, -5]} speed={0.2} opacity={0.3} color="#FFE4E8" />
      <Cloud position={[4, 7, -8]} speed={0.15} opacity={0.2} color="#FFF2E7" />
      <Cloud position={[0, 8, -10]} speed={0.1} opacity={0.25} color="#FFD4DC" />

      <group ref={groupRef}>
        {/* Main Ice Cream Tower */}
        <IceCreamTower />

        {/* Ground */}
        <Ground />

        {/* Caramel River */}
        <CaramelRiver />

        {/* Chocolate Village */}
        <ChocolateHouse position={[-3, 0, -3]} scale={1} />
        <ChocolateHouse position={[-5, 0, -4]} scale={0.8} />
        <ChocolateHouse position={[3, 0, -4]} scale={0.9} />
        <ChocolateHouse position={[5, 0, -3]} scale={0.7} />
        <ChocolateHouse position={[-1.5, 0, -5]} scale={1.1} />
        <ChocolateHouse position={[1.5, 0, -6]} scale={0.85} />

        {/* Chocolate Fountain */}
        <ChocolateFountain position={[0, -0.5, -3]} />

        {/* Floating Donuts */}
        <FloatingDonut position={[-3, 3, 1]} color="#FF4F87" speed={0.8} />
        <FloatingDonut position={[3.5, 4, -1]} color="#A855F7" speed={1.2} />
        <FloatingDonut position={[-2, 5, -2]} color="#E6A15A" speed={0.6} />
        <FloatingDonut position={[4, 2.5, 2]} color="#FF2E63" speed={1} />

        {/* Floating Brownies */}
        <FloatingBrownie position={[2, 3.5, 1.5]} speed={0.7} />
        <FloatingBrownie position={[-4, 2, 0]} speed={0.9} />

        {/* Candy Canes */}
        <CandyCane position={[-2, 0, 1]} />
        <CandyCane position={[2, 0, 1.5]} />
        <CandyCane position={[-4, 0, -1]} />
        <CandyCane position={[4, 0, -1.5]} />

        {/* Marshmallow Trees */}
        <MarshmallowTree position={[-3, 0, 0]} />
        <MarshmallowTree position={[3, 0, 0.5]} />
        <MarshmallowTree position={[-5, 0, -2]} />
        <MarshmallowTree position={[5, 0, -2]} />

        {/* Lollipops */}
        <Lollipop position={[-1, 0, 2]} color="#FF4F87" />
        <Lollipop position={[1.5, 0, 2.5]} color="#A855F7" />
        <Lollipop position={[-3.5, 0, 1.5]} color="#FF2E63" />
        <Lollipop position={[4.5, 0, 1]} color="#E6A15A" />
      </group>

      {/* Candy Particles */}
      <CandyParticles />
    </>
  );
}
