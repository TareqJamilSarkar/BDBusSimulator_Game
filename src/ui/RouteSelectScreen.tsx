import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useGameStore, GAME_ROUTES } from '../store/useGameStore';

export const RouteSelectScreen = () => {
  const { setRoute, setScreen } = useGameStore();

  const handleSelect = (routeId: string) => {
    setRoute(routeId);
    setScreen('playing'); // রুট সিলেক্ট করার সাথে গেম শুরু হবে
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🗺️ রুট ও ম্যাপ সিলেক্ট করুন</Text>
      <Text style={styles.subtitle}>ঢাকার কোন রাস্তায় আজ বাস চালাবেন, ওস্তাদ?</Text>

      <View style={styles.cardContainer}>
        {Object.values(GAME_ROUTES).map((route) => (
          <TouchableOpacity
            key={route.id}
            style={styles.routeCard}
            onPress={() => handleSelect(route.id)}
          >
            <Text style={styles.routeName}>{route.name}</Text>
            <Text style={styles.routeStops}>
              স্টপেজ: {route.stops.join(' ➔ ')}
            </Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>চ্যালেঞ্জ: {route.difficulty}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => setScreen('menu')}>
        <Text style={styles.backText}>⬅️ মূল মেনুতে ফিরে যান</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    color: '#facc15',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 25,
  },
  cardContainer: {
    width: '100%',
    maxWidth: 420,
    gap: 15,
  },
  routeCard: {
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 18,
    borderWidth: 2,
    borderColor: '#334155',
  },
  routeName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  routeStops: {
    color: '#cbd5e1',
    fontSize: 13,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: '#ca8a04',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  backBtn: {
    marginTop: 30,
  },
  backText: {
    color: '#60a5fa',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

