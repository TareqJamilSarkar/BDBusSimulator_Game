import { VoiceKey } from '../utils/soundManager';
import { ObstacleData } from './GameScene';

export interface HelperSensorDecision {
  message: string;
  level: 'normal' | 'warning' | 'danger';
  audioKey: VoiceKey;
}

export function evaluateHelperSensor(
  closestThreat: ObstacleData | null,
  minDistanceZ: number,
  busX: number,
  stoppageZ: number,
  waitingCount: number,
  currentStopName: string,
  distToStop: number
): HelperSensorDecision | null {
  if (stoppageZ > -48 && stoppageZ < -6 && waitingCount > 0) {
    return {
      message: `ওস্তাদ সামনে ${currentStopName} স্টপেজ! বামে চাপায়া ব্রেক ধরেন!`,
      level: 'warning',
      audioKey: 'stoppage_ahead',
    };
  }

  if (closestThreat) {
    const lateralDiff = closestThreat.x - busX;

    if (minDistanceZ < 6 && Math.abs(lateralDiff) < 1.6) {
      return {
        message: 'ঠাস! ঠাস! ওস্তাদ ব্রেক ধরেন! রিকশা মাইরা দিলেন তো!',
        level: 'danger',
        audioKey: 'brake_danger',
      };
    } else if (lateralDiff < -0.5) {
      return {
        message:
          closestThreat.type === 'rickshaw'
            ? 'ওস্তাদ বামে রিকশা! ডাইনে চাপায়া টান দেন!'
            : 'ওস্তাদ বামে লাল বাস! ওরে সাইড দিয়েন না!',
        level: 'warning',
        audioKey: closestThreat.type === 'rickshaw' ? 'bame_rickshaw' : 'bame_lal_bus',
      };
    } else if (lateralDiff > 0.5) {
      return {
        message: 'ওস্তাদ ডাইনে গাড়ি! বামে জায়গা আছে, চাকা যায়!',
        level: 'warning',
        audioKey: 'daine_gari',
      };
    } else {
      return {
        message: 'ওস্তাদ সামনে জ্যাম! ডাইনে-বামে দেইখা ওভারটেক করেন!',
        level: 'warning',
        audioKey: 'samne_jam',
      };
    }
  }

  if (distToStop > 25) {
    return {
      message: 'খালি গাড়ি! ভেতরে পুরা ফাঁকা! ওস্তাদ টান দেন!',
      level: 'normal',
      audioKey: 'khali_gari',
    };
  }

  return null;
}

