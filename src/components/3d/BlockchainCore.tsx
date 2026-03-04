import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';
import { easing } from 'maath';

interface BlockchainCoreProps {
  isMobile?: boolean;
}

const AnimatedMesh = animated.mesh;

const Block = ({ position, delay, color }: { position: [number, number, number]; delay: number; color: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const { posY, scale } = useSpring({
    from: { posY: position[1] + 5, scale: 0 },
    to: { posY: position[1], scale: 1 },
    delay: delay * 200,
    config: { tension: 120, friction: 14 },
  });

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.1;
    }
  });

  return (
    <AnimatedMesh
      ref={meshRef}
      position-x={position[0]}
      position-y={posY}
      position-z={position[2]}
      scale={scale}
      castShadow
    >
      <boxGeometry args={[0.8, 0.3, 0.8]} />
      <meshStandardMaterial
        color={color}
        metalness={0.8}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </AnimatedMesh>
  );
};

const ChainLink = ({ start, end }: { start: [number, number, number]; end: [number, number, number] }) => {
  const points = useMemo(() => {
    return [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  }, [start, end]);

  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    return geometry;
  }, [points]);

  return (
    <line>
      <bufferGeometry attach="geometry" {...lineGeometry} />
      <lineBasicMaterial attach="material" color="#00d4ff" linewidth={2} transparent opacity={0.6} />
    </line>
  );
};

const FloatingHash = ({ position, text }: { position: [number, number, number]; text: string }) => {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        <planeGeometry args={[1.2, 0.25]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.1} />
      </mesh>
    </group>
  );
};

export const BlockchainCore = ({ isMobile = false }: BlockchainCoreProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  const blocks = useMemo(() => [
    { position: [0, 0, 0] as [number, number, number], delay: 0, color: '#00d4ff' },
    { position: [0, 0.4, 0] as [number, number, number], delay: 1, color: '#0099cc' },
    { position: [0, 0.8, 0] as [number, number, number], delay: 2, color: '#00d4ff' },
    { position: [0, 1.2, 0] as [number, number, number], delay: 3, color: '#0099cc' },
    { position: [0, 1.6, 0] as [number, number, number], delay: 4, color: '#00d4ff' },
  ], []);

  const chainLinks = useMemo(() => [
    { start: [0, 0.15, 0] as [number, number, number], end: [0, 0.25, 0] as [number, number, number] },
    { start: [0, 0.55, 0] as [number, number, number], end: [0, 0.65, 0] as [number, number, number] },
    { start: [0, 0.95, 0] as [number, number, number], end: [0, 1.05, 0] as [number, number, number] },
    { start: [0, 1.35, 0] as [number, number, number], end: [0, 1.45, 0] as [number, number, number] },
  ], []);

  const hashes = useMemo(() => [
    { position: [1.5, 0.2, 0] as [number, number, number], text: '0x7a3f...' },
    { position: [-1.5, 0.6, 0] as [number, number, number], text: '0xb4c2...' },
    { position: [1.5, 1.0, 0] as [number, number, number], text: '0x9e1d...' },
    { position: [-1.5, 1.4, 0] as [number, number, number], text: '0x2f8a...' },
  ], []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Smooth mouse-reactive rotation
      const mouseX = (state.pointer.x * Math.PI) / 10;
      const mouseY = (state.pointer.y * Math.PI) / 10;
      
      targetRotation.current.x = mouseY * 0.3;
      targetRotation.current.y = mouseX * 0.3;
      
      // Manual damping for rotation
      groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetRotation.current.y + state.clock.elapsedTime * 0.1 - groupRef.current.rotation.y) * 0.05;
    }
  });

  const scale = isMobile ? 0.7 : 1;

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef} scale={scale} position={[0, -0.5, 0]}>
        {/* Core blocks */}
        {blocks.map((block, index) => (
          <Block key={index} {...block} />
        ))}
        
        {/* Chain links */}
        {chainLinks.map((link, index) => (
          <ChainLink key={index} {...link} />
        ))}
        
        {/* Floating hashes */}
        {hashes.map((hash, index) => (
          <FloatingHash key={index} {...hash} />
        ))}
        
        {/* Glow sphere */}
        <mesh position={[0, 0.8, 0]}>
          <sphereGeometry args={[1.8, 32, 32]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.03} />
        </mesh>
        
        {/* Outer ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.8, 0]}>
          <torusGeometry args={[2, 0.02, 16, 100]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} />
        </mesh>
      </group>
    </Float>
  );
};
