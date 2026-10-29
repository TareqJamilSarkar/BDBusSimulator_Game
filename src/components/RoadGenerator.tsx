import React from 'react';

export interface RoadGeneratorProps {
  roadColor?: string;
}

export const RoadGenerator: React.FC<RoadGeneratorProps> = ({ roadColor = '#334155' }) => {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -35]}>
        <planeGeometry args={[10, 120]} />
        <meshStandardMaterial color={roadColor} />
      </mesh>
      <mesh position={[-5.5, 0.2, -35]}>
        <boxGeometry args={[1, 0.4, 120]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[5.5, 0.2, -35]}>
        <boxGeometry args={[1, 0.4, 120]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
    </>
  );
};

