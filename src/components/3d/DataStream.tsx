import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface DataStreamProps {
  count?: number;
}

export const DataStream = ({ count = 100 }: DataStreamProps) => {
  const pointsRef = useRef<THREE.Points>(null);
  const velocities = useRef<Float32Array>();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    velocities.current = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
      velocities.current[i] = 0.02 + Math.random() * 0.03;
    }

    return pos;
  }, [count]);

  useFrame(() => {
    if (pointsRef.current && velocities.current) {
      const positionAttribute = pointsRef.current.geometry.attributes.position;
      const posArray = positionAttribute.array as Float32Array;

      for (let i = 0; i < count; i++) {
        posArray[i * 3 + 1] -= velocities.current[i];

        if (posArray[i * 3 + 1] < -10) {
          posArray[i * 3 + 1] = 10;
          posArray[i * 3] = (Math.random() - 0.5) * 20;
          posArray[i * 3 + 2] = (Math.random() - 0.5) * 20;
        }
      }

      positionAttribute.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#00d4ff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
};
