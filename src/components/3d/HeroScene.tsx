import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Stars } from '@react-three/drei';
import { useMediaQuery } from 'react-responsive';
import * as THREE from 'three';
import { BlockchainCore } from './BlockchainCore';
import { NetworkNodes } from './NetworkNodes';
import { DataStream } from './DataStream';

const CameraRig = () => {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame((state) => {
    if (cameraRef.current) {
      cameraRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.5;
      cameraRef.current.position.y = 2 + Math.sin(state.clock.elapsedTime * 0.15) * 0.3;
      cameraRef.current.lookAt(0, 0.5, 0);
    }
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 2, 6]} fov={50} />;
};

const SceneContent = ({ isMobile }: { isMobile: boolean }) => {
  return (
    <>
      <CameraRig />
      
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0066ff" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#00d4ff"
        castShadow
      />

      {/* Main blockchain core */}
      <BlockchainCore isMobile={isMobile} />

      {/* Network nodes in background */}
      <NetworkNodes count={isMobile ? 30 : 60} radius={8} />

      {/* Data stream particles */}
      <DataStream count={isMobile ? 50 : 100} />

      {/* Background stars */}
      <Stars
        radius={50}
        depth={50}
        count={isMobile ? 2000 : 5000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Environment for reflections */}
      <Environment preset="night" />

      {/* Grid floor */}
      <gridHelper
        args={[30, 30, '#00d4ff', '#002233']}
        position={[0, -3, 0]}
        rotation={[0, 0, 0]}
      />
    </>
  );
};

interface HeroSceneProps {
  className?: string;
}

export const HeroScene = ({ className }: HeroSceneProps) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <SceneContent isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
};
