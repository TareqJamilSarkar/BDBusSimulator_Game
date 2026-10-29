import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/useGameStore';

export const MainMenu = () => {
  const { currentRoute, busSkin, taka, restartGame, setScreen } = useGameStore();

  return (
    <View style={styles.menuContainer}>
      <View style={styles.menuCard}>
        <Text style={styles.menuTitle}>🚌 ওস্তাদ ডাইনে বামে!</Text>
        <Text style={styles.menuSub}>ঢাকার লোকাল বাস সিমুলেটর (3D)</Text>

        <View style={styles.infoBanner}>
          <Text style={styles.infoText}>ব্যবহৃত বাস: "{busSkin}"</Text>
          <Text style={styles.infoText}>রুট: {currentRoute.name}</Text>
          <Text style={styles.infoTaka}>জমা ক্যাশ: ৳ {taka}</Text>
        </View>

        <TouchableOpacity style={styles.menuBtn} onPress={restartGame}>
          <Text style={styles.menuBtnText}>🎮 খেলা শুরু করুন</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuBtnRoute}
          onPress={() => setScreen('map_select')}
        >
          <Text style={styles.menuBtnText}>🗺️ রুট সিলেক্ট করে খেলুন</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuBtnSec}
          onPress={() => setScreen('garage')}
        >
          <Text style={styles.menuBtnSecText}>🛠️ গ্যারেজ ও মডিফিকেশন</Text>
        </TouchableOpacity>

        {/* প্রফেশনাল ডেভেলপার ক্রেডিট ব্যাজ */}
        <View style={styles.creditDivider} />
        <View style={styles.creditBadge}>
          <Text style={styles.creditLabel}>✨ DEVELOPED & CREATED BY ✨</Text>
          <Text style={styles.creditText}>
            {/* This game is made by{' '} */}
            <Text style={styles.creditAuthor}>Tareq Jamil Sarkar Samrat</Text>
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  menuContainer: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  menuCard: {
    width: '100%',
    maxWidth: 430,
    backgroundColor: '#1e293b',
    borderRadius: 20,
    padding: 26,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#facc15',
  },
  menuTitle: {
    color: '#facc15',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
  },
  menuSub: {
    color: '#cbd5e1',
    fontSize: 15,
    marginBottom: 18,
    textAlign: 'center',
  },
  infoBanner: {
    width: '100%',
    backgroundColor: '#0f172a',
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  infoText: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '600',
  },
  infoTaka: {
    color: '#4ade80',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 2,
  },
  menuBtn: {
    backgroundColor: '#16a34a',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  menuBtnRoute: {
    backgroundColor: '#0284c7',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  menuBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  menuBtnSec: {
    backgroundColor: '#334155',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#475569',
  },
  menuBtnSecText: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: 'bold',
  },
  creditDivider: {
    width: '100%',
    height: 1,
    backgroundColor: '#334155',
    marginTop: 20,
    marginBottom: 14,
  },
  creditBadge: {
    width: '100%',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(250, 204, 21, 0.45)',
    alignItems: 'center',
    gap: 4,
  },
  creditLabel: {
    color: '#38bdf8',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  creditText: {
    color: '#e2e8f0',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  creditAuthor: {
    color: '#facc15',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
