import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore, DHAKA_STOPS } from '../store/useGameStore';
import { useLoadGLB } from '../utils/useLoadGLB';
import { getAsphaltTexture, getFootpathTexture } from '../utils/textTexture';
import {
  RealisticDhakaBus,
  RealisticRickshaw,
  RealisticCNG,
  MetroPillarWithStationSign,
  DhakaBusStation,
  DhakaStreetSideSegment,
} from './RealisticModels';

const HELPER_MODEL = require('../../assets/models/helper.glb');

export interface ObstacleData {
  id: number;
  type: 'rickshaw' | 'rival_bus' | 'cng';
  x: number;
  z: number;
  speed: number;
  color: string;
}

const LANE_X_POSITIONS = [-8.5, -5.8, -3.1, 3.1, 5.8, 8.5];

export const GameScene = () => {
  const { scene } = useThree();

  const busRef = useRef<THREE.Group>(null);
  const helperRef = useRef<THREE.Group>(null);
  const roadStripesRef = useRef<THREE.Group>(null);
  const curbBlocksRef = useRef<THREE.Group>(null);
  const stoppageGroupRef = useRef<THREE.Group>(null);
  const smokeGroupRef = useRef<THREE.Group>(null);

  const pillarGroupRefs = useRef<(THREE.Group | null)[]>([]);
  const streetSideRefs = useRef<(THREE.Group | null)[]>([]);

  // প্রফেশনাল ডাইনামিক চেজ ক্যামেরার টার্গেট ভেক্টর (GC Spike এড়াতে বাইরে ডিক্লেয়ার করা)
  const camLookAtTarget = useMemo(() => new THREE.Vector3(-4.0, 2.2, -32), []);

  const helperScene = useLoadGLB(HELPER_MODEL);

  const asphaltTex = useMemo(() => getAsphaltTexture(), []);
  const footpathTex = useMemo(() => getFootpathTexture(), []);

  const obstaclesRef = useRef<ObstacleData[]>([
    { id: 1, type: 'rickshaw', x: -8.5, z: -22, speed: 5, color: '#facc15' },
    { id: 2, type: 'rival_bus', x: -3.1, z: -38, speed: 11.5, color: '#ef4444' },
    { id: 3, type: 'cng', x: -5.8, z: -55, speed: 7.5, color: '#15803d' },
    { id: 4, type: 'rickshaw', x: 3.1, z: -42, speed: 5.5, color: '#ec4899' },
    { id: 5, type: 'cng', x: 5.8, z: -68, speed: 8.0, color: '#15803d' },
    { id: 6, type: 'rival_bus', x: 8.5, z: -85, speed: 10.5, color: '#ef4444' },
  ]);

  const obstacleGroups = useRef<(THREE.Group | null)[]>([]);

  const {
    currentRoute,
    steering,
    isBraking,
    passengers,
    maxCapacity,
    stopIndex,
    waitingPassengers,
    kachalPenaltyTimer,
    busSkin,
    upgradeLevel,
    helperAlertLevel,
    setHelperMsg,
    updateStopInfo,
    boardOnePassenger,
    advanceToNextStop,
    tickKachalPenalty,
    hitObstacle,
  } = useGameStore();

  const currentSpeed = useRef(12);

  // স্টপেজ এবং এনভায়রনমেন্ট Z-অ্যাক্সিস পজিশন
  const stoppageZ = useRef(-130);
  const waitingCountRef = useRef(6);
  const boardingTimer = useRef(0);
  const rivalStoleThisStop = useRef(false);
  const playerStoppedAtThisStop = useRef(false);

  const stripePositions = useMemo(
    () => [-5, -17, -29, -41, -53, -65, -77, -89, -101, -113, -125, -137],
    []
  );

  const curbZPositions = useMemo(
    () => Array.from({ length: 32 }, (_, i) => 10 - i * 5),
    []
  );

  // মেট্রোরেল পিলার এবং রাস্তার দুই পাশের বিল্ডিং সেগমেন্টের পজিশন
  const landmarkPositions = useMemo(() => [-18, -48, -78, -108, -138], []);
  const pillarOffsets = useRef<number[]>([...landmarkPositions]);
  const streetSideOffsets = useRef<number[]>([-15, -45, -75, -105, -135, -165]);

  const stopsList = currentRoute?.stops?.length ? currentRoute.stops : DHAKA_STOPS;
  const currentStopName = stopsList[stopIndex % stopsList.length];

  // প্রপার মেমোরি ক্লিনআপ (Unloading & Cleanup)
  useEffect(() => {
    return () => {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry?.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((mat) => mat.dispose());
          } else {
            child.material?.dispose();
          }
        }
      });
    };
  }, [scene]);

  useFrame((state, delta) => {
    if (!busRef.current) return;

    if (kachalPenaltyTimer > 0) {
      tickKachalPenalty(delta);
    }

    // ১. ক্যাচাল পেনাল্টি, ইঞ্জিন আপগ্রেড ও ওভারলোড ফিজিক্স
    const overloadFactor = passengers > maxCapacity ? 0.65 : 1.0;
    const upgradedSpeed = 16 + (upgradeLevel.engine - 1) * 2.2;
    const baseMaxSpeed = kachalPenaltyTimer > 0 ? 6 : upgradedSpeed * overloadFactor;
    const targetSpeed = isBraking ? 0 : baseMaxSpeed;
    const brakePower = 5 + (upgradeLevel.brakes - 1) * 1.8;

    currentSpeed.current = THREE.MathUtils.lerp(
      currentSpeed.current,
      targetSpeed,
      delta * (isBraking ? brakePower : 2.5)
    );

    // প্রশস্ত ৬-লেনের রাস্তায় বাসের ডানে-বামে মুভমেন্ট (-9.2 থেকে +9.2)
    const nextX = busRef.current.position.x + steering * 9.5 * delta;
    busRef.current.position.x = THREE.MathUtils.clamp(nextX, -9.2, 9.2);

    // ২. প্রফেশনাল ডাইনামিক চেজ ক্যামেরা (Smooth 3rd-Person Chase Camera)
    // বাসটি স্ক্রিনের নিচের অংশে থাকবে এবং সামনের প্রশস্ত রাস্তা, মেট্রো স্টেশন ও বাস স্টেশন পরিষ্কার দেখা যাবে
    const busX = busRef.current.position.x;
    const targetCamX = busX * 0.82;
    const targetCamY = 3.55;
    const targetCamZ = 6.8 + (currentSpeed.current / 22) * 0.65;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetCamX,
      delta * 6
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetCamY,
      delta * 5
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      delta * 5
    );

    camLookAtTarget.set(busX * 0.68 - steering * 0.8, 2.35, -34);
    state.camera.lookAt(camLookAtTarget);

    // ৩. রিয়েলিস্টিক বাস সাসপেনশন, ওভারলোড টিল্ট ও ইঞ্জিন ভাইব্রেশন
    const engineBounce = Math.sin(state.clock.elapsedTime * 28) * 0.014;
    busRef.current.position.y = engineBounce;

    const overloadTilt = passengers > maxCapacity ? 0.06 : 0;
    const targetRoll = -steering * 0.1 + overloadTilt;
    const targetPitch = isBraking ? -0.07 : 0.015;
    busRef.current.rotation.z = THREE.MathUtils.lerp(
      busRef.current.rotation.z,
      targetRoll,
      delta * 8
    );
    busRef.current.rotation.x = THREE.MathUtils.lerp(
      busRef.current.rotation.x,
      targetPitch,
      delta * 8
    );

    // ৪. হেল্পারের দরজা থাপড়ানোর অ্যানিমেশন
    if (helperRef.current) {
      const slapSpeed = helperAlertLevel === 'danger' ? 25 : 8;
      helperRef.current.rotation.y = Math.sin(state.clock.elapsedTime * slapSpeed) * 0.25;
    }

    // বাসের পেছনে কালো ধোঁয়ার পার্টিকেল অ্যানিমেশন
    if (smokeGroupRef.current) {
      smokeGroupRef.current.children.forEach((puff, i) => {
        puff.position.z += (2.5 + i * 0.8) * delta;
        puff.position.y += 0.9 * delta;
        if (puff.position.z > 2.2) {
          puff.position.z = 0;
          puff.position.y = 0;
        }
      });
    }

    // ৫. রাস্তার সাদা দাগ ও হলুদ-কালো কার্ব মুভমেন্ট
    if (roadStripesRef.current) {
      roadStripesRef.current.children.forEach((stripe) => {
        stripe.position.z += currentSpeed.current * delta;
        if (stripe.position.z > 12) stripe.position.z -= 144;
      });
    }

    if (curbBlocksRef.current) {
      curbBlocksRef.current.children.forEach((block) => {
        block.position.z += currentSpeed.current * delta;
        if (block.position.z > 12) block.position.z -= 160;
      });
    }

    if (asphaltTex) {
      asphaltTex.offset.y -= currentSpeed.current * delta * 0.12;
    }
    if (footpathTex) {
      footpathTex.offset.y -= currentSpeed.current * delta * 0.12;
    }

    // মেট্রোরেল পিলার ও স্টেশন সাইন লুপ
    pillarOffsets.current = pillarOffsets.current.map((z, idx) => {
      let newZ = z + currentSpeed.current * delta;
      if (newZ > 15) newZ -= 150;
      const pGroup = pillarGroupRefs.current[idx];
      if (pGroup) pGroup.position.z = newZ;
      return newZ;
    });

    // রাস্তার দুই পাশের বিল্ডিং, দোকান ও ফলের ভ্যান লুপ
    streetSideOffsets.current = streetSideOffsets.current.map((z, idx) => {
      let newZ = z + currentSpeed.current * delta;
      if (newZ > 18) newZ -= 180;
      const sGroup = streetSideRefs.current[idx];
      if (sGroup) sGroup.position.z = newZ;
      return newZ;
    });

    // ৬. বাস স্টপেজ মুভমেন্ট ও যাত্রী তোলার মেকানিক্স
    stoppageZ.current += currentSpeed.current * delta;
    if (stoppageGroupRef.current) {
      stoppageGroupRef.current.position.z = stoppageZ.current;
    }

    const distToStop = Math.abs(stoppageZ.current);
    const isInStopZone = stoppageZ.current > -8 && stoppageZ.current < 6;
    const isInLeftLane = busRef.current.position.x < -3.5;
    const isBusStopped = currentSpeed.current < 2.2;

    let isCurrentlyBoarding = false;

    if (isInStopZone && isInLeftLane && isBusStopped && waitingCountRef.current > 0) {
      isCurrentlyBoarding = true;
      playerStoppedAtThisStop.current = true;
      boardingTimer.current += delta;

      setHelperMsg(
        `এই ${currentStopName}! যাইবেন কেডা উড়াল দিয়া ওঠেন মামা! পিছে গদির সিট খালি!`,
        'normal',
        'boarding_now'
      );

      if (boardingTimer.current >= 0.45) {
        boardingTimer.current = 0;
        waitingCountRef.current -= 1;
        boardOnePassenger();
      }
    }

    // স্টপেজ পেছনে চলে গেলে পরবর্তী স্টপেজ স্পন করা
    if (stoppageZ.current > 14) {
      if (
        !playerStoppedAtThisStop.current &&
        waitingCountRef.current > 0 &&
        !rivalStoleThisStop.current
      ) {
        setHelperMsg(
          'আরে ওস্তাদ! স্টপেজ ফালায়া কই উড়াল দিলেন?! ব্রেক ফেল করছেন নাকি মিয়া?!',
          'danger',
          'missed_stoppage'
        );
      }

      stoppageZ.current = -140;
      waitingCountRef.current = 5 + Math.floor(Math.random() * 5);
      rivalStoleThisStop.current = false;
      playerStoppedAtThisStop.current = false;
      advanceToNextStop();
    }

    updateStopInfo(
      -stoppageZ.current,
      waitingCountRef.current,
      isCurrentlyBoarding,
      currentSpeed.current
    );

    // ৭. ট্রাফিক, কোলিশন ও প্রতিদ্বন্দ্বী লাল বাসের সাথে প্রতিযোগিতা
    let closestThreat: ObstacleData | null = null;
    let minDistanceZ = 999;

    const routeSpeedBoost = currentRoute?.difficulty === 'Hard' ? 1.5 : 0;

    obstaclesRef.current.forEach((obs, idx) => {
      const obsEffectiveSpeed = obs.speed + routeSpeedBoost;
      const relativeSpeed = currentSpeed.current - obsEffectiveSpeed;
      obs.z += relativeSpeed * delta;

      const distZ = Math.abs(obs.z - busRef.current!.position.z);
      const distX = Math.abs(obs.x - busRef.current!.position.x);

      // কোলিশন ডিটেকশন
      if (distZ < 2.3 && distX < 1.45 && obs.z < 2 && obs.z > -2.2) {
        if (obs.type === 'rickshaw' || obs.type === 'cng') {
          hitObstacle(
            150,
            15,
            'ওই মিয়া! রিকশায় গুঁতা মারলেন ক্যান?! রিকশাওয়ালা তো লুঙ্গি কাছা মাইরা চড়াও হইছে!',
            'rickshaw_hit'
          );
        } else {
          hitObstacle(
            300,
            25,
            'হায় হায় ওস্তাদ! লাল বাসেরে ডলা দিছেন, সামনে সার্জেন্ট কাগজ আটকাইয়া পাঁচশো টেহার কেস মাইরা দিছে!',
            'police_fine'
          );
        }
        obs.z -= 9;
      }

      // লাল বাস প্লেয়ারের আগে স্টপেজে পৌঁছালে যাত্রী চুরি করবে
      if (
        obs.type === 'rival_bus' &&
        !rivalStoleThisStop.current &&
        stoppageZ.current > -25 &&
        stoppageZ.current < -2 &&
        obs.z < 0 &&
        Math.abs(obs.z - stoppageZ.current) < 6 &&
        waitingCountRef.current > 0
      ) {
        rivalStoleThisStop.current = true;
        waitingCountRef.current = Math.max(0, waitingCountRef.current - 4);
        setHelperMsg(
          'ধুরু ওস্তাদ! লাল বাসটা আগে গিয়া আমাগো সবগুলা ক্ষ্যাপ মাইরা নিয়া গেলো গা!',
          'danger',
          'rival_stole'
        );
      }

      if (obs.z > 12) {
        obs.z = -80 - Math.random() * 35;
        obs.x = LANE_X_POSITIONS[Math.floor(Math.random() * LANE_X_POSITIONS.length)];
      } else if (obs.z < -115) {
        obs.z = -50;
      }

      const group = obstacleGroups.current[idx];
      if (group) {
        group.position.set(obs.x, 0, obs.z);
      }

      if (obs.z < 2 && obs.z > -26 && distZ < minDistanceZ && distX < 4.5) {
        minDistanceZ = distZ;
        closestThreat = obs;
      }
    });

    // ৮. হেল্পারের ডায়লগ প্রায়োরিটি
    if (isCurrentlyBoarding || rivalStoleThisStop.current || kachalPenaltyTimer > 0) {
      return;
    }

    if (stoppageZ.current > -48 && stoppageZ.current < -6 && waitingCountRef.current > 0) {
      setHelperMsg(
        `ওস্তাদ সামনে ${currentStopName} স্টপেজ! ক্ষ্যাপ দাঁড়ায়া আছে, বামে চাইপা আস্তে ব্রেক ধরেন!`,
        'warning',
        'stoppage_ahead'
      );
    } else if (closestThreat) {
      const threat = closestThreat as ObstacleData;
      const lateralDiff = threat.x - busRef.current.position.x;

      if (minDistanceZ < 6 && Math.abs(lateralDiff) < 1.6) {
        setHelperMsg(
          'ঠাস! ঠাস! ওস্তাদ ব্রেক ধরেন, ব্রেক ধরেন! আরে রিকশাডারে মাইরা দিলেন তো, চ্যাপ্টা হইয়া যাইবো!',
          'danger',
          'brake_danger'
        );
      } else if (lateralDiff < -0.5) {
        setHelperMsg(
          threat.type === 'rival_bus'
            ? 'ওস্তাদ বামে লাল বাস! ওই রংবাজটারে এক ইঞ্চিও সাইড দিয়েন না, বামে চাইপা রাখেন!'
            : 'ওস্তাদ বামে তেলাপোকা! রিকশাডারে চাপা দিয়েন না, ডাইনে চাইপা কাইট্টা টান দেন!',
          'warning',
          threat.type === 'rival_bus' ? 'bame_lal_bus' : 'bame_rickshaw'
        );
      } else if (lateralDiff > 0.5) {
        setHelperMsg(
          'ওস্তাদ ডাইনে প্লাস্টিক! বামে জায়গা আছে, চাকা যায়! বরাবর টানেন ওস্তাদ!',
          'warning',
          'daine_gari'
        );
      } else {
        setHelperMsg(
          'ওস্তাদ সামনে মহা জ্যাম! ডাইনে বামে চিপায় দিয়া কাইট্টা হান্দায়া যান!',
          'warning',
          'samne_jam'
        );
      }
    } else if (distToStop > 25) {
      setHelperMsg(
        'ওস্তাদ বরাবর টান দেন! রাস্তা পুরা ফাঁকা! মামা হান্দাইয়া যান, পিছে গদির সিট খালি!',
        'normal',
        'khali_gari'
      );
    }
  });

  return (
    <>
      {/* ঢাকার দিনের আকাশ ও দিগন্তের কুয়াশা */}
      <color attach="background" args={['#cbd5e1']} />
      <fog attach="fog" args={['#cbd5e1', 60, 175]} />

      <ambientLight intensity={0.95} />
      <directionalLight position={[18, 32, 14]} intensity={1.35} />

      {/* ========================================================= */}
      {/* 🛣️ ঢাকার বিশাল প্রশস্ত ৬-লেনের মেইন রোড (২২ ইউনিট চওড়া) */}
      {/* ========================================================= */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -65]}>
        <planeGeometry args={[21.6, 190]} />
        {asphaltTex ? (
          <meshStandardMaterial map={asphaltTex} roughness={0.85} />
        ) : (
          <meshStandardMaterial color="#64748b" roughness={0.85} />
        )}
      </mesh>

      {/* দুই পাশের ইটের টাইলস বসানো চওড়া ফুটপাত */}
      <mesh position={[-12.6, 0.15, -65]}>
        <boxGeometry args={[3.8, 0.3, 190]} />
        {footpathTex ? (
          <meshStandardMaterial map={footpathTex} roughness={0.8} />
        ) : (
          <meshStandardMaterial color="#9a5b42" roughness={0.8} />
        )}
      </mesh>
      <mesh position={[12.6, 0.15, -65]}>
        <boxGeometry args={[3.8, 0.3, 190]} />
        {footpathTex ? (
          <meshStandardMaterial map={footpathTex} roughness={0.8} />
        ) : (
          <meshStandardMaterial color="#9a5b42" roughness={0.8} />
        )}
      </mesh>

      {/* ফুটপাতের ধারে হলুদ-কালো কার্ব স্ট্রাইপ */}
      <group ref={curbBlocksRef}>
        {curbZPositions.map((zPos, i) => (
          <React.Fragment key={i}>
            <mesh position={[-10.65, 0.16, zPos]}>
              <boxGeometry args={[0.32, 0.34, 2.5]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#facc15' : '#0f172a'} />
            </mesh>
            <mesh position={[10.65, 0.16, zPos]}>
              <boxGeometry args={[0.32, 0.34, 2.5]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#facc15' : '#0f172a'} />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* ৬-লেনের সাদা ড্যাশ লেন ডিভাইডার দাগ */}
      <group ref={roadStripesRef}>
        {stripePositions.map((zPos, i) => (
          <React.Fragment key={i}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-7.2, 0.02, zPos]}>
              <planeGeometry args={[0.16, 4.5]} />
              <meshStandardMaterial color="#f8fafc" />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4.2, 0.02, zPos]}>
              <planeGeometry args={[0.16, 4.5]} />
              <meshStandardMaterial color="#f8fafc" />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.2, 0.02, zPos]}>
              <planeGeometry args={[0.16, 4.5]} />
              <meshStandardMaterial color="#f8fafc" />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.2, 0.02, zPos]}>
              <planeGeometry args={[0.16, 4.5]} />
              <meshStandardMaterial color="#f8fafc" />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 🚇 মেট্রোরেল পিলার, ভায়াডাক্ট ও মেট্রো স্টেশনের জায়গার নাম বোর্ড */}
      {/* ========================================================= */}
      {pillarOffsets.current.map((zPos, index) => (
        <group
          key={`pillar-${index}`}
          ref={(el) => {
            pillarGroupRefs.current[index] = el;
          }}
          position={[0, 0, zPos]}
        >
          <MetroPillarWithStationSign
            stationName={currentStopName}
            index={index}
            showStationSign={index % 2 === 0}
          />
        </group>
      ))}

      {/* ========================================================= */}
      {/* 🏢 রাস্তার দুই পাশের বহুতল ভবন, দোকানের সাইনবোর্ড, ফলের ভ্যান ও গ্যান্ট্রি */}
      {/* ========================================================= */}
      {streetSideOffsets.current.map((zPos, index) => (
        <group
          key={`side-${index}`}
          ref={(el) => {
            streetSideRefs.current[index] = el;
          }}
          position={[0, 0, zPos]}
        >
          <DhakaStreetSideSegment index={index} nextStopName={currentStopName} />
        </group>
      ))}

      {/* ========================================================= */}
      {/* 🚏 3D বাস স্টেশন (ছাউনি, জেব্রা ক্রসিং ও জায়গার নামের সাইনবোর্ডসহ) */}
      {/* ========================================================= */}
      <group ref={stoppageGroupRef} position={[0, 0, -130]}>
        <DhakaBusStation
          stopName={currentStopName}
          waitingPassengers={waitingPassengers}
        />
      </group>

      {/* ========================================================= */}
      {/* 🚌 প্লেয়ারের রিয়েলিস্টিক ঢাকার লোকাল বাস + দরজায় ঝুলে থাকা হেল্পার */}
      {/* ========================================================= */}
      <group ref={busRef} position={[-5.5, 0, 0]}>
        <RealisticDhakaBus
          slogan={busSkin}
          routeName={currentRoute.name}
          isRival={false}
          isBraking={isBraking}
        />

        {/* দরজায় ঝুলে থাকা 3D হেল্পার সাদ্দাম */}
        <group ref={helperRef} position={[-1.15, 0.32, 0.85]}>
          {helperScene ? (
            <primitive object={helperScene} scale={[0.85, 0.85, 0.85]} />
          ) : (
            <mesh position={[0, 0.5, 0]}>
              <boxGeometry args={[0.35, 1.1, 0.35]} />
              <meshStandardMaterial color="#38bdf8" />
            </mesh>
          )}
        </group>

        {/* বাসের সাইলেন্সার থেকে বের হওয়া কালো ধোঁয়া */}
        <group ref={smokeGroupRef} position={[0.72, 0.32, 2.3]}>
          {[0, 1, 2].map((pIdx) => (
            <mesh key={pIdx} position={[0, pIdx * 0.12, pIdx * 0.45]}>
              <sphereGeometry args={[0.14 + pIdx * 0.04, 6, 6]} />
              <meshStandardMaterial color="#1e293b" transparent opacity={0.38} />
            </mesh>
          ))}
        </group>
      </group>

      {/* ========================================================= */}
      {/* 🛺 রাস্তার ট্রাফিক: রঙিন রিকশা, সবুজ সিএনজি ও প্রতিদ্বন্দ্বী লাল বাস */}
      {/* ========================================================= */}
      {obstaclesRef.current.map((obs, idx) => (
        <group
          key={obs.id}
          ref={(el) => {
            obstacleGroups.current[idx] = el;
          }}
          position={[obs.x, 0, obs.z]}
        >
          {obs.type === 'rival_bus' ? (
            <RealisticDhakaBus
              slogan="রংবাজ পরিবহন"
              routeName={currentRoute.name}
              isRival={true}
            />
          ) : obs.type === 'cng' ? (
            <RealisticCNG />
          ) : (
            <RealisticRickshaw color={obs.color} />
          )}
        </group>
      ))}
    </>
  );
};
