import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { SnowParticles, GoldenEmbers } from './SnowScene';

export function SceneCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div className="canvas-layer" style={{ pointerEvents: 'none' }}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.55, 5.6], fov: 44 }}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0x000000, 0);
          scene.background = null;
        }}
      >
        <SnowParticles count={isMobile ? 260 : 440} />
        <GoldenEmbers count={28} />
      </Canvas>
    </div>
  );
}
