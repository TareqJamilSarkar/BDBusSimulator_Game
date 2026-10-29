import * as THREE from 'three';

export interface BusPhysicsParams {
  isBraking: boolean;
  steering: number;
  passengers: number;
  maxCapacity: number;
  kachalPenaltyTimer: number;
  engineLevel: number;
  brakesLevel: number;
  delta: number;
  elapsedTime: number;
}

export function computeBusPhysics(
  currentSpeed: number,
  currentX: number,
  currentRotX: number,
  currentRotZ: number,
  params: BusPhysicsParams
) {
  const overloadFactor = params.passengers > params.maxCapacity ? 0.65 : 1.0;
  const upgradedSpeed = 16 + (params.engineLevel - 1) * 2.2;
  const baseMaxSpeed = params.kachalPenaltyTimer > 0 ? 6 : upgradedSpeed * overloadFactor;
  const targetSpeed = params.isBraking ? 0 : baseMaxSpeed;
  const brakePower = 5 + (params.brakesLevel - 1) * 1.8;

  const nextSpeed = THREE.MathUtils.lerp(
    currentSpeed,
    targetSpeed,
    params.delta * (params.isBraking ? brakePower : 2.5)
  );

  const rawX = currentX + params.steering * 7 * params.delta;
  const nextX = THREE.MathUtils.clamp(rawX, -3.5, 3.5);
  const nextY = Math.sin(params.elapsedTime * 28) * 0.015;

  const overloadTilt = params.passengers > params.maxCapacity ? 0.06 : 0;
  const targetRoll = -params.steering * 0.12 + overloadTilt;
  const targetPitch = params.isBraking ? -0.09 : 0.02;

  const nextRotZ = THREE.MathUtils.lerp(currentRotZ, targetRoll, params.delta * 8);
  const nextRotX = THREE.MathUtils.lerp(currentRotX, targetPitch, params.delta * 8);

  return {
    nextSpeed,
    nextX,
    nextY,
    nextRotX,
    nextRotZ,
  };
}

