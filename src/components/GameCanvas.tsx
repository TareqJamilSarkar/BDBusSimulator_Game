import React from 'react';
import { Canvas } from '@react-three/fiber';
import { GameScene } from './GameScene';

export const GameCanvas = () => {
  return (
    <Canvas camera={{ position: [-4.5, 3.55, 7.2], fov: 64 }}>
      <GameScene />
    </Canvas>
  );
};
