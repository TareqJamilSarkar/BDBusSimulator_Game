import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useGameStore, DHAKA_STOPS } from '../store/useGameStore';

export const HUD = () => {
  const { width } = useWindowDimensions();
  const isWide = width >= 700;

  const {
    currentRoute,
    speed,
    isDoorOpen,
    taka,
    busHealth,
    passengers,
    maxCapacity,
    stopIndex,
    stopDistance,
    waitingPassengers,
    isBoarding,
    busSkin,
    helperDialogue,
    helperAlertLevel,
    setSteering,
    setBraking,
    toggleDoor,
    triggerHorn,
    setScreen,
  } = useGameStore();

  const stopsList = currentRoute?.stops?.length ? currentRoute.stops : DHAKA_STOPS;
  const nextStopName = stopsList[stopIndex % stopsList.length];
  const isOverloaded = passengers > maxCapacity;

  const alertBorderColors = {
    normal: '#22c55e',
    warning: '#f59e0b',
    danger: '#ef4444',
  };

  const alertBadgeColors = {
    normal: '#15803d',
    warning: '#d97706',
    danger: '#dc2626',
  };

  return (
    <View style={styles.hudWrapper} pointerEvents="box-none">
      {/* ==================== TOP BAR (উপরে দুই কোণায় কম্প্যাক্ট স্ট্যাটাস ও মাঝখানে স্টেশন ব্যাজ) ==================== */}
      <View style={styles.topBar} pointerEvents="box-none">
        {/* বাম কোণা: টাকা, যাত্রী ও ফিটনেস */}
        <View style={styles.topLeftCard}>
          <View style={styles.stopHeaderRow}>
            <Text style={styles.stopTitle}>
              🚏 স্টেশন: {nextStopName} ({stopDistance}m)
            </Text>
            <View style={styles.speedPill}>
              <Text style={styles.speedText}>⚡ {speed} km/h</Text>
            </View>
          </View>

          <Text style={styles.stopSubText} numberOfLines={1}>
            {isBoarding
              ? `🟢 যাত্রী উঠছে... (বাকি ${waitingPassengers} জন)`
              : `অপেক্ষমাণ যাত্রী: ${waitingPassengers} জন • বাম লেনে থামুন`}
          </Text>

          <View style={styles.fitnessRow}>
            <Text style={styles.healthLabel}>ফিটনেস {busHealth}%</Text>
            <View style={styles.healthBarBg}>
              <View
                style={[
                  styles.healthBarFill,
                  {
                    width: `${busHealth}%`,
                    backgroundColor: busHealth > 50 ? '#22c55e' : '#ef4444',
                  },
                ]}
              />
            </View>
            <Text style={styles.sloganTag} numberOfLines={1}>
              🚌 {busSkin}
            </Text>
          </View>
        </View>

        {/* মাঝখানে উপরে ছোট স্টেশন/রুট পিল (স্ক্রিনশট ২ ও ৪-এর লাল পিলের মতো) */}
        {isWide && (
          <View style={styles.topCenterAlertPill} pointerEvents="none">
            <Text style={styles.topCenterAlertText}>
              🚇 মেট্রো ও বাস স্টেশন: {nextStopName} • {stopDistance} মিটার সামনে
            </Text>
          </View>
        )}

        {/* ডান কোণা: টাকা, যাত্রী সংখ্যা ও কুইক মেনু বাটন */}
        <View style={styles.topRightColumn}>
          <View style={styles.statsRow}>
            <View style={styles.takaBox}>
              <Text style={styles.takaText}>৳ {taka}</Text>
            </View>
            <View
              style={[
                styles.passengerBox,
                isOverloaded && { backgroundColor: '#dc2626', borderColor: '#f87171' },
              ]}
            >
              <Text style={styles.passengerText}>
                👥 {passengers}/{maxCapacity}
                {isOverloaded ? ' (বাদুড়ঝোলা!)' : ''}
              </Text>
            </View>
          </View>

          <View style={styles.quickNavRow}>
            <TouchableOpacity
              style={styles.miniNavBtn}
              onPress={() => setScreen('garage')}
            >
              <Text style={styles.miniNavText}>🛠️ গ্যারেজ</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.miniNavBtn}
              onPress={() => setScreen('map_select')}
            >
              <Text style={styles.miniNavText}>🗺️ রুট</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* ==================== BOTTOM AREA (নিচে হেল্পার ডায়লগ, কন্ট্রোল ও ব্রেকিং নিউজ টিকার) ==================== */}
      <View style={styles.bottomWrapper} pointerEvents="box-none">
        <View style={styles.bottomArea} pointerEvents="box-none">
          {/* মোবাইল/ছোট স্ক্রিনে হেল্পার ডায়লগ বাটনের ঠিক উপরে কম্প্যাক্ট পিল হিসেবে থাকবে */}
          {!isWide && (
            <View
              style={[
                styles.helperPillMobile,
                { borderColor: alertBorderColors[helperAlertLevel] },
              ]}
              pointerEvents="none"
            >
              <View
                style={[
                  styles.helperTagBadge,
                  { backgroundColor: alertBadgeColors[helperAlertLevel] },
                ]}
              >
                <Text style={styles.helperTagText}>🗣️ হেল্পার সাদ্দাম</Text>
              </View>
              <Text style={styles.helperSpeech} numberOfLines={2}>
                {helperDialogue}
              </Text>
            </View>
          )}

          <View style={styles.controlsRow} pointerEvents="box-none">
            {/* বাম পাশের স্টিয়ারিং বাটন */}
            <View style={styles.steeringRow}>
              <TouchableOpacity
                style={styles.ctrlBtn}
                onPressIn={() => setSteering(-1)}
                onPressOut={() => setSteering(0)}
              >
                <Text style={styles.btnText}>⬅️ বামে</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.ctrlBtn}
                onPressIn={() => setSteering(1)}
                onPressOut={() => setSteering(0)}
              >
                <Text style={styles.btnText}>ডাইনে ➡️</Text>
              </TouchableOpacity>
            </View>

            {/* বড় স্ক্রিনে (Web/Landscape) দুই পাশের বাটনের মাঝখানে নিচে কম্প্যাক্ট হেল্পার ডায়লগ বক্স */}
            {isWide && (
              <View
                style={[
                  styles.helperPillCenter,
                  { borderColor: alertBorderColors[helperAlertLevel] },
                ]}
                pointerEvents="none"
              >
                <View style={styles.helperHeaderInline}>
                  <View
                    style={[
                      styles.helperTagBadge,
                      { backgroundColor: alertBadgeColors[helperAlertLevel] },
                    ]}
                  >
                    <Text style={styles.helperTagText}>🗣️ হেল্পার সাদ্দাম</Text>
                  </View>
                  <Text style={styles.routeHintText}>{currentRoute.name}</Text>
                </View>
                <Text style={styles.helperSpeech} numberOfLines={2}>
                  {helperDialogue}
                </Text>
              </View>
            )}

            {/* ডান পাশের অ্যাকশন বাটন (গেট, হর্ন, ব্রেক) */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[
                  styles.ctrlBtn,
                  styles.doorBtn,
                  !isDoorOpen && styles.doorClosedBtn,
                ]}
                onPress={toggleDoor}
              >
                <Text style={styles.btnText}>
                  {isDoorOpen ? '🚪 গেট খোলা' : '🔒 গেট বন্ধ'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.ctrlBtn, styles.hornBtn]}
                onPress={triggerHorn}
              >
                <Text style={styles.btnText}>📢 হর্ন</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.ctrlBtn, styles.brakeBtn]}
                onPressIn={() => setBraking(true)}
                onPressOut={() => setBraking(false)}
              >
                <Text style={styles.btnText}>🛑 ব্রেক</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* নিচের প্রান্তে দেশি টিভি ব্রেকিং নিউজ টিকার (স্ক্রিনশট ১-৪ এর মতো) */}
        <View style={styles.newsTickerBar} pointerEvents="none">
          <View style={styles.newsLabelBox}>
            <Text style={styles.newsLabelText}>• খবর</Text>
          </View>
          <Text style={styles.newsTickerText} numberOfLines={1}>
            • একই সড়ক এ বছর তৃতীয়বার খোঁড়া হলো, “সমন্বয় চলছে” বলছে কর্তৃপক্ষ   • আবহাওয়া: আজ রাজধানীতে ধুলা, কাল আরও ধুলা   • ম্যানহোলের ঢাকনা চুরি ঠেকাতে ঢাকনায় নাম লেখার সিদ্ধান্ত
          </Text>
          <Text style={styles.newsBrandText}>OstadDaineBame</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hudWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 10,
    paddingHorizontal: 14,
  },
  topLeftCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.86)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#facc15',
    borderWidth: 1,
    borderColor: 'rgba(71, 85, 105, 0.5)',
    maxWidth: 310,
  },
  stopHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  stopTitle: {
    color: '#facc15',
    fontSize: 13,
    fontWeight: 'bold',
  },
  speedPill: {
    backgroundColor: 'rgba(2, 132, 199, 0.3)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#38bdf8',
  },
  speedText: {
    color: '#38bdf8',
    fontSize: 11,
    fontWeight: 'bold',
  },
  stopSubText: {
    color: '#e2e8f0',
    fontSize: 11,
    marginTop: 2,
  },
  fitnessRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  healthLabel: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: 'bold',
  },
  healthBarBg: {
    width: 60,
    height: 6,
    backgroundColor: '#334155',
    borderRadius: 3,
    overflow: 'hidden',
  },
  healthBarFill: {
    height: '100%',
  },
  sloganTag: {
    color: '#fef08a',
    fontSize: 10,
    fontWeight: '600',
    flexShrink: 1,
  },
  topCenterAlertPill: {
    backgroundColor: 'rgba(127, 29, 29, 0.92)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#facc15',
  },
  topCenterAlertText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  topRightColumn: {
    alignItems: 'flex-end',
    gap: 6,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  takaBox: {
    backgroundColor: 'rgba(21, 128, 61, 0.92)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#4ade80',
  },
  takaText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  passengerBox: {
    backgroundColor: 'rgba(2, 132, 199, 0.92)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#38bdf8',
  },
  passengerText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  quickNavRow: {
    flexDirection: 'row',
    gap: 6,
  },
  miniNavBtn: {
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#475569',
  },
  miniNavText: {
    color: '#e2e8f0',
    fontSize: 11,
    fontWeight: 'bold',
  },
  bottomWrapper: {
    gap: 6,
  },
  bottomArea: {
    paddingHorizontal: 14,
    gap: 8,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 10,
  },
  helperPillCenter: {
    flex: 1,
    maxWidth: 460,
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
    borderWidth: 2,
    alignSelf: 'center',
  },
  helperPillMobile: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 2,
  },
  helperHeaderInline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  helperTagBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 2,
  },
  helperTagText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  routeHintText: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: '600',
  },
  helperSpeech: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  steeringRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  ctrlBtn: {
    backgroundColor: 'rgba(15, 23, 42, 0.88)',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#475569',
  },
  doorBtn: {
    backgroundColor: 'rgba(3, 105, 161, 0.92)',
    borderColor: '#38bdf8',
  },
  doorClosedBtn: {
    backgroundColor: 'rgba(51, 65, 85, 0.92)',
    borderColor: '#64748b',
  },
  hornBtn: {
    backgroundColor: 'rgba(202, 138, 4, 0.92)',
    borderColor: '#fde047',
  },
  brakeBtn: {
    backgroundColor: 'rgba(185, 28, 28, 0.92)',
    borderColor: '#f87171',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  newsTickerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0c2d57',
    borderTopWidth: 2,
    borderTopColor: '#facc15',
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  newsLabelBox: {
    backgroundColor: '#1d4ed8',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  newsLabelText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  newsTickerText: {
    flex: 1,
    color: '#f8fafc',
    fontSize: 11,
    fontWeight: '600',
  },
  newsBrandText: {
    color: '#facc15',
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
