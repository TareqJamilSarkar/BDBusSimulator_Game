import React, { useEffect } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { Canvas } from '@react-three/fiber';
import { GameScene } from './src/components/GameScene';
import { useGameStore } from './src/store/useGameStore';
import { soundManager } from './src/utils/soundManager';
import { BargainModal } from './src/ui/BargainModal';
import { GarageScreen } from './src/ui/GarageScreen';
import { GameOverScreen } from './src/ui/GameOverScreen';
import { RouteSelectScreen } from './src/ui/RouteSelectScreen';
import { GameBannerAd } from './src/ui/GameBannerAd';
import { HUD } from './src/ui/HUD';
import { MainMenu } from './src/ui/MainMenu';

export default function App() {
  const {
    screen,
    busHealth,
    setScreen,
    setSteering,
    setBraking,
    triggerHorn,
    resolveKachal,
  } = useGameStore();

  // ১. সাউন্ড প্রিলোড করার জন্য useEffect
  useEffect(() => {
    soundManager.init();
    return () => {
      soundManager.unloadAll();
    };
  }, []);

  // ২. যখনই স্ক্রিন 'playing'-এ যাবে, ব্যাকগ্রাউন্ড ট্রাফিক ও ফোক মিউজিক চালু হবে
  useEffect(() => {
    if (screen === 'playing') {
      soundManager.playBgm('traffic_ambient');
      soundManager.playBgm('folk_bgm');
    } else {
      soundManager.stopBgm('traffic_ambient');
      soundManager.stopBgm('folk_bgm');
    }
  }, [screen]);

  // ৩. বাস হেলথ জিরো হয়ে গেলে অটোমেটিক গেম ওভার স্ক্রিন ও হেল্পারের ভয়েস চলে আসবে
  useEffect(() => {
    if (busHealth <= 0 && screen === 'playing') {
      soundManager.playHelperVoice('game_over', 'danger', true);
      setScreen('gameover');
    }
  }, [busHealth, screen, setScreen]);

  // ৪. Website (PC Browser)-এর জন্য Keyboard Controls (A/D বা Arrow Keys, Space, H, 1/2)
  useEffect(() => {
    if (Platform.OS !== 'web') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') setSteering(-1);
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') setSteering(1);
      if (e.key === ' ' || e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        setBraking(true);
      }
      if (e.key === 'h' || e.key === 'H') {
        triggerHorn();
      }
      if (e.key === '1') {
        resolveKachal('A');
      }
      if (e.key === '2') {
        resolveKachal('B');
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(e.key)) {
        setSteering(0);
      }
      if ([' ', 'ArrowDown', 's', 'S'].includes(e.key)) {
        setBraking(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [setSteering, setBraking, triggerHorn, resolveKachal]);

  if (screen === 'garage') {
    return <GarageScreen />;
  }

  if (screen === 'map_select') {
    return <RouteSelectScreen />;
  }

  if (screen === 'gameover') {
    return <GameOverScreen />;
  }

  if (screen === 'menu') {
    return <MainMenu />;
  }

  return (
    <View style={styles.container}>
      {/* 3D Game World (প্রফেশনাল চেজ ক্যামেরা অ্যাঙ্গেল) */}
      <Canvas camera={{ position: [-4.5, 3.55, 7.2], fov: 64 }}>
        <GameScene />
      </Canvas>

      {/* HUD & Touch Controls */}
      <HUD />

      {/* ভাড়া নিয়ে ক্যাচাল পপ-আপ (Bargaining Mini-Event Modal) */}
      <BargainModal />

      {/* AdMob Banner Ad */}
      <GameBannerAd />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#cbd5e1',
  },
});
