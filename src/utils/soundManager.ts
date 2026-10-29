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
  | 'stoppage_ahead'   // "ওস্তাদ সামনে স্টপেজ! বামে চাপায়া ব্রেক রেডি রাখেন!"
  | 'boarding_now'     // "এই ফার্মগেট! ফার্মগেট! জলদি ওঠেন মামা, সিট খালি!"
  | 'rival_stole'      // "ধুরু ওস্তাদ! লাল বাসটা আগে গিয়া সব ক্ষ্যাপ মাইরা দিলো!"
  | 'missed_stoppage' // "ওস্তাদ স্টপেজ ফালায়া কই যান?! ব্রেক ফেল করছেন নাকি?!"
  | 'kachal_alert'     // "ওস্তাদ! পেছনে ভাড়া নিয়া যাত্রীগো লগে গ্যাঞ্জাম লাগছে!"
  | 'kachal_argue'     // "ওই মিয়া! আইডি কার্ড ছাড়া কিসের স্টুডেন্ট?! পুরা ভাড়া দেন!"
  | 'police_fine'      // "ওস্তাদ সামনে সার্জেন্ট! কেস দিয়া দিছে, ৫০০ টাকা জরিমানা!"
  | 'rickshaw_hit';    // "ওই মিয়া! রিকশায় গুঁতা মারলেন কেন?! লুঙ্গি খুইলা ফেলব!"

export type SfxKey = 'hydraulic_horn' | 'gate_slap';

export type BgmKey = 'traffic_ambient' | 'folk_bgm';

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
  police_fine: require('../../assets/audio/police_fine.mp3'),
  rickshaw_hit: require('../../assets/audio/rickshaw_hit.mp3'),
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
  private isInitializing: boolean = false;

  // ১. গেম ওপেন হওয়ার সময় সব সাউন্ড মেমোরিতে লোড করা
  async init() {
    if (this.isInitialized || this.isInitializing) return;
    this.isInitializing = true;

    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        staysActiveInBackground: false,
      });

      // সব Voice Clip লোড করা
      for (const key of Object.keys(VOICE_FILES) as VoiceKey[]) {
        try {
          const { sound } = await Audio.Sound.createAsync(VOICE_FILES[key]);
          sound.setOnPlaybackStatusUpdate((status) => {
            if (status.isLoaded && status.didJustFinish) {
              this.isVoicePlaying = false;
              this.currentVoice = null;
            }
          });
          this.voiceSounds[key] = sound;
        } catch (err) {
          console.warn(`Voice load skipped for ${key}:`, err);
        }
      }

      // সব SFX (হর্ন ও থাপড়ানোর শব্দ) লোড করা
      for (const key of Object.keys(SFX_FILES) as SfxKey[]) {
        try {
          const { sound } = await Audio.Sound.createAsync(SFX_FILES[key]);
          this.sfxSounds[key] = sound;
        } catch (err) {
          console.warn(`SFX load skipped for ${key}:`, err);
        }
      }

      // ব্যাকগ্রাউন্ড মিউজিক ও অ্যাম্বিয়েন্ট সাউন্ড লোড ও লুপ করা
      for (const key of Object.keys(BGM_FILES) as BgmKey[]) {
        try {
          const { sound } = await Audio.Sound.createAsync(BGM_FILES[key], {
            isLooping: true, // অডিও শেষ হওয়ার সাথে সাথে আবার রিপিট হবে
            volume: 0.35,    // ব্যাকগ্রাউন্ড সাউন্ড যাতে হেল্পারের কণ্ঠের চেয়ে কম থাকে
          });
          this.bgmSounds[key] = sound;
        } catch (err) {
          console.warn(`BGM load skipped for ${key}:`, err);
        }
      }

      this.isInitialized = true;
    } catch (error) {
      console.warn('Audio initialization failed:', error);
    } finally {
      this.isInitializing = false;
    }
  }

  // ২. হেল্পারের ভয়েস বাজানো (ওভারল্যাপ ছাড়া)
  async playHelperVoice(
    key: VoiceKey,
    priority: 'normal' | 'warning' | 'danger' = 'normal'
  ) {
    if (!this.isInitialized) {
      await this.init();
    }

    const now = Date.now();
    const targetSound = this.voiceSounds[key];
    if (!targetSound) return;

    // একই ডায়লগ বারবার যাতে না বাজে (৩.৫ সেকেন্ডের কুলডাউন)
    if (this.lastPlayedKey === key && now - this.lastPlayedTime < 3500) {
      return;
    }

    // যদি আগে থেকেই কোনো ভয়েস বাজে:
    if (this.isVoicePlaying && this.currentVoice) {
      // শুধুমাত্র 'danger' (ব্রেক ধরেন!) হলে আগের ভয়েস থামিয়ে নতুনটা বাজবে
      if (priority === 'danger' && this.lastPlayedKey !== 'brake_danger') {
        try {
          await this.currentVoice.stopAsync();
        } catch (e) {}
      } else {
        // নরমাল বা ওয়ার্নিং ডায়লগ হলে ওভারল্যাপ না করে স্কিপ করবে
        return;
      }
    }

    try {
      // Danger হলে আগে দরজায় দুইবার থাপড়ানোর শব্দ ("ঠাস! ঠাস!") বাজবে
      if (priority === 'danger') {
        this.playSfx('gate_slap');
      }

      this.isVoicePlaying = true;
      this.currentVoice = targetSound;
      this.lastPlayedKey = key;
      this.lastPlayedTime = now;

      await targetSound.replayAsync();
    } catch (error) {
      this.isVoicePlaying = false;
    }
  }

  // ৩. বাসের হর্ন বা সাউন্ড ইফেক্ট বাজানো (ভয়েসের সাথে একসাথে বাজতে পারবে, কিন্তু নিজের সাথে ওভারল্যাপ করবে না)
  async playSfx(key: SfxKey) {
    if (!this.isInitialized) {
      await this.init();
    }
    const sfx = this.sfxSounds[key];
    if (sfx) {
      try {
        // replayAsync() দিলে আগের হর্ন থামিয়ে নতুন হর্ন শুরু করবে, তাই মেমোরি লিক বা ডাবল সাউন্ড হবে না
        await sfx.replayAsync();
        return;
      } catch (error) {
        // Web fallback if needed
      }
    }

    // Web Audio API fallback for instant horn/slap feedback
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      try {
        const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = key === 'hydraulic_horn' ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(key === 'hydraulic_horn' ? 320 : 180, ctx.currentTime);
          gain.gain.setValueAtTime(0.25, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.35);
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
  }
}

export const soundManager = new SoundManager();
