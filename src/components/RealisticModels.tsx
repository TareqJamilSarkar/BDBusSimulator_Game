import React, { useMemo } from 'react';
import * as THREE from 'three';
import {
  getSignTexture,
  getPillarPosterTexture,
} from '../utils/textTexture';

export interface BusModelProps {
  slogan: string;
  routeName: string;
  isRival?: boolean;
  isBraking?: boolean;
}

/**
 * ঢাকার আসল লোকাল বাসের 3D মডেল (যেমন: মায়ের দোয়া পরিবহন / রাইদা / তরঙ্গ প্লাস)
 * - সাদা-ক্রিম বডি, লাল-কমলা ও সবুজ স্ট্রাইপ
 * - পেছনের গ্লাস, পেছনের ও পাশের রুটের বাংলা সাইনবোর্ড, নাম্বার প্লেট ও ব্রেক লাইট
 * - ৭টি করে জানালার ফ্রেম, সাইড মিরর, ছাদের র‍্যাক এবং ৪টি গোল চাকা
 */
export const RealisticDhakaBus: React.FC<BusModelProps> = ({
  slogan,
  routeName,
  isRival = false,
  isBraking = false,
}) => {
  const rearSloganTex = useMemo(
    () =>
      getSignTexture(isRival ? 'রংবাজ পরিবহন' : slogan, {
        width: 512,
        height: 140,
        bgColor: isRival ? '#991b1b' : '#c2410c',
        textColor: '#ffffff',
        borderColor: '#facc15',
        borderWidth: 6,
        subText: routeName,
        subTextColor: '#fef08a',
        fontSize: 46,
        subFontSize: 24,
      }),
    [slogan, routeName, isRival]
  );

  const sideBannerTex = useMemo(
    () =>
      getSignTexture(isRival ? 'রংবাজ এক্সপ্রেস' : slogan, {
        width: 512,
        height: 96,
        bgColor: isRival ? '#b91c1c' : '#ea580c',
        textColor: '#ffffff',
        borderColor: '#fde047',
        borderWidth: 4,
        subText: routeName,
        subTextColor: '#fef08a',
        fontSize: 34,
        subFontSize: 20,
      }),
    [slogan, routeName, isRival]
  );

  const plateTex = useMemo(
    () =>
      getSignTexture('ঢাকা মেট্রো-ব ১১-৪২০', {
        width: 256,
        height: 64,
        bgColor: '#15803d',
        textColor: '#ffffff',
        borderColor: '#ffffff',
        borderWidth: 3,
        fontSize: 26,
      }),
    []
  );

  const mainBodyColor = isRival ? '#fca5a5' : '#f1f5f9';
  const stripeColor = isRival ? '#b91c1c' : '#ea580c';
  const lowerTrimColor = isRival ? '#7f1d1d' : '#15803d';

  const windowZOffsets = [-1.45, -0.95, -0.45, 0.05, 0.55, 1.05, 1.55];
  const wheelPositions: [number, number, number][] = [
    [-0.98, 0.38, -1.35],
    [0.98, 0.38, -1.35],
    [-0.98, 0.38, 1.35],
    [0.98, 0.38, 1.35],
  ];

  return (
    <group>
      {/* ১. বাসের মূল লোয়ার চ্যাসিস ও বডি */}
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[2.1, 0.65, 4.5]} />
        <meshStandardMaterial color={lowerTrimColor} roughness={0.6} />
      </mesh>

      {/* ২. বাসের আপার কেবিন (ক্রিম/সাদা রঙের আসল ঢাকার বাসের বডি) */}
      <mesh position={[0, 1.48, 0]}>
        <boxGeometry args={[2.08, 1.15, 4.46]} />
        <meshStandardMaterial color={mainBodyColor} roughness={0.45} />
      </mesh>

      {/* ৩. বাসের দুই পাশের লাল-কমলা স্ট্রাইপ */}
      <mesh position={[0, 0.96, 0]}>
        <boxGeometry args={[2.12, 0.22, 4.48]} />
        <meshStandardMaterial color={stripeColor} roughness={0.5} />
      </mesh>

      {/* ৪. বাসের ছাদ ও এসি/লাগেজ র‍্যাক */}
      <mesh position={[0, 2.1, 0]}>
        <boxGeometry args={[2.0, 0.12, 4.36]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.2, -0.3]}>
        <boxGeometry args={[1.35, 0.12, 2.2]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>

      {/* ৫. সামনের ও পেছনের বড় কালো গ্লাস */}
      <mesh position={[0, 1.52, 2.24]}>
        <boxGeometry args={[1.82, 0.62, 0.04]} />
        <meshStandardMaterial color="#0f172a" roughness={0.15} metalness={0.6} />
      </mesh>
      <mesh position={[0, 1.5, -2.24]}>
        <boxGeometry args={[1.86, 0.68, 0.04]} />
        <meshStandardMaterial color="#0f172a" roughness={0.15} metalness={0.6} />
      </mesh>

      {/* ৬. দুই পাশের সারি সারি জানালা (৭টি করে ফ্রেমসহ) */}
      {windowZOffsets.map((zOff, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[-1.05, 1.52, zOff]}>
            <boxGeometry args={[0.04, 0.52, 0.38]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.5} />
          </mesh>
          <mesh position={[1.05, 1.52, zOff]}>
            <boxGeometry args={[0.04, 0.52, 0.38]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.5} />
          </mesh>
        </React.Fragment>
      ))}

      {/* ৭. বাম পাশের খোলা দরজা */}
      <mesh position={[-1.02, 0.92, 0.85]}>
        <boxGeometry args={[0.1, 1.25, 0.58]} />
        <meshStandardMaterial color="#020617" />
      </mesh>

      {/* ৮. বাসের পেছনে বিখ্যাত স্লোগান ও রুট বোর্ড */}
      <mesh position={[0, 1.0, 2.26]}>
        <planeGeometry args={[1.75, 0.42]} />
        {rearSloganTex ? (
          <meshBasicMaterial map={rearSloganTex} />
        ) : (
          <meshStandardMaterial color={stripeColor} />
        )}
      </mesh>

      <mesh position={[0, 1.96, 2.25]}>
        <planeGeometry args={[1.5, 0.22]} />
        {rearSloganTex ? (
          <meshBasicMaterial map={rearSloganTex} />
        ) : (
          <meshStandardMaterial color="#dc2626" />
        )}
      </mesh>

      {/* বাসের দুই পাশে কোম্পানির নাম ও রুট ব্যানার */}
      <mesh position={[-1.07, 1.12, -0.1]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[2.6, 0.3]} />
        {sideBannerTex ? (
          <meshBasicMaterial map={sideBannerTex} />
        ) : (
          <meshStandardMaterial color={stripeColor} />
        )}
      </mesh>
      <mesh position={[1.07, 1.12, -0.1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.6, 0.3]} />
        {sideBannerTex ? (
          <meshBasicMaterial map={sideBannerTex} />
        ) : (
          <meshStandardMaterial color={stripeColor} />
        )}
      </mesh>

      {/* নাম্বার প্লেট */}
      <mesh position={[0, 0.45, 2.27]}>
        <planeGeometry args={[0.62, 0.16]} />
        {plateTex ? (
          <meshBasicMaterial map={plateTex} />
        ) : (
          <meshStandardMaterial color="#15803d" />
        )}
      </mesh>

      {/* ৯. পেছনের ব্রেক লাইট, ইন্ডিকেটর ও স্টিল বাম্পার */}
      <mesh position={[0, 0.34, 2.28]}>
        <boxGeometry args={[2.12, 0.18, 0.1]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.34, -2.28]}>
        <boxGeometry args={[2.12, 0.2, 0.1]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.3} />
      </mesh>

      <mesh position={[-0.82, 0.62, 2.26]}>
        <boxGeometry args={[0.32, 0.18, 0.05]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={isBraking ? 2.2 : 0.4}
        />
      </mesh>
      <mesh position={[0.82, 0.62, 2.26]}>
        <boxGeometry args={[0.32, 0.18, 0.05]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={isBraking ? 2.2 : 0.4}
        />
      </mesh>
      <mesh position={[-0.82, 0.78, 2.26]}>
        <boxGeometry args={[0.32, 0.1, 0.05]} />
        <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.82, 0.78, 2.26]}>
        <boxGeometry args={[0.32, 0.1, 0.05]} />
        <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.5} />
      </mesh>

      <mesh position={[-0.76, 0.65, -2.26]}>
        <boxGeometry args={[0.34, 0.2, 0.05]} />
        <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0.76, 0.65, -2.26]}>
        <boxGeometry args={[0.34, 0.2, 0.05]} />
        <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={0.8} />
      </mesh>

      {/* ১০. দুই পাশের লুকিং গ্লাস */}
      <mesh position={[-1.16, 1.48, -2.1]}>
        <boxGeometry args={[0.14, 0.28, 0.08]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[1.16, 1.48, -2.1]}>
        <boxGeometry args={[0.14, 0.28, 0.08]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* ১১. ৪টি রিয়েলিস্টিক গোল চাকা ও সিলভার রিম */}
      {wheelPositions.map(([wx, wy, wz], i) => (
        <group key={i} position={[wx, wy, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.38, 0.38, 0.26, 16]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.28, 12]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * ঢাকার রঙিন রিকশা ও রিকশাচালকের 3D মডেল
 */
export const RealisticRickshaw: React.FC<{ color?: string }> = ({ color = '#facc15' }) => {
  const artTex = useMemo(
    () =>
      getSignTexture('সুপারহিট!', {
        width: 256,
        height: 128,
        bgColor: '#be123c',
        textColor: '#fef08a',
        borderColor: '#22c55e',
        borderWidth: 8,
        subText: 'মায়ের দোয়া রিকশা',
        subTextColor: '#ffffff',
        fontSize: 42,
        subFontSize: 22,
      }),
    []
  );

  return (
    <group>
      {[
        [-0.52, 0.32, 0.45],
        [0.52, 0.32, 0.45],
        [0, 0.32, -0.68],
      ].map(([wx, wy, wz], idx) => (
        <group key={idx} position={[wx, wy, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.32, 0.32, 0.08, 14]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.09, 10]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 0.36, 0]}>
        <boxGeometry args={[0.96, 0.08, 1.3]} />
        <meshStandardMaterial color="#15803d" />
      </mesh>

      <mesh position={[0, 0.58, 0.4]}>
        <boxGeometry args={[0.92, 0.2, 0.52]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>

      <mesh position={[0, 1.32, 0.45]}>
        <boxGeometry args={[1.04, 0.24, 0.68]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 1.46, 0.45]}>
        <boxGeometry args={[0.98, 0.08, 0.62]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>
      <mesh position={[-0.49, 0.96, 0.52]}>
        <boxGeometry args={[0.06, 0.58, 0.52]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0.49, 0.96, 0.52]}>
        <boxGeometry args={[0.06, 0.58, 0.52]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.95, 0.78]}>
        <planeGeometry args={[0.94, 0.68]} />
        {artTex ? (
          <meshBasicMaterial map={artTex} />
        ) : (
          <meshStandardMaterial color="#be123c" />
        )}
      </mesh>

      <group position={[0, 0, -0.32]}>
        <mesh position={[0, 0.48, 0]}>
          <boxGeometry args={[0.28, 0.42, 0.22]} />
          <meshStandardMaterial color="#1d4ed8" />
        </mesh>
        <mesh position={[0, 0.85, 0]}>
          <boxGeometry args={[0.32, 0.36, 0.2]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
        <mesh position={[0, 1.14, 0]}>
          <sphereGeometry args={[0.13, 10, 10]} />
          <meshStandardMaterial color="#b45309" />
        </mesh>
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.135, 10, 8]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0, 0.78, -0.24]}>
          <boxGeometry args={[0.55, 0.05, 0.05]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>
      </group>
    </group>
  );
};

/**
 * ঢাকার সবুজ সিএনজি অটোরিকশা (CNG Auto-Rickshaw)
 */
export const RealisticCNG: React.FC = () => {
  return (
    <group>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[1.18, 0.65, 1.85]} />
        <meshStandardMaterial color="#15803d" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.15, 0.1]}>
        <boxGeometry args={[1.14, 0.55, 1.5]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.05, -0.66]}>
        <boxGeometry args={[0.98, 0.42, 0.05]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[0, 1.08, 0.86]}>
        <boxGeometry args={[1.05, 0.45, 0.04]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.6} />
      </mesh>
      {[
        [-0.58, 0.28, 0.55],
        [0.58, 0.28, 0.55],
        [0, 0.28, -0.7],
      ].map(([wx, wy, wz], i) => (
        <mesh key={i} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.26, 0.26, 0.14, 12]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      ))}
    </group>
  );
};

/**
 * মেট্রোরেল পিলার, পোস্টার, হলুদ-কালো ডিভাইডার, গাছ এবং প্রশস্ত রাস্তার ওপর মেট্রো স্টেশনের নাম বোর্ড
 */
export const MetroPillarWithStationSign: React.FC<{
  stationName: string;
  index: number;
  showStationSign?: boolean;
}> = ({ stationName, index, showStationSign = true }) => {
  const stationSignTex = useMemo(
    () =>
      getSignTexture(stationName, {
        width: 512,
        height: 150,
        bgColor: '#064e3b',
        textColor: '#ffffff',
        borderColor: '#e2e8f0',
        borderWidth: 8,
        subText: 'মেট্রোরেল স্টেশন • DHAKA METRO',
        subTextColor: '#4ade80',
        fontSize: 54,
        subFontSize: 22,
      }),
    [stationName]
  );

  const posterTex = useMemo(() => getPillarPosterTexture(index), [index]);

  return (
    <group>
      {/* ১. রাস্তার মাঝখানের হলুদ-কালো কার্ব ডিভাইডার আইল্যান্ড */}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[1.6, 0.28, 28]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      {[-11, -7, -3, 1, 5, 9].map((zOff, i) => (
        <React.Fragment key={i}>
          <mesh position={[0, 0.16, zOff]}>
            <boxGeometry args={[1.66, 0.28, 2.1]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#facc15' : '#0f172a'} />
          </mesh>
          <mesh position={[0, 0.46, zOff]}>
            <dodecahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial color="#15803d" roughness={0.8} />
          </mesh>
        </React.Fragment>
      ))}

      {/* ডিভাইডারের ওপর ঢাকার রাস্তার গাছ */}
      <group position={[0, 0, -9]}>
        <mesh position={[0, 1.3, 0]}>
          <cylinderGeometry args={[0.14, 0.18, 2.6, 6]} />
          <meshStandardMaterial color="#451a03" />
        </mesh>
        <mesh position={[0, 2.8, 0]}>
          <dodecahedronGeometry args={[1.18, 0]} />
          <meshStandardMaterial color="#166534" roughness={0.85} />
        </mesh>
      </group>

      {/* ২. মেট্রোরেলের বিশাল কংক্রিট পিলার */}
      <mesh position={[0, 4.1, 0]}>
        <boxGeometry args={[1.35, 8.2, 1.35]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.75} />
      </mesh>

      {/* পিলারের গায়ে রঙিন পোস্টার ও দেয়ালচিত্র */}
      <mesh position={[0, 2.35, 0.69]}>
        <planeGeometry args={[1.18, 2.65]} />
        {posterTex ? (
          <meshBasicMaterial map={posterTex} />
        ) : (
          <meshStandardMaterial color="#fef08a" />
        )}
      </mesh>

      {/* ৩. উপরের প্রশস্ত ফ্লেয়ার্ড পিয়ার ক্যাপ ও মেট্রোরেল ভায়াডাক্ট গার্ডার */}
      <mesh position={[0, 8.2, 0]}>
        <boxGeometry args={[12.8, 0.95, 2.4]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.7} />
      </mesh>
      <mesh position={[0, 9.0, 0]}>
        <boxGeometry args={[13.8, 0.85, 30]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.65} />
      </mesh>

      {/* ৪. মেট্রো স্টেশনের দুই পাশে জায়গার নাম বোর্ড (বাম ও ডান রাস্তার ঠিক উপরে) */}
      {showStationSign && (
        <>
          <group position={[-3.8, 8.15, 1.24]}>
            <mesh>
              <boxGeometry args={[3.8, 0.98, 0.08]} />
              <meshStandardMaterial color="#064e3b" />
            </mesh>
            <mesh position={[0, 0, 0.05]}>
              <planeGeometry args={[3.7, 0.9]} />
              {stationSignTex ? (
                <meshBasicMaterial map={stationSignTex} />
              ) : (
                <meshStandardMaterial color="#064e3b" />
              )}
            </mesh>
          </group>

          <group position={[3.8, 8.15, 1.24]}>
            <mesh>
              <boxGeometry args={[3.8, 0.98, 0.08]} />
              <meshStandardMaterial color="#064e3b" />
            </mesh>
            <mesh position={[0, 0, 0.05]}>
              <planeGeometry args={[3.7, 0.9]} />
              {stationSignTex ? (
                <meshBasicMaterial map={stationSignTex} />
              ) : (
                <meshStandardMaterial color="#064e3b" />
              )}
            </mesh>
          </group>
        </>
      )}
    </group>
  );
};

/**
 * প্রশস্ত রাস্তার বাম পাশে বাস স্টেশন ছাউনি, জেব্রা ক্রসিং ও জায়গার নামের বড় সাইনবোর্ড
 */
export const DhakaBusStation: React.FC<{
  stopName: string;
  waitingPassengers: number;
}> = ({ stopName, waitingPassengers }) => {
  const busStopSignTex = useMemo(
    () =>
      getSignTexture(`🚌 ${stopName} বাস স্টেশন`, {
        width: 512,
        height: 150,
        bgColor: '#065f46',
        textColor: '#ffffff',
        borderColor: '#facc15',
        borderWidth: 8,
        subText: 'যাত্রী ওঠানামার নির্ধারিত স্টপেজ • বাম লেনে থামুন',
        subTextColor: '#fef08a',
        fontSize: 44,
        subFontSize: 22,
      }),
    [stopName]
  );

  const poleSignTex = useMemo(
    () =>
      getSignTexture(stopName, {
        width: 320,
        height: 110,
        bgColor: '#064e3b',
        textColor: '#ffffff',
        borderColor: '#ffffff',
        borderWidth: 6,
        subText: 'বাস স্টপেজ ⬅',
        subTextColor: '#4ade80',
        fontSize: 42,
        subFontSize: 20,
      }),
    [stopName]
  );

  const zebraPositions = [-9.2, -7.6, -6.0, -4.4, -2.8, 2.8, 4.4, 6.0, 7.6, 9.2];

  return (
    <group>
      {/* ১. বাম লেনের ওপর প্রশস্ত সবুজ Braking Pickup Zone */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-7.2, 0.03, 0]}>
        <planeGeometry args={[6.2, 13]} />
        <meshStandardMaterial color="#22c55e" transparent opacity={0.45} />
      </mesh>

      {/* ২. প্রশস্ত রাস্তার ওপর সাদা জেব্রা ক্রসিং */}
      {zebraPositions.map((xPos, idx) => (
        <mesh
          key={`zebra-${idx}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[xPos, 0.025, -7.2]}
        >
          <planeGeometry args={[0.85, 3.0]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
      ))}

      {/* ৩. বাস স্টেশন ছাউনি (Realistic Bus Shelter on Left Footpath) */}
      <group position={[-11.8, 0, 0]}>
        <mesh position={[-0.7, 1.55, 0]}>
          <boxGeometry args={[0.2, 3.0, 7.2]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0.5, 1.55, -3.2]}>
          <cylinderGeometry args={[0.09, 0.09, 3.1, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.6} />
        </mesh>
        <mesh position={[0.5, 1.55, 3.2]}>
          <cylinderGeometry args={[0.09, 0.09, 3.1, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.6} />
        </mesh>
        <mesh position={[-0.15, 0.58, 0]}>
          <boxGeometry args={[0.75, 0.14, 5.2]} />
          <meshStandardMaterial color="#0284c7" />
        </mesh>
        <mesh position={[0.15, 3.15, 0]}>
          <boxGeometry args={[2.4, 0.24, 7.6]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* ৪. বাস স্টেশনের ছাদের ওপর সামনের দিকে মুখ করা বিশাল নাম বোর্ড */}
        <mesh position={[1.4, 3.85, 3.2]}>
          <boxGeometry args={[4.4, 1.25, 0.14]} />
          <meshStandardMaterial color="#065f46" />
        </mesh>
        <mesh position={[1.4, 3.85, 3.28]}>
          <planeGeometry args={[4.3, 1.18]} />
          {busStopSignTex ? (
            <meshBasicMaterial map={busStopSignTex} />
          ) : (
            <meshStandardMaterial color="#065f46" />
          )}
        </mesh>

        {/* ৫. রাস্তার ধারে সবুজ স্ট্রিট সাইনবোর্ড খুঁটি */}
        <group position={[1.6, 0, 5.2]}>
          <mesh position={[0, 2.0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 4.0, 8]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0.9, 3.5, 0]}>
            <boxGeometry args={[2.6, 0.88, 0.09]} />
            <meshStandardMaterial color="#064e3b" />
          </mesh>
          <mesh position={[0.9, 3.5, 0.06]}>
            <planeGeometry args={[2.5, 0.8]} />
            {poleSignTex ? (
              <meshBasicMaterial map={poleSignTex} />
            ) : (
              <meshStandardMaterial color="#064e3b" />
            )}
          </mesh>
        </group>
      </group>

      {/* ৬. অপেক্ষমাণ যাত্রীদের 3D মডেল */}
      {Array.from({ length: waitingPassengers }).map((_, idx) => (
        <group key={idx} position={[-10.5, 0, -2.8 + idx * 0.82]}>
          <mesh position={[0, 0.68, 0]}>
            <capsuleGeometry args={[0.22, 0.68, 4, 8]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#f97316' : idx % 3 === 1 ? '#0284c7' : '#ec4899'}
            />
          </mesh>
          <mesh position={[0, 1.28, 0]}>
            <sphereGeometry args={[0.16, 8, 8]} />
            <meshStandardMaterial color="#d97706" />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * প্রশস্ত রাস্তার দুই পাশের বহুতল ভবন, দোকানের সাইনবোর্ড, লাল ছাতার ফলের ভ্যান ও ওভারহেড গ্যান্ট্রি বোর্ড
 */
export const DhakaStreetSideSegment: React.FC<{
  index: number;
  nextStopName: string;
}> = ({ index, nextStopName }) => {
  const leftShops = [
    { name: 'তাজ বিরিয়ানি হাউস', sub: 'কাচ্চি • তেহারি • বোরহানি', bg: '#ea580c' },
    { name: 'বিসমিল্লাহ ব্যাটারি হাউস', sub: 'আইপিএস ও বাসের ব্যাটারি বিক্রয়', bg: '#15803d' },
    { name: 'গ্রামীণ চা স্টল', sub: 'মালাই চা • বিস্কুট • কলা', bg: '#7e22ce' },
  ];
  const rightShops = [
    { name: 'আলিফ কোচিং সেন্টার', sub: 'ভর্তি চলছে! শতভাগ পাশের নিশ্চয়তা', bg: '#047857' },
    { name: 'রহমান টায়ার হাউস', sub: 'বাস, ট্রাক ও সিএনজি টায়ার', bg: '#1d4ed8' },
    { name: 'টু-লেট: বিলবোর্ড ভাড়া হবে', sub: 'যোগাযোগ: ০১৭০০-০০০০০০', bg: '#b91c1c' },
  ];

  const leftShop = leftShops[index % leftShops.length];
  const rightShop = rightShops[index % rightShops.length];

  const leftSignTex = useMemo(
    () =>
      getSignTexture(leftShop.name, {
        width: 512,
        height: 128,
        bgColor: leftShop.bg,
        textColor: '#ffffff',
        borderColor: '#fef08a',
        borderWidth: 6,
        subText: leftShop.sub,
        subTextColor: '#fef08a',
        fontSize: 40,
        subFontSize: 22,
      }),
    [leftShop.name, leftShop.bg, leftShop.sub]
  );

  const rightSignTex = useMemo(
    () =>
      getSignTexture(rightShop.name, {
        width: 512,
        height: 128,
        bgColor: rightShop.bg,
        textColor: '#ffffff',
        borderColor: '#ffffff',
        borderWidth: 6,
        subText: rightShop.sub,
        subTextColor: '#fde047',
        fontSize: 38,
        subFontSize: 22,
      }),
    [rightShop.name, rightShop.bg, rightShop.sub]
  );

  const gantryTex = useMemo(
    () =>
      getSignTexture(`মাদককে না বলুন • সামনে ${nextStopName}`, {
        width: 1024,
        height: 160,
        bgColor: '#064e3b',
        textColor: '#ffffff',
        borderColor: '#ffffff',
        borderWidth: 8,
        subText: 'ট্রাফিক আইন মেনে চলুন • বাম লেনে বাস স্টেশন',
        subTextColor: '#4ade80',
        fontSize: 50,
        subFontSize: 24,
      }),
    [nextStopName]
  );

  const bldgColorsLeft = ['#9a3412', '#a3a380', '#7c2d12'];
  const bldgColorsRight = ['#78350f', '#cbd5e1', '#991b1b'];

  return (
    <group>
      {/* বাম পাশের বহুতল বিল্ডিং, দোকান ও ফলের ভ্যান */}
      <group position={[-16.2, 0, 0]}>
        <mesh position={[0, 6.0, 0]}>
          <boxGeometry args={[5.2, 12, 18]} />
          <meshStandardMaterial color={bldgColorsLeft[index % 3]} roughness={0.85} />
        </mesh>

        {[4.0, 6.6, 9.2].map((yPos, fIdx) =>
          [-5.5, -1.8, 1.8, 5.5].map((zPos, wIdx) => (
            <mesh key={`lw-${fIdx}-${wIdx}`} position={[2.63, yPos, zPos]}>
              <boxGeometry args={[0.08, 1.3, 1.8]} />
              <meshStandardMaterial color="#1e293b" />
            </mesh>
          ))
        )}

        <mesh position={[2.62, 1.4, 0]}>
          <boxGeometry args={[0.1, 2.7, 15.5]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
        </mesh>

        <mesh position={[3.2, 2.75, 0]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[1.6, 0.12, 16]} />
          <meshStandardMaterial color={index % 2 === 0 ? '#1d4ed8' : '#dc2626'} />
        </mesh>

        <mesh position={[2.72, 3.45, 2]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[8.5, 1.4]} />
          {leftSignTex ? (
            <meshBasicMaterial map={leftSignTex} />
          ) : (
            <meshStandardMaterial color={leftShop.bg} />
          )}
        </mesh>

        {/* ফুটপাতের ওপর লাল ছাতার ফলের ভ্যান */}
        <group position={[4.2, 0.25, -4]}>
          <mesh position={[0, 0.55, 0]}>
            <boxGeometry args={[1.4, 0.18, 2.2]} />
            <meshStandardMaterial color="#78350f" />
          </mesh>
          <mesh position={[0, 0.78, 0]}>
            <boxGeometry args={[1.05, 0.28, 1.6]} />
            <meshStandardMaterial color="#facc15" />
          </mesh>
          <mesh position={[0, 1.4, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 1.6, 6]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
          <mesh position={[0, 2.18, 0]}>
            <coneGeometry args={[1.45, 0.48, 8]} />
            <meshStandardMaterial color="#dc2626" />
          </mesh>
        </group>
      </group>

      {/* ডান পাশের বহুতল বিল্ডিং, কোচিং সেন্টার ও চায়ের টং */}
      <group position={[16.2, 0, 0]}>
        <mesh position={[0, 6.0, 0]}>
          <boxGeometry args={[5.2, 12, 18]} />
          <meshStandardMaterial color={bldgColorsRight[index % 3]} roughness={0.85} />
        </mesh>

        {[4.0, 6.6, 9.2].map((yPos, fIdx) =>
          [-5.5, -1.8, 1.8, 5.5].map((zPos, wIdx) => (
            <mesh key={`rw-${fIdx}-${wIdx}`} position={[-2.63, yPos, zPos]}>
              <boxGeometry args={[0.08, 1.3, 1.8]} />
              <meshStandardMaterial color="#1e293b" />
            </mesh>
          ))
        )}

        <mesh position={[-2.62, 1.4, 0]}>
          <boxGeometry args={[0.1, 2.7, 15.5]} />
          <meshStandardMaterial color="#cbd5e1" />
        </mesh>

        <mesh position={[-3.2, 2.75, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[1.6, 0.12, 16]} />
          <meshStandardMaterial color="#0284c7" />
        </mesh>

        <mesh position={[-2.72, 3.45, 2]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[8.5, 1.4]} />
          {rightSignTex ? (
            <meshBasicMaterial map={rightSignTex} />
          ) : (
            <meshStandardMaterial color={rightShop.bg} />
          )}
        </mesh>

        {/* ডান ফুটপাতের চায়ের টং ও লাল ছাতা */}
        <group position={[-4.2, 0.25, 3]}>
          <mesh position={[0, 0.65, 0]}>
            <boxGeometry args={[1.6, 1.15, 1.9]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, 2.15, 0]}>
            <coneGeometry args={[1.5, 0.5, 8]} />
            <meshStandardMaterial color="#dc2626" />
          </mesh>
        </group>
      </group>

      {/* ওভারহেড সবুজ ট্রাফিক গ্যান্ট্রি বোর্ড (প্রশস্ত রাস্তার ওপর) */}
      {index === 1 && (
        <group position={[0, 0, -6]}>
          <mesh position={[-10.8, 3.4, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 6.8, 8]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[10.8, 3.4, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 6.8, 8]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0, 5.9, 0]}>
            <boxGeometry args={[21.8, 1.4, 0.14]} />
            <meshStandardMaterial color="#064e3b" />
          </mesh>
          <mesh position={[0, 5.9, 0.09]}>
            <planeGeometry args={[21.2, 1.3]} />
            {gantryTex ? (
              <meshBasicMaterial map={gantryTex} />
            ) : (
              <meshStandardMaterial color="#064e3b" />
            )}
          </mesh>
        </group>
      )}
    </group>
  );
};
