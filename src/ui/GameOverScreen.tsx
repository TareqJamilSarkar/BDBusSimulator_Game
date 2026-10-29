import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/useGameStore';

export const GameOverScreen = () => {
  const { taka, restartGame, setScreen } = useGameStore();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.emoji}>💥🚌💨</Text>
        <Text style={styles.title}>গাড়ি শেষ, ওস্তাদ কাইন্দা দিছে!</Text>
        <Text style={styles.subtitle}>
          সার্জেন্টের কেস আর রিকশার গুঁতায় বাসের বডি পুরা ড্যামেজ হয়ে গেছে। আজকের মতো ক্যাশ জমা হয়েছে:
        </Text>

        <View style={styles.takaBadge}>
          <Text style={styles.takaVal}>৳ {taka}</Text>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={restartGame}>
          <Text style={styles.btnText}>🔄 আবার রুট ধরুন</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={() => setScreen('garage')}>
          <Text style={styles.btnText}>🛠️ গ্যারেজে যান</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#1e293b',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#dc2626',
  },
  emoji: {
    fontSize: 45,
    marginBottom: 10,
  },
  title: {
    color: '#f8fafc',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  takaBadge: {
    backgroundColor: '#15803d',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 20,
  },
  takaVal: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  primaryBtn: {
    backgroundColor: '#16a34a',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  secondaryBtn: {
    backgroundColor: '#334155',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

