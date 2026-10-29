import { Audio } from 'expo-av';
import { Platform } from 'react-native';

export type VoiceKey =
  | 'khali_gari'
  | 'bame_rickshaw'
  | 'bame_lal_bus'
  | 'daine_gari'
  | 'samne_jam'
  | 'brake_danger'
  | 'horn_scold'
  | 'stoppage_ahead'
  | 'boarding_now'
  | 'rival_stole'
  | 'missed_stoppage'
  | 'kachal_alert'
  | 'kachal_argue'
  | 'kachal_settle'
  | 'police_fine'
  | 'rickshaw_hit'
  | 'ostad_bame'
  | 'door_open'
  | 'door_close'
  | 'start_trip'
  | 'game_over';

export type SfxKey = 'hydraulic_horn' | 'gate_slap';

export type BgmKey = 'traffic_ambient' | 'folk_bgm';

// বাংলাদেশের লোকাল বাসের হেল্পারদের খাঁটি আঞ্চলিক/ঢাকাইয়া সংলাপ (Web Speech fallback ও রেফারেন্সের জন্য)
export const VOICE_DIALOGUES: Record<VoiceKey, string> = {
  khali_gari: 'ওস্তাদ বরাবর টান দেন! রাস্তা পুরা ফাঁকা! মামা হান্দাইয়া যান, পিছে গদির সিট খালি!',
  bame_rickshaw: 'ওস্তাদ বামে তেলাপোকা! রিকশাডারে চাপা দিয়েন না, ডাইনে চাইপা কাইট্টা টান দেন!',
  bame_lal_bus: 'ওস্তাদ বামে লাল বাস! ওই রংবাজটারে এক ইঞ্চিও সাইড দিয়েন না, বামে চাইপা রাখেন!',
  daine_gari: 'ওস্তাদ ডাইনে প্লাস্টিক! বামে জায়গা আছে, চাকা যায়! বরাবর টানেন ওস্তাদ!',
  samne_jam: 'ওস্তাদ সামনে মহা জ্যাম! ডাইনে বামে চিপায় দিয়া কাইট্টা হান্দায়া যান!',
  brake_danger: 'ওস্তাদ ব্রেক ধরেন, ব্রেক ধরেন! আরে রিকশাডারে মাইরা দিলেন তো, চ্যাপ্টা হইয়া যাইবো!',
  horn_scold: 'ওই মিয়া! চউখ কি পকেটে রাইখা রিকশা চালান নি?! রাস্তার মাঝখানে ঘুরান ক্যান, সাইড লন!',
  stoppage_ahead: 'ওস্তাদ সামনে স্টপেজ! ক্ষ্যাপ দাঁড়ায়া আছে, বামে চাইপা আস্তে ব্রেক ধরেন!',
  boarding_now: 'এই ফার্মগেট, কারওয়ান বাজার, শাহবাগ! যাইবেন কেডা উড়াল দিয়া ওঠেন মামা! পিছে গদির সিট খালি!',
  rival_stole: 'ধুরু ওস্তাদ! লাল বাসটা আগে গিয়া আমাগো সবগুলা ক্ষ্যাপ মাইরা নিয়া গেলো গা!',
  missed_stoppage: 'আরে ওস্তাদ! স্টপেজ ফালায়া কই উড়াল দিলেন?! ব্রেক ফেল করছেন নাকি মিয়া?!',
  kachal_alert: 'ওস্তাদ! পিছে ভাড়া লইয়া প্যাসেঞ্জারের লগে চরম ক্যাচাল লাগছে! এই মিয়া, ভাড়াটা হাতে হাতে পাস কইরা দেন!',
  kachal_argue: 'ওই মিয়া! আইডি কার্ড ছাড়া কিসের স্টুডেন্ট?! তেলের দাম বাড়ছে জানেন না? পুরা ভাড়া দিয়া নামেন!',
  kachal_settle: 'আচ্ছা যান মিয়া, মাফ কইরা দিলাম! সামনে নামার সময় লজেন্স ধরায়া দিমুনে, হান্দান ভিতরে!',
  police_fine: 'হায় হায় ওস্তাদ! লাল বাসেরে ডলা দিছেন, সামনে সার্জেন্ট কাগজ আটকাইয়া পাঁচশো টেহার কেস মাইরা দিছে!',
  rickshaw_hit: 'ওই মিয়া! রিকশায় গুঁতা মারলেন ক্যান?! রিকশাওয়ালা তো লুঙ্গি কাছা মাইরা চড়াও হইছে!',
  ostad_bame: 'ওস্তাদ বামে চাপান! বামে জায়গা আছে, বরাবর টান দেন!',
  door_open: 'ওস্তাদ গেট খুলছি! এই নামবে নামবে, বাম পা দিয়া তাড়াতাড়ি নামেন মামা!',
  door_close: 'গেট লক ওস্তাদ! লাগে নাই, লাগে নাই, বরাবর কাইট্টা হান্দান!',
  start_trip: 'ওস্তাদ, বিসমিল্লাহ কইয়া টান দেন! রাস্তা পুরা পরিষ্কার, আজকে উড়াধুড়া ক্ষ্যাপ মারমু!',
  game_over: 'ইন্নালিল্লাহ! গাড়ি পুরা ভাঙচুর হইয়া গেছে, ওস্তাদ কাইন্দা দিছে! আজকের মতো গ্যারেজে লন!',
};

// অডিও ফাইলগুলোর ম্যাপ
const VOICE_FILES: Record<VoiceKey, any> = {
  khali_gari: require('../../assets/audio/khali_gari.mp3'),
  bame_rickshaw: require('../../assets/audio/bame_rickshaw.mp3'),
  bame_lal_bus: require('../../assets/audio/bame_lal_bus.mp3'),
  daine_gari: require('../../assets/audio/daine_gari.mp3'),
  samne_jam: require('../../assets/audio/samne_jam.mp3'),
  brake_danger: require('../../assets/audio/brake_danger.mp3'),
  horn_scold: require('../../assets/audio/horn_scold.mp3'),
  stoppage_ahead: require('../../assets/audio/stoppage_ahead.mp3'),
  boarding_now: require('../../assets/audio/boarding_now.mp3'),
  rival_stole: require('../../assets/audio/rival_stole.mp3'),
  missed_stoppage: require('../../assets/audio/missed_stoppage.mp3'),
  kachal_alert: require('../../assets/audio/kachal_alert.mp3'),
  kachal_argue: require('../../assets/audio/kachal_argue.mp3'),
  kachal_settle: require('../../assets/audio/kachal_settle.mp3'),
  police_fine: require('../../assets/audio/police_fine.mp3'),
  rickshaw_hit: require('../../assets/audio/rickshaw_hit.mp3'),
  ostad_bame: require('../../assets/audio/ostad_bame.mp3'),
  door_open: require('../../assets/audio/door_open.mp3'),
  door_close: require('../../assets/audio/door_close.mp3'),
  start_trip: require('../../assets/audio/start_trip.mp3'),
  game_over: require('../../assets/audio/game_over.mp3'),
};

const SFX_FILES: Record<SfxKey, any> = {
  hydraulic_horn: require('../../assets/audio/hydraulic_horn.mp3'),
  gate_slap: require('../../assets/audio/gate_slap.mp3'),
};

const BGM_FILES: Record<BgmKey, any> = {
  traffic_ambient: require('../../assets/audio/traffic_ambient.mp3'),
  folk_bgm: require('../../assets/audio/folk_bgm.mp3'),
};

class SoundManager {
  private voiceSounds: Partial<Record<VoiceKey, Audio.Sound>> = {};
  private sfxSounds: Partial<Record<SfxKey, Audio.Sound>> = {};
  private bgmSounds: Partial<Record<BgmKey, Audio.Sound>> = {};

  private currentVoice: Audio.Sound | null = null;
  private isVoicePlaying: boolean = false;
  private lastPlayedKey: VoiceKey | null = null;
  private lastPlayedTime: number = 0;
  private isInitialized: boolean = false;
  private initPromise: Promise<void> | null = null;

  // ১. গেম ওপেন হওয়ার সময় সব সাউন্ড মেমোরিতে প্যারালালি লোড করা
  async init(): Promise<void> {
    if (this.isInitialized) return;
    if (this.initPromise) return this.initPromise;

    this.initPromise = (async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          shouldDuckAndroid: true,
          staysActiveInBackground: false,
        });

        // সব Voice Clip প্যারালালি লোড করা (ঢাকার হেল্পারদের দ্রুত কথা বলার ভঙ্গির জন্য rate: 1.24)
        const voicePromises = (Object.keys(VOICE_FILES) as VoiceKey[]).map(async (key) => {
          try {
            const { sound } = await Audio.Sound.createAsync(VOICE_FILES[key], {
              rate: 1.24,
              shouldCorrectPitch: true,
              volume: 1.0,
            });
            sound.setOnPlaybackStatusUpdate((status) => {
              if (status.isLoaded && status.didJustFinish) {
                if (this.currentVoice === sound) {
                  this.isVoicePlaying = false;
                  this.currentVoice = null;
                }
              }
            });
            this.voiceSounds[key] = sound;
          } catch (err) {
            console.warn(`Voice load skipped for ${key}:`, err);
          }
        });

        // সব SFX (হাইড্রোলিক হর্ন ও দরজা থাপড়ানোর শব্দ) লোড করা
        const sfxPromises = (Object.keys(SFX_FILES) as SfxKey[]).map(async (key) => {
          try {
            const { sound } = await Audio.Sound.createAsync(SFX_FILES[key], {
              volume: 0.95,
            });
            this.sfxSounds[key] = sound;
          } catch (err) {
            console.warn(`SFX load skipped for ${key}:`, err);
          }
        });

        // ব্যাকগ্রাউন্ড মিউজিক ও ঢাকার রাস্তার অ্যাম্বিয়েন্ট সাউন্ড লোড ও লুপ করা
        const bgmPromises = (Object.keys(BGM_FILES) as BgmKey[]).map(async (key) => {
          try {
            const { sound } = await Audio.Sound.createAsync(BGM_FILES[key], {
              isLooping: true,
              volume: key === 'traffic_ambient' ? 0.32 : 0.25,
            });
            this.bgmSounds[key] = sound;
          } catch (err) {
            console.warn(`BGM load skipped for ${key}:`, err);
          }
        });

        await Promise.all([...voicePromises, ...sfxPromises, ...bgmPromises]);
        this.isInitialized = true;
      } catch (error) {
        console.warn('Audio initialization failed:', error);
      } finally {
        this.initPromise = null;
      }
    })();

    return this.initPromise;
  }

  // ২. হেল্পারের ভয়েস বাজানো (বাংলাদেশের লোকাল বাস হেল্পার স্টাইলে)
  async playHelperVoice(
    key: VoiceKey,
    priority: 'normal' | 'warning' | 'danger' = 'normal',
    forceInterrupt: boolean = false
  ) {
    if (!this.isInitialized) {
      await this.init();
    }

    const now = Date.now();
    const targetSound = this.voiceSounds[key];

    // একই ডায়লগ বারবার যাতে না বাজে (ফোর্সড অ্যাকশন ছাড়া ৩.২ সেকেন্ডের কুলডাউন)
    if (!forceInterrupt && this.lastPlayedKey === key && now - this.lastPlayedTime < 3200) {
      return;
    }

    // যদি আগে থেকেই কোনো ভয়েস বাজে:
    if (this.isVoicePlaying && this.currentVoice) {
      const canInterrupt =
        forceInterrupt ||
        (priority === 'danger' && this.lastPlayedKey !== key);

      if (canInterrupt) {
        try {
          await this.currentVoice.stopAsync();
        } catch (e) {}
        this.isVoicePlaying = false;
        this.currentVoice = null;
      } else {
        // নরমাল বা ওয়ার্নিং সেন্সর ডায়লগ হলে ওভারল্যাপ না করে স্কিপ করবে
        return;
      }
    }

    // Danger বা জরুরি ব্রেকের সময় দরজায় দুইবার থাপড়ানোর শব্দ ("ঠাস! ঠাস!") বাজবে
    if (priority === 'danger' && (key === 'brake_danger' || key === 'missed_stoppage')) {
      this.playSfx('gate_slap');
    }

    if (targetSound) {
      try {
        this.isVoicePlaying = true;
        this.currentVoice = targetSound;
        this.lastPlayedKey = key;
        this.lastPlayedTime = now;

        const targetRate = priority === 'danger' ? 1.30 : 1.24;
        await targetSound.setStatusAsync({
          positionMillis: 0,
          shouldPlay: true,
          rate: targetRate,
          shouldCorrectPitch: true,
          volume: 1.0,
        });
        return;
      } catch (error) {
        this.isVoicePlaying = false;
        this.currentVoice = null;
      }
    }

    // Web Speech API Fallback (বাংলাদেশি বাংলা bn-BD ভয়েস) যদি ব্রাউজারে অডিও ফাইল ব্লক হয়
    if (Platform.OS === 'web' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(VOICE_DIALOGUES[key]);
        utter.lang = 'bn-BD';
        utter.rate = priority === 'danger' ? 1.28 : 1.18;
        utter.pitch = 1.05;
        this.lastPlayedKey = key;
        this.lastPlayedTime = now;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    }
  }

  // ৩. বাসের হর্ন বা দরজা থাপড়ানোর সাউন্ড ইফেক্ট বাজানো
  async playSfx(key: SfxKey) {
    if (!this.isInitialized) {
      await this.init();
    }
    const sfx = this.sfxSounds[key];
    if (sfx) {
      try {
        await sfx.replayAsync();
        return;
      } catch (error) {
        // Web Audio fallback below
      }
    }

    // Web Audio API fallback (ঢাকার বাসের হাইড্রোলিক হর্ন ও দরজায় ঠাস-ঠাস থাপ্পড়)
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      try {
        const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();

        if (key === 'hydraulic_horn') {
          // দুইবার পো-পো! তারপর লম্বা হাইড্রোলিক হর্ন
          const chord = [311.13, 392.0, 523.25];
          const blasts = [
            [0.0, 0.16],
            [0.2, 0.42],
          ];
          blasts.forEach(([start, end]) => {
            chord.forEach((freq) => {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'sawtooth';
              osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
              gain.gain.setValueAtTime(0.12, ctx.currentTime + start);
              gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + end);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(ctx.currentTime + start);
              osc.stop(ctx.currentTime + end);
            });
          });
        } else {
          // দরজায় দুইবার থাপড়ানোর শব্দ (ঠাস! ঠাস!)
          [0.0, 0.22].forEach((offset) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(140, ctx.currentTime + offset);
            osc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + offset + 0.12);
            gain.gain.setValueAtTime(0.35, ctx.currentTime + offset);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + offset + 0.12);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + offset);
            osc.stop(ctx.currentTime + offset + 0.12);
          });
        }
      } catch (e) {}
    }
  }

  // ৪. ব্যাকগ্রাউন্ড সাউন্ড প্লে ও স্টপ করার ফাংশন
  async playBgm(key: BgmKey) {
    if (!this.isInitialized) {
      await this.init();
    }
    try {
      const sound = this.bgmSounds[key];
      if (sound) {
        await sound.playAsync();
      }
    } catch (e) {
      console.warn('BGM play error:', e);
    }
  }

  async stopBgm(key: BgmKey) {
    try {
      const sound = this.bgmSounds[key];
      if (sound) {
        await sound.stopAsync();
      }
    } catch (e) {}
  }

  // ৫. অ্যাপ বন্ধ হলে মেমোরি ক্লিয়ার করা
  async unloadAll() {
    for (const sound of Object.values(this.voiceSounds)) {
      try {
        await sound?.unloadAsync();
      } catch (e) {}
    }
    for (const sound of Object.values(this.sfxSounds)) {
      try {
        await sound?.unloadAsync();
      } catch (e) {}
    }
    for (const sound of Object.values(this.bgmSounds)) {
      try {
        await sound?.unloadAsync();
      } catch (e) {}
    }
    this.isInitialized = false;
    this.initPromise = null;
  }
}

export const soundManager = new SoundManager();
