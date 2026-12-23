import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function createSignTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Rustic wood grain background
  const grad = ctx.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, '#5c3a21');
  grad.addColorStop(0.5, '#4a2e19');
  grad.addColorStop(1, '#3b2413');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle wood plank lines
  ctx.strokeStyle = 'rgba(20, 10, 4, 0.35)';
  ctx.lineWidth = 3;
  for (let y = 32; y < 256; y += 44) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + (Math.sin(y) * 4));
    ctx.stroke();
  }

  // Painted white script text
  ctx.fillStyle = '#fff9f0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 8;
  ctx.font = 'italic 600 58px Georgia, serif';
  ctx.fillText('Merry', 256, 86);
  ctx.fillText('Christmas', 256, 152);
  ctx.font = '40px Georgia, serif';
  ctx.fillText('♡', 256, 210);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function ChristmasTree3D({ position }: { position: [number, number, number] }) {
  const starRef = useRef<THREE.Mesh>(null);
  const lightsRef = useRef<THREE.Group>(null);

  const fairyLights = useMemo(() => {
    const pts: { pos: [number, number, number]; phase: number; color: string }[] = [];
    const tiers = [
      { y: 0.45, r: 1.15, count: 10 },
      { y: 1.1, r: 0.92, count: 9 },
      { y: 1.75, r: 0.68, count: 7 },
      { y: 2.35, r: 0.45, count: 5 },
    ];
    tiers.forEach((tier) => {
      for (let i = 0; i < tier.count; i++) {
        const angle = (i / tier.count) * Math.PI * 2 + tier.y;
        pts.push({
          pos: [
            Math.cos(angle) * tier.r,
            tier.y,
            Math.sin(angle) * tier.r,
          ],
          phase: Math.random() * Math.PI * 2,
          color: i % 4 === 0 ? '#ef4444' : '#fde047',
        });
      }
    });
    return pts;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (starRef.current) {
      starRef.current.rotation.y = t * 0.6;
      const pulse = 1 + Math.sin(t * 2.5) * 0.08;
      starRef.current.scale.setScalar(pulse);
    }
    if (lightsRef.current) {
      lightsRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const phase = fairyLights[i]?.phase ?? 0;
        mat.emissiveIntensity = 1.2 + Math.sin(t * 3 + phase) * 0.9;
      });
    }
  });

  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.2, 0.28, 0.9, 12]} />
        <meshStandardMaterial color="#3d2616" roughness={0.9} />
      </mesh>

      {/* Pine Tiers + Snow Frost */}
      {[
        { y: 0.55, r: 1.35, h: 1.3 },
        { y: 1.25, r: 1.08, h: 1.2 },
        { y: 1.9, r: 0.8, h: 1.05 },
        { y: 2.48, r: 0.52, h: 0.9 },
      ].map((tier, idx) => (
        <group key={idx} position={[0, tier.y, 0]}>
          <mesh castShadow>
            <coneGeometry args={[tier.r, tier.h, 16]} />
            <meshStandardMaterial color="#123824" roughness={0.85} />
          </mesh>
          {/* Subtle snow cap on tier */}
          <mesh position={[0, 0.08, 0]}>
            <coneGeometry args={[tier.r * 0.86, tier.h * 0.82, 16]} />
            <meshStandardMaterial color="#d8e6f5" roughness={0.95} transparent opacity={0.22} />
          </mesh>
        </group>
      ))}

      {/* Twinkling Fairy Lights & Ornaments */}
      <group ref={lightsRef}>
        {fairyLights.map((light, i) => (
          <mesh key={i} position={light.pos}>
            <sphereGeometry args={[light.color === '#ef4444' ? 0.075 : 0.052, 12, 12]} />
            <meshStandardMaterial
              color={light.color}
              emissive={light.color === '#ef4444' ? '#991b1b' : '#f59e0b'}
              emissiveIntensity={1.6}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Glowing Tree Topper Star */}
      <mesh ref={starRef} position={[0, 3.08, 0]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial
          color="#fef08a"
          emissive="#fbbf24"
          emissiveIntensity={2.6}
          roughness={0.15}
          metalness={0.6}
        />
      </mesh>
      <pointLight position={[0, 2.2, 0.6]} color="#fbbf24" intensity={2.6} distance={6.5} />
    </group>
  );
}

function Snowman3D({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.z = Math.sin(t * 1.1) * 0.03;
    groupRef.current.rotation.y = 0.32 + Math.sin(t * 0.7) * 0.05;
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, 0.32, 0]}>
      {/* Bottom Body */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <sphereGeometry args={[0.52, 24, 24]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.85} />
      </mesh>
      {/* Middle Torso */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <sphereGeometry args={[0.39, 24, 24]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.85} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.58, 0]} castShadow>
        <sphereGeometry args={[0.29, 24, 24]} />
        <meshStandardMaterial color="#ffffff" roughness={0.82} />
      </mesh>

      {/* Red Knitted Scarf */}
      <mesh position={[0, 1.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.26, 0.07, 12, 24]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.85} />
      </mesh>
      <mesh position={[0.14, 1.08, 0.24]} rotation={[0.2, 0, -0.22]}>
        <boxGeometry args={[0.12, 0.38, 0.05]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.85} />
      </mesh>

      {/* Red Beanie Hat */}
      <mesh position={[0, 1.82, 0]} rotation={[-0.12, 0, -0.08]}>
        <sphereGeometry args={[0.27, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        <meshStandardMaterial color="#991b1b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.77, 0]} rotation={[Math.PI / 2 - 0.12, 0, -0.08]}>
        <torusGeometry args={[0.26, 0.05, 10, 24]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.9} />
      </mesh>
      <mesh position={[-0.04, 2.08, -0.04]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.95} />
      </mesh>

      {/* Carrot Nose */}
      <mesh position={[0, 1.56, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.045, 0.2, 12]} />
        <meshStandardMaterial color="#ea580c" roughness={0.6} />
      </mesh>

      {/* Coal Eyes & Buttons */}
      {[
        [-0.09, 1.65, 0.26],
        [0.09, 1.65, 0.26],
        [0, 1.15, 0.37],
        [0, 0.98, 0.38],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[i < 2 ? 0.026 : 0.032, 10, 10]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
      ))}

      {/* Stick Arms */}
      <mesh position={[-0.46, 1.15, 0]} rotation={[0, 0, 0.7]}>
        <cylinderGeometry args={[0.018, 0.024, 0.55, 8]} />
        <meshStandardMaterial color="#4a2e1b" roughness={0.95} />
      </mesh>
      <mesh position={[0.46, 1.15, 0]} rotation={[0, 0, -0.7]}>
        <cylinderGeometry args={[0.018, 0.024, 0.55, 8]} />
        <meshStandardMaterial color="#4a2e1b" roughness={0.95} />
      </mesh>
    </group>
  );
}

function LamppostAndSign3D({ position }: { position: [number, number, number] }) {
  const lanternLightRef = useRef<THREE.PointLight>(null);
  const signTex = useMemo(() => createSignTexture(), []);

  useFrame((state) => {
    if (!lanternLightRef.current) return;
    const t = state.clock.elapsedTime;
    // Warm organic lantern flicker
    lanternLightRef.current.intensity = 3.2 + Math.sin(t * 5.2) * 0.25 + Math.cos(t * 8.7) * 0.15;
  });

  return (
    <group position={position} rotation={[0, -0.35, 0]}>
      {/* Wooden Post */}
      <mesh position={[0, 1.25, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.14, 3.3, 12]} />
        <meshStandardMaterial color="#4a2e1b" roughness={0.92} />
      </mesh>
      {/* Snow cap on post */}
      <mesh position={[0, 2.91, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.95} />
      </mesh>

      {/* Wooden Signpost */}
      <group position={[-0.12, 1.55, 0.14]} rotation={[0, 0, -0.04]}>
        <RoundedBox args={[1.45, 0.72, 0.08]} radius={0.03} smoothness={2}>
          <meshStandardMaterial map={signTex} roughness={0.85} />
        </RoundedBox>
        {/* Snow on top of sign */}
        <RoundedBox args={[1.42, 0.1, 0.1]} radius={0.04} position={[0, 0.37, 0]}>
          <meshStandardMaterial color="#f1f5f9" roughness={0.95} />
        </RoundedBox>
      </group>

      {/* Lantern Bracket Arm */}
      <mesh position={[-0.3, 2.65, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.65, 8]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.35} />
      </mesh>

      {/* Hanging Warm Lantern */}
      <group position={[-0.55, 2.38, 0]}>
        <mesh position={[0, 0.18, 0]}>
          <coneGeometry args={[0.18, 0.14, 6]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.11, 0.09, 0.28, 6]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#f59e0b"
            emissiveIntensity={2.8}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, -0.16, 0]}>
          <cylinderGeometry args={[0.12, 0.08, 0.06, 6]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
        </mesh>
        <pointLight ref={lanternLightRef} color="#fbbf24" intensity={3.2} distance={7.5} />
      </group>
    </group>
  );
}

function CozyCabin3D({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[0, -0.45, 0]}>
      {/* Cabin Body */}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[1.6, 1.1, 1.3]} />
        <meshStandardMaterial color="#2a1c15" roughness={0.95} />
      </mesh>
      {/* Snowy Roof */}
      <mesh position={[0, 1.32, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.38, 0.85, 4]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
      </mesh>
      {/* Glowing Warm Windows */}
      {[
        [-0.38, 0.62, 0.66],
        [0.38, 0.62, 0.66],
        [0, 0.98, 0.66],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <planeGeometry args={[0.26, 0.28]} />
          <meshStandardMaterial
            color="#fef08a"
            emissive="#f59e0b"
            emissiveIntensity={2.4}
          />
        </mesh>
      ))}
      <pointLight position={[0, 0.6, 1.1]} color="#fbbf24" intensity={1.8} distance={5} />
    </group>
  );
}

function SmallDecorGift({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale} rotation={[0, position[0] * 0.3, 0]}>
      <RoundedBox args={[0.62, 0.5, 0.62]} radius={0.03} position={[0, 0.25, 0]} castShadow>
        <meshPhysicalMaterial color="#991b1b" roughness={0.45} clearcoat={0.2} />
      </RoundedBox>
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.64, 0.51, 0.1]} />
        <meshPhysicalMaterial color="#eab308" metalness={0.8} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.1, 0.51, 0.64]} />
        <meshPhysicalMaterial color="#eab308" metalness={0.8} roughness={0.22} />
      </mesh>
      <RoundedBox args={[0.68, 0.12, 0.68]} radius={0.03} position={[0, 0.52, 0]}>
        <meshPhysicalMaterial color="#b91c1c" roughness={0.4} clearcoat={0.25} />
      </RoundedBox>
    </group>
  );
}

export function WinterVillage3D({ isMobile }: { isMobile: boolean }) {
  const treeX = isMobile ? -1.9 : -3.45;
  const snowmanX = isMobile ? -1.2 : -2.45;
  const postX = isMobile ? 1.85 : 3.35;

  return (
    <group position={[0, -1.25, 0]}>
      {/* Snowy Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#cfdcf0" roughness={0.92} metalness={0.02} />
      </mesh>

      {/* Left: Christmas Tree + Snowman + Gifts */}
      <ChristmasTree3D position={[treeX, 0.2, -1.8]} />
      <Snowman3D position={[snowmanX, 0, -0.35]} />
      <SmallDecorGift position={[treeX - 0.55, 0, 0.6]} scale={0.9} />
      <SmallDecorGift position={[snowmanX + 0.72, 0, 0.55]} scale={0.78} />

      {/* Right: Warm Lantern Post + Sign + Distant Cabin + Gifts */}
      <LamppostAndSign3D position={[postX, 0, -0.6]} />
      <CozyCabin3D position={[isMobile ? 1.5 : 2.3, 0, -5.8]} />
      <SmallDecorGift position={[postX - 0.65, 0, 0.55]} scale={0.85} />
      <SmallDecorGift position={[postX + 0.35, 0, 0.7]} scale={0.72} />
    </group>
  );
}
