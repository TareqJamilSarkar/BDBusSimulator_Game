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
      message: `ওস্তাদ সামনে ${currentStopName} স্টপেজ! ক্ষ্যাপ দাঁড়ায়া আছে, বামে চাইপা আস্তে ব্রেক ধরেন!`,
      level: 'warning',
      audioKey: 'stoppage_ahead',
    };
  }

  if (closestThreat) {
    const lateralDiff = closestThreat.x - busX;

    if (minDistanceZ < 6 && Math.abs(lateralDiff) < 1.6) {
      return {
        message: 'ঠাস! ঠাস! ওস্তাদ ব্রেক ধরেন, ব্রেক ধরেন! আরে রিকশাডারে মাইরা দিলেন তো, চ্যাপ্টা হইয়া যাইবো!',
        level: 'danger',
        audioKey: 'brake_danger',
      };
    } else if (lateralDiff < -0.5) {
      return {
        message:
          closestThreat.type === 'rival_bus'
            ? 'ওস্তাদ বামে লাল বাস! ওই রংবাজটারে এক ইঞ্চিও সাইড দিয়েন না, বামে চাইপা রাখেন!'
            : 'ওস্তাদ বামে তেলাপোকা! রিকশাডারে চাপা দিয়েন না, ডাইনে চাইপা কাইট্টা টান দেন!',
        level: 'warning',
        audioKey: closestThreat.type === 'rival_bus' ? 'bame_lal_bus' : 'bame_rickshaw',
      };
    } else if (lateralDiff > 0.5) {
      return {
        message: 'ওস্তাদ ডাইনে প্লাস্টিক! বামে জায়গা আছে, চাকা যায়! বরাবর টানেন ওস্তাদ!',
        level: 'warning',
        audioKey: 'daine_gari',
      };
    } else {
      return {
        message: 'ওস্তাদ সামনে মহা জ্যাম! ডাইনে বামে চিপায় দিয়া কাইট্টা হান্দায়া যান!',
        level: 'warning',
        audioKey: 'samne_jam',
      };
    }
  }

  if (distToStop > 25) {
    return {
      message: 'ওস্তাদ বরাবর টান দেন! রাস্তা পুরা ফাঁকা! মামা হান্দাইয়া যান, পিছে গদির সিট খালি!',
      level: 'normal',
      audioKey: 'khali_gari',
    };
  }

  return null;
}
