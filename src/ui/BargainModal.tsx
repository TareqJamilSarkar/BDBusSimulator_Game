import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/useGameStore';

export const BargainModal = () => {
  const { activeKachal, resolveKachal } = useGameStore();

  if (!activeKachal) return null;

  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.headerBadge}>
            <Text style={styles.headerText}>🔥 বাসের ভেতর ক্যাচাল!</Text>
          </View>
          <Text style={styles.passengerTitle}>{activeKachal.passengerType}</Text>
        </View>

        <Text style={styles.complaintText}>{activeKachal.complaint}</Text>

        <View style={styles.btnRow}>
          {/* Option A: টাকা কম, স্পিড ঠিক থাকবে */}
          <TouchableOpacity
            style={[styles.choiceBtn, styles.btnSafe]}
            onPress={() => resolveKachal('A')}
          >
            <Text style={styles.btnTitle}>✅ {activeKachal.optionAText}</Text>
          </TouchableOpacity>

          {/* Option B: টাকা বেশি, কিন্তু বাস স্লো হয়ে যাবে */}
          <TouchableOpacity
            style={[styles.choiceBtn, styles.btnArgue]}
            onPress={() => resolveKachal('B')}
          >
            <Text style={styles.btnTitle}>🤬 {activeKachal.optionBText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    alignItems: 'center',
    zIndex: 50,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: 'rgba(15, 23, 42, 0.94)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: '#facc15',
    elevation: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  headerBadge: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
  },
  headerText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  passengerTitle: {
    color: '#facc15',
    fontSize: 14,
    fontWeight: 'bold',
  },
  complaintText: {
    color: '#f8fafc',
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 8,
    lineHeight: 17,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  choiceBtn: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSafe: {
    backgroundColor: '#15803d',
    borderWidth: 1,
    borderColor: '#4ade80',
  },
  btnArgue: {
    backgroundColor: '#b45309',
    borderWidth: 1,
    borderColor: '#fde047',
  },
  btnTitle: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
