import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

export function GameBannerAd() {
  if (Platform.OS === 'web') {
    return null;
  }

  return (
    <View style={styles.bannerContainer} pointerEvents="none">
      <View style={styles.testBanner}>
        <Text style={styles.bannerText}>AdMob Banner Ready (Development Test Mode)</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    position: 'absolute',
    bottom: 2,
    alignSelf: 'center',
  },
  testBanner: {
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 4,
  },
  bannerText: {
    color: '#64748b',
    fontSize: 9,
  },
});

