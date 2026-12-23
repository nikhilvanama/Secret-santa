import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function HeroOrnament3D() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.rotation.y += delta * 0.28;
    g.position.y = Math.sin(t * 1.1) * 0.14 + 0.35;
  });

  return (
    <group ref={groupRef} position={[0, 0.35, -1.5]}>
      {/* Main Crimson Glass/Lacquered Bauble */}
      <mesh castShadow>
        <sphereGeometry args={[1.05, 48, 48]} />
        <meshPhysicalMaterial
          color="#7f1d1d"
          roughness={0.14}
          metalness={0.35}
          clearcoat={1}
          clearcoatRoughness={0.08}
          reflectivity={0.9}
        />
      </mesh>

      {/* Equator Champagne Gold Band */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.055, 0.032, 16, 64]} />
        <meshPhysicalMaterial color="#e5c158" roughness={0.18} metalness={0.9} />
      </mesh>

      {/* Subtle Diagonal Gold Ring */}
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.06, 0.018, 16, 64]} />
        <meshPhysicalMaterial color="#f3e5ab" roughness={0.2} metalness={0.88} />
      </mesh>

      {/* Ornament Crown Cap */}
      <mesh position={[0, 1.08, 0]}>
        <cylinderGeometry args={[0.18, 0.24, 0.2, 24]} />
        <meshPhysicalMaterial color="#d4af37" roughness={0.2} metalness={0.88} />
      </mesh>

      {/* Top Hanging Loop */}
      <mesh position={[0, 1.24, 0]}>
        <torusGeometry args={[0.1, 0.02, 12, 32]} />
        <meshPhysicalMaterial color="#f3e5ab" roughness={0.18} metalness={0.9} />
      </mesh>
    </group>
  );
}
