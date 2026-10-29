import { ObstacleData } from './GameScene';

export function createInitialObstacles(): ObstacleData[] {
  return [
    { id: 1, type: 'rickshaw', x: -2.2, z: -25, speed: 5, color: '#facc15' },
    { id: 2, type: 'rival_bus', x: 2.0, z: -35, speed: 11.5, color: '#ef4444' },
    { id: 3, type: 'rickshaw', x: 0, z: -60, speed: 4, color: '#22c55e' },
  ];
}

