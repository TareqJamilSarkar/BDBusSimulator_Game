import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useGameStore } from '../store/useGameStore';

const SLOGANS = [
  'মায়ের দোয়া পরিবহন',
  'আল্লাহ ভরসা স্পেশাল',
  'বাপের রাস্তা নাকি?',
  'রংবাজ কোম্পানি',
  'ক্ষ্যাপ মারা বাস',
  'হর্ন দিন, সাইড নিন',
  'দেখিস না কেন, কানা নাকি?',
  'জীবন একটা ডাবল ডেকার, উপরে উঠলে নিচে তাকায় না',
];

export const GarageScreen = () => {
  const {
    taka,
    busHealth,
    busSkin,
    upgradeLevel,
    setBusSkin,
    upgradeItem,
    repairBus,
    setScreen,
  } = useGameStore();

  const engineCost = upgradeLevel.engine * 200;
  const brakesCost = upgradeLevel.brakes * 150;
  const hornCost = upgradeLevel.horn * 120;

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>🛠️ ওস্তাদের মডিফিকেশন গ্যারেজ</Text>
      <Text style={styles.takaText}>জমা টাকা: ৳ {taka}</Text>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* বাস স্লোগান / স্কিন সেকশন */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>🚌 বাসের পেছনের বিখ্যাত স্লোগান</Text>
          <View style={styles.sloganRow}>
            {SLOGANS.map((slogan) => (
              <TouchableOpacity
                key={slogan}
                style={[styles.sloganBtn, busSkin === slogan && styles.sloganActive]}
                onPress={() => setBusSkin(slogan)}
              >
                <Text style={[styles.sloganText, busSkin === slogan && styles.sloganTextActive]}>
                  {slogan}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ইঞ্জিন আপগ্রেড */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>⚙️ ইঞ্জিন পাওয়ার (লেভেল {upgradeLevel.engine})</Text>
          <Text style={styles.descText}>বাসের স্পিড ও ওভারটেকিং ক্ষমতা বাড়াবে।</Text>
          <TouchableOpacity
            style={styles.upgradeBtn}
            onPress={() => upgradeItem('engine', engineCost)}
          >
            <Text style={styles.upgradeBtnText}>আপগ্রেড করুন (৳ {engineCost})</Text>
          </TouchableOpacity>
        </View>

        {/* ব্রেক আপগ্রেড */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>🛑 হাইড্রোলিক ব্রেক (লেভেল {upgradeLevel.brakes})</Text>
          <Text style={styles.descText}>স্টপেজে নিখুঁতভাবে ব্রেক করতে সাহায্য করবে।</Text>
          <TouchableOpacity
            style={styles.upgradeBtn}
            onPress={() => upgradeItem('brakes', brakesCost)}
          >
            <Text style={styles.upgradeBtnText}>আপগ্রেড করুন (৳ {brakesCost})</Text>
          </TouchableOpacity>
        </View>

        {/* হর্ন আপগ্রেড */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>📢 হাইড্রোলিক হর্ন (লেভেল {upgradeLevel.horn})</Text>
          <Text style={styles.descText}>হর্নের আওয়াজ বাড়াবে এবং রিকশা দ্রুত সাইড দেবে।</Text>
          <TouchableOpacity
            style={styles.upgradeBtn}
            onPress={() => upgradeItem('horn', hornCost)}
          >
            <Text style={styles.upgradeBtnText}>আপগ্রেড করুন (৳ {hornCost})</Text>
          </TouchableOpacity>
        </View>

        {/* বাস মেরামত / ফিটনেস */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>🔧 বডি ডেন্টিং ও পেইন্টিং (ফিটনেস: {busHealth}%)</Text>
          <Text style={styles.descText}>ধাক্কা লাগা বাসের বডি ১০০% ফিট করুন।</Text>
          <TouchableOpacity
            style={[styles.upgradeBtn, busHealth >= 100 && styles.disabledBtn]}
            onPress={repairBus}
            disabled={busHealth >= 100}
          >
            <Text style={styles.upgradeBtnText}>
              {busHealth >= 100 ? '✅ বাস একদম ফিট আছে' : 'মেরামত করুন (৳ ১০০)'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ব্যাক বাটন */}
      <TouchableOpacity style={styles.backBtn} onPress={() => setScreen('menu')}>
        <Text style={styles.backBtnText}>🏁 ড্রাইভিংয়ে ফিরে যান</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: '#facc15',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  takaText: {
    color: '#4ade80',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  scrollContent: {
    gap: 15,
    paddingBottom: 30,
  },
  sectionCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#334155',
  },
  sectionTitle: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  descText: {
    color: '#94a3b8',
    fontSize: 12,
    marginBottom: 10,
  },
  sloganRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sloganBtn: {
    backgroundColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  sloganActive: {
    backgroundColor: '#15803d',
    borderWidth: 1,
    borderColor: '#4ade80',
  },
  sloganText: {
    color: '#cbd5e1',
    fontSize: 13,
  },
  sloganTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  upgradeBtn: {
    backgroundColor: '#ca8a04',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledBtn: {
    backgroundColor: '#475569',
  },
  upgradeBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  backBtn: {
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 30,
  },
  backBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

