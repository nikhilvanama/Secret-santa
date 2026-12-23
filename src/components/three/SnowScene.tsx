import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function createSnowflakeTexture(softness = 0.35): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(softness, 'rgba(235, 244, 255, 0.72)');
  gradient.addColorStop(0.75, 'rgba(220, 236, 255, 0.18)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

interface ParticleData {
  positions: Float32Array;
  speeds: Float32Array;
  phases: Float32Array;
}

function SnowLayer({
  count,
  size,
  opacity,
  speedRange,
  zRange,
  softness,
}: {
  count: number;
  size: number;
  opacity: number;
  speedRange: [number, number];
  zRange: [number, number];
  softness: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const texture = useMemo(() => createSnowflakeTexture(softness), [softness]);

  const data = useMemo<ParticleData>(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = Math.random() * 14 - 3;
      positions[i * 3 + 2] = zRange[0] + Math.random() * (zRange[1] - zRange[0]);
      speeds[i] = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, speeds, phases };
  }, [count, speedRange, zRange]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const posAttr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      arr[idx + 1] -= data.speeds[i] * delta;
      // Organic wind gust + swirl
      arr[idx] += (Math.sin(t * 0.7 + data.phases[i]) * 0.25 + 0.08) * delta;

      if (arr[idx + 1] < -3.8) {
        arr[idx + 1] = 10.5;
        arr[idx] = (Math.random() - 0.5) * 22;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        size={size}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.NormalBlending}
        sizeAttenuation
        color="#ffffff"
      />
    </points>
  );
}

export function SnowParticles({ count = 420 }: { count?: number }) {
  const fgCount = Math.max(25, Math.floor(count * 0.14));
  const midCount = Math.max(80, Math.floor(count * 0.45));
  const bgCount = Math.max(100, count - fgCount - midCount);

  return (
    <group>
      {/* Foreground soft bokeh snowflakes */}
      <SnowLayer
        count={fgCount}
        size={0.34}
        opacity={0.42}
        speedRange={[0.8, 1.35]}
        zRange={[2.2, 4.4]}
        softness={0.18}
      />
      {/* Midground crisp snowflakes */}
      <SnowLayer
        count={midCount}
        size={0.14}
        opacity={0.78}
        speedRange={[0.55, 1.0]}
        zRange={[-1.5, 2.2]}
        softness={0.38}
      />
      {/* Distant fine snow */}
      <SnowLayer
        count={bgCount}
        size={0.075}
        opacity={0.55}
        speedRange={[0.3, 0.6]}
        zRange={[-6, -1.5]}
        softness={0.45}
      />
    </group>
  );
}

export function GoldenEmbers({ count = 45 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const texture = useMemo(() => createSnowflakeTexture(0.25), []);

  const data = useMemo<ParticleData>(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = Math.random() * 8 - 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      speeds[i] = 0.14 + Math.random() * 0.28;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, speeds, phases };
  }, [count]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const posAttr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      arr[idx + 1] += data.speeds[i] * delta;
      arr[idx] += Math.cos(t * 0.45 + data.phases[i]) * 0.12 * delta;

      if (arr[idx + 1] > 6) {
        arr[idx + 1] = -2.2;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        size={0.19}
        transparent
        opacity={0.48}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        color="#f5d061"
      />
    </points>
  );
}

export function FestiveLightingAndStage({ showFloor = true }: { showFloor?: boolean }) {
  return (
    <>
      <ambientLight intensity={1.15} color="#ffffff" />
      <hemisphereLight args={['#e0f2fe', '#cbd5e1', 1.1]} />
      <directionalLight position={[3, 6, 7]} intensity={1.65} color="#fff7e6" castShadow />
      <spotLight
        position={[-4, 7, 5]}
        angle={0.5}
        penumbra={0.85}
        intensity={1.8}
        color="#ffffff"
      />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={3.6}
            position={[0, 5, -9]}
            scale={9}
            color="#fff7e0"
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[-6, 2, 4]}
            scale={[6, 3, 1]}
            color="#e0f2fe"
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[6, 2, 4]}
            scale={[6, 3, 1]}
            color="#fef3c7"
          />
        </group>
      </Environment>

      {showFloor && (
        <ContactShadows
          position={[0, -1.28, 0]}
          opacity={0.35}
          scale={14}
          blur={2.8}
          far={3.5}
          color="#1e293b"
        />
      )}
    </>
  );
}
