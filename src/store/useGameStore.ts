import { create } from 'zustand';
import { soundManager, VoiceKey } from '../utils/soundManager';

export const DHAKA_STOPS = [
  'কাজীপাড়া',
  'শেওড়াপাড়া',
  'আগারগাঁও',
  'বিজয় সরণি',
  'ফার্মগেট',
  'শাহবাগ',
];

export interface RouteConfig {
  id: string;
  name: string;
  stops: string[];
  roadColor: string;
  ambientColor: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const GAME_ROUTES: Record<string, RouteConfig> = {
  mirpur_farmgate: {
    id: 'mirpur_farmgate',
    name: 'মিরপুর ১০ ➔ ফার্মগেট',
    stops: ['কাজীপাড়া', 'শেওড়াপাড়া', 'আগারগাঁও', 'বিজয় সরণি', 'ফার্মগেট', 'শাহবাগ'],
    roadColor: '#334155', // পিচ ঢালা রাস্তা
    ambientColor: '#0f172a',
    difficulty: 'Easy',
  },
  jatrabari_abdullahpur: {
    id: 'jatrabari_abdullahpur',
    name: 'যাত্রাবাড়ী ➔ আব্দুল্লাহপুর (মহা জ্যাম রুট)',
    stops: ['গুলিস্থান', 'প্রেসক্লাব', 'মালিবাগ', 'রামপুরা', 'উত্তরা'],
    roadColor: '#1e293b', // একটু ভাঙাচুরা ও কালো রাস্তা
    ambientColor: '#111827',
    difficulty: 'Hard', // বেশি জ্যাম ও লাল বাস
  },
};

export interface KachalEvent {
  id: string;
  passengerType: string;
  complaint: string;
  optionAText: string;
  optionATaka: number;
  optionBText: string;
  optionBTaka: number;
  optionBPenaltySec: number; // কত সেকেন্ড বাস স্লো থাকবে
  helperReplyA: string;
  helperReplyB: string;
}

export const KACHAL_SCENARIOS: KachalEvent[] = [
  {
    id: 'half_pass',
    passengerType: '🧑‍🎓 কলেজ স্টুডেন্ট',
    complaint: '“মামা আমি স্টুডেন্ট, হাফ ভাড়া লন! আইডি কার্ডটা বাসায় ভুইলা রাইখা আইছি!”',
    optionAText: 'হাফ ভাড়া নিন (+১০৳, দ্রুত যান)',
    optionATaka: 10,
    optionBText: 'তর্ক করুন (+৩০৳, ৫ সে. বাস স্লো)',
    optionBTaka: 30,
    optionBPenaltySec: 5,
    helperReplyA: 'আচ্ছা যান মিয়া, মাফ কইরা দিলাম! সামনে নামার সময় লজেন্স ধরায়া দিমুনে, হান্দান ভিতরে!',
    helperReplyB: 'ওই মিয়া! আইডি কার্ড ছাড়া কিসের স্টুডেন্ট?! তেলের দাম বাড়ছে জানেন না? পুরা ভাড়া দিয়া নামেন!',
  },
  {
    id: 'bhangti_nai',
    passengerType: '🧔 মুরুব্বি যাত্রী',
    complaint: '“ভাতিজা, ২০ টেহার ভাড়ায় ১০০০ টেহার কড়কড়ে নোট দিছি! তাড়াতাড়ি ভাংতি দাও!”',
    optionAText: 'ভাড়া মাফ করুন (০৳, সময় বাঁচান)',
    optionATaka: 0,
    optionBText: 'ভাংতি খুঁজুন (+৪০৳, ৪ সে. বাস স্লো)',
    optionBTaka: 40,
    optionBPenaltySec: 4,
    helperReplyA: 'সাত সকালে হাজার টেহার নোট! আচ্ছা যান চাচা, সামনে নামার সময় লজেন্স ধরায়া দিমুনে!',
    helperReplyB: 'ওস্তাদ আস্তে টানেন! সারা বাসের মানুষের পকেট খুঁইজা চাচার হাজার টেহার ভাংতি মিলাইতাছি!',
  },
  {
    id: 'rumal_seat',
    passengerType: '😠 দুই ক্ষ্যাপা যাত্রী',
    complaint: '“জানালা দিয়া রুমাল ফালায়া সিট ধরছি আমি, আর এই মিয়া উড়াল দিয়া আইসা বইসা পড়ছে!”',
    optionAText: 'ধমক দিয়ে বসান (+১৫৳, দ্রুত যান)',
    optionATaka: 15,
    optionBText: 'দুইজনের ভাড়াই ডাবল (+৫০৳, ৬ সে. স্লো)',
    optionBTaka: 50,
    optionBPenaltySec: 6,
    helperReplyA: 'এই মিয়া চুপচাপ চাইপা বসেন! লোকাল বাসে আবার রুমালের কিসের সিট?! হান্দান ভিতরে!',
    helperReplyB: 'ওস্তাদ ব্রেক ধরেন! দুইজনরে এক সিটে বসায়া ডাবল ভাড়া কাটতাছি, পুরা ভাড়া দিয়া নামবেন!',
  },
];

export type ScreenMode = 'menu' | 'map_select' | 'garage' | 'playing' | 'gameover';

export interface GameState {
  screen: ScreenMode;
  currentRoute: RouteConfig;
  speed: number;
  steering: number; // -1 (Left), 0 (Straight), 1 (Right)
  isBraking: boolean;
  isDoorOpen: boolean;
  taka: number;
  busHealth: number; // ১০০ থেকে কমবে
  isPoliceCheckpoint: boolean;
  passengers: number;
  maxCapacity: number;
  stopIndex: number;
  stopDistance: number;
  waitingPassengers: number;
  isBoarding: boolean;
  activeKachal: KachalEvent | null;
  kachalPenaltyTimer: number;
  busSkin: string; // বাসের পেছনের স্লোগান
  upgradeLevel: {
    engine: number; // স্পিড বাড়াবে
    brakes: number; // ব্রেক শক্তিশালী করবে
    horn: number;   // হর্নের আওয়াজ বা ফান বাড়াবে
  };
  helperDialogue: string;
  helperAlertLevel: 'normal' | 'warning' | 'danger';
  setScreen: (screen: ScreenMode) => void;
  setRoute: (routeId: string) => void;
  setSteering: (dir: number) => void;
  setBraking: (brake: boolean) => void;
  toggleDoor: () => void;
  setHelperMsg: (
    msg: string,
    level?: 'normal' | 'warning' | 'danger',
    audioKey?: VoiceKey
  ) => void;
  triggerHorn: () => void;
  addTaka: (amount: number) => void;
  updateStopInfo: (distance: number, waiting: number, boarding: boolean, currentSpeed?: number) => void;
  boardOnePassenger: () => void;
  advanceToNextStop: () => void;
  resolveKachal: (choice: 'A' | 'B') => void;
  tickKachalPenalty: (delta: number) => void;
  hitObstacle: (penaltyTaka: number, damage: number, msg: string, audioKey: VoiceKey) => void;
  repairBus: () => void;
  setBusSkin: (skin: string) => void;
  upgradeItem: (type: 'engine' | 'brakes' | 'horn', cost: number) => void;
  restartGame: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  screen: 'menu',
  currentRoute: GAME_ROUTES.mirpur_farmgate,
  speed: 12,
  steering: 0,
  isBraking: false,
  isDoorOpen: true,
  taka: 50,
  busHealth: 100,
  isPoliceCheckpoint: false,
  passengers: 8,
  maxCapacity: 25,
  stopIndex: 0,
  stopDistance: 120,
  waitingPassengers: 6,
  isBoarding: false,
  activeKachal: null,
  kachalPenaltyTimer: 0,
  busSkin: 'মায়ের দোয়া পরিবহন',
  upgradeLevel: { engine: 1, brakes: 1, horn: 1 },
  helperDialogue: 'ওস্তাদ, বিসমিল্লাহ কইয়া টান দেন! রাস্তা পুরা পরিষ্কার, আজকে উড়াধুড়া ক্ষ্যাপ মারমু!',
  helperAlertLevel: 'normal',

  setScreen: (screen) => set({ screen }),

  setRoute: (routeId) =>
    set(() => {
      const route = GAME_ROUTES[routeId] || GAME_ROUTES.mirpur_farmgate;
      soundManager.playHelperVoice('start_trip', 'normal', true);
      return {
        currentRoute: route,
        stopIndex: 0,
        helperDialogue: `ওস্তাদ, বিসমিল্লাহ কইয়া টান দেন! সামনে ${route.stops[0]} স্টপেজ, আজকে উড়াধুড়া ক্ষ্যাপ মারমু!`,
        helperAlertLevel: 'normal',
      };
    }),

  setSteering: (dir) => set({ steering: dir }),
  setBraking: (brake) => set({ isBraking: brake }),
  toggleDoor: () =>
    set((state) => {
      const nextOpen = !state.isDoorOpen;
      soundManager.playSfx('gate_slap');
      soundManager.playHelperVoice(nextOpen ? 'door_open' : 'door_close', 'normal', true);
      return {
        isDoorOpen: nextOpen,
        helperDialogue: nextOpen
          ? 'ওস্তাদ গেট খুলছি! এই নামবে নামবে, বাম পা দিয়া তাড়াতাড়ি নামেন মামা!'
          : 'ঠাস! ঠাস! গেট লক ওস্তাদ! লাগে নাই, লাগে নাই, বরাবর কাইট্টা হান্দান!',
        helperAlertLevel: 'normal',
      };
    }),

  setHelperMsg: (msg, level = 'normal', audioKey) =>
    set((state) => {
      if (audioKey) {
        soundManager.playHelperVoice(audioKey, level);
      }
      if (state.helperDialogue === msg && state.helperAlertLevel === level) return state;
      return { helperDialogue: msg, helperAlertLevel: level };
    }),

  triggerHorn: () => {
    soundManager.playSfx('hydraulic_horn');
    soundManager.playHelperVoice('horn_scold', 'warning', true);
    set({
      helperDialogue: 'পো-পো!! ওই মিয়া! চউখ কি পকেটে রাইখা রিকশা চালান নি?! রাস্তার মাঝখানে ঘুরান ক্যান, সাইড লন!',
      helperAlertLevel: 'warning',
    });
  },

  addTaka: (amount) => set((state) => ({ taka: state.taka + amount })),

  updateStopInfo: (distance, waiting, boarding, currentSpeed) =>
    set((state) => ({
      stopDistance: Math.max(0, Math.round(distance)),
      waitingPassengers: waiting,
      isBoarding: boarding,
      speed: currentSpeed !== undefined ? Math.round(currentSpeed * 3.2) : state.speed,
    })),

  boardOnePassenger: () =>
    set((state) => {
      const nextWaiting = Math.max(0, state.waitingPassengers - 1);
      let triggeredKachal = state.activeKachal;

      // শেষ যাত্রী ওঠার সময় বা ২৫% চান্সে হঠাৎ ভাড়া নিয়ে ক্যাচাল পপ-আপ আসবে!
      if (
        !state.activeKachal &&
        state.kachalPenaltyTimer <= 0 &&
        (nextWaiting === 1 || Math.random() < 0.25)
      ) {
        const randomIndex = Math.floor(Math.random() * KACHAL_SCENARIOS.length);
        triggeredKachal = KACHAL_SCENARIOS[randomIndex];
        soundManager.playHelperVoice('kachal_alert', 'warning', true);
      }

      return {
        passengers: state.passengers + 1,
        taka: state.taka + 25, // প্রতি যাত্রী ২৫ টাকা ভাড়া
        waitingPassengers: nextWaiting,
        activeKachal: triggeredKachal,
      };
    }),

  advanceToNextStop: () =>
    set((state) => {
      const stopsList = state.currentRoute.stops.length > 0 ? state.currentRoute.stops : DHAKA_STOPS;
      const nextIdx = (state.stopIndex + 1) % stopsList.length;
      const droppedOff = Math.floor(Math.random() * 4);
      return {
        stopIndex: nextIdx,
        passengers: Math.max(5, state.passengers - droppedOff),
        waitingPassengers: 5 + Math.floor(Math.random() * 5),
        isBoarding: false,
      };
    }),

  resolveKachal: (choice) =>
    set((state) => {
      if (!state.activeKachal) return state;
      const kachal = state.activeKachal;

      if (choice === 'A') {
        // আপস করলে টাকা কম, কিন্তু বাস ফুল স্পিডে চলবে
        soundManager.playHelperVoice('kachal_settle', 'normal', true);
        return {
          taka: state.taka + kachal.optionATaka,
          helperDialogue: kachal.helperReplyA,
          helperAlertLevel: 'normal',
          activeKachal: null,
        };
      } else {
        // তর্ক করলে টাকা বেশি, কিন্তু নির্দিষ্ট সেকেন্ডের জন্য বাস স্লো হয়ে যাবে!
        soundManager.playHelperVoice('kachal_argue', 'danger', true);
        return {
          taka: state.taka + kachal.optionBTaka,
          kachalPenaltyTimer: kachal.optionBPenaltySec,
          helperDialogue: kachal.helperReplyB,
          helperAlertLevel: 'danger',
          activeKachal: null,
        };
      }
    }),

  tickKachalPenalty: (delta) =>
    set((state) => {
      if (state.kachalPenaltyTimer <= 0) return state;
      return {
        kachalPenaltyTimer: Math.max(0, state.kachalPenaltyTimer - delta),
      };
    }),

  hitObstacle: (penaltyTaka, damage, msg, audioKey) =>
    set((state) => {
      soundManager.playHelperVoice(audioKey, 'danger', true);
      const nextHealth = Math.max(0, state.busHealth - damage);
      return {
        taka: Math.max(0, state.taka - penaltyTaka),
        busHealth: nextHealth,
        helperDialogue: msg,
        helperAlertLevel: 'danger',
      };
    }),

  repairBus: () =>
    set((state) => {
      const repairCost = 100;
      if (state.busHealth >= 100 || state.taka < repairCost) return state;
      return {
        taka: state.taka - repairCost,
        busHealth: 100,
      };
    }),

  setBusSkin: (busSkin) => set({ busSkin }),

  upgradeItem: (type, cost) =>
    set((state) => {
      if (state.taka < cost) return state;
      return {
        taka: state.taka - cost,
        upgradeLevel: {
          ...state.upgradeLevel,
          [type]: state.upgradeLevel[type] + 1,
        },
      };
    }),

  restartGame: () =>
    set((state) => {
      soundManager.playHelperVoice('start_trip', 'normal', true);
      return {
        screen: 'playing',
        steering: 0,
        isBraking: false,
        taka: Math.max(50, state.taka),
        busHealth: 100,
        passengers: 8,
        stopIndex: 0,
        stopDistance: 130,
        waitingPassengers: 6,
        isBoarding: false,
        activeKachal: null,
        kachalPenaltyTimer: 0,
        helperDialogue: `ওস্তাদ, বিসমিল্লাহ কইয়া টান দেন! সামনে ${state.currentRoute.stops[0]} স্টপেজ, আজকে উড়াধুড়া ক্ষ্যাপ মারমু!`,
        helperAlertLevel: 'normal',
      };
    }),

  resetGame: () =>
    set(() => ({
      speed: 12,
      steering: 0,
      isBraking: false,
      taka: 0,
      busHealth: 100,
      passengers: 8,
      stopIndex: 0,
      activeKachal: null,
      kachalPenaltyTimer: 0,
      helperDialogue: 'ওস্তাদ আবার টান দেন! এইবার তেলাপোকা আর রিকশা দেখলে হর্ন মারবেন!',
      helperAlertLevel: 'normal',
    })),
}));
