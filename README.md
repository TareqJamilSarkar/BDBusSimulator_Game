# Project Documentation (GDD & Technical Spec): "Ostad Daine Bame!" (ওস্তাদ ডাইনে বামে!)

**React Native** দিয়ে একই কোডবেস থেকে **Mobile App (Android/iOS)** এবং **Website (Web Browser)**-এ এই 3D গেমটি চালানোর জন্য প্রথাগত ইঞ্জিনের (Unity/Unreal) বদলে **Expo + Three.js (React Three Fiber)** আর্কিটেকচার ব্যবহার করতে হবে। নিচে প্রজেক্টটির A to Z ডকুমেন্টেশন দেওয়া হলো।

---

## ১. প্রজেক্ট ওভারভিউ (Project Overview)

* **Game Title:** Ostad Daine Bame! (ওস্তাদ ডাইনে বামে!)
* **Genre:** 3D Arcade Driving / Chaotic Comedy Simulator
* **Platforms:** Android, iOS, এবং Web Browser (Cross-platform via React Native & Expo)
* **Core Concept:** প্লেয়ার ঢাকার লোকাল বাসের (যেমন: রাইদা, ভিক্টর ক্লাসিক, বা অনাবিল স্টাইলের বাস) ড্রাইভার ("ওস্তাদ")। তার মূল কাজ হলো হেল্পারের সিগন্যাল শুনে রিকশা-সিএনজি বাঁচিয়ে, অন্য বাসের সাথে পাল্লা দিয়ে স্টপেজ থেকে আগে যাত্রী তোলা এবং ট্রাফিক পুলিশের মামলা থেকে বাঁচা।

---

## ২. টেকনিক্যাল স্ট্যাক ও আর্কিটেকচার (React Native + Web Tech Stack)

React Native সাধারণত 2D UI অ্যাপের জন্য তৈরি, তবে **WebGL** এবং **Three.js** ব্যবহার করে এতে চমৎকার 3D গেম বানানো যায় যা মোবাইল এবং ওয়েবে সমানভাবে চলবে।

| লেয়ার (Layer) | টেকনোলজি / লাইব্রেরি | কেন ব্যবহার করবো? |
| --- | --- | --- |
| **Core Framework** | **Expo (React Native + React Native Web)** | এক কোড লিখলে Android, iOS এবং Website—তিন জায়গাতেই চলবে। |
| **3D Rendering Engine** | **Three.js + `@react-three/fiber` (R3F)** | React-এর কম্পোনেন্ট স্টাইলে (`<mesh>`, `<ambientLight>`) 3D দুনিয়া ও বাস রেন্ডার করার জন্য। |
| **Mobile GL Bridge** | **`expo-gl` & `expo-three**` | মোবাইলের GPU ব্যবহার করে ল্যাগ ছাড়া 3D গ্রাফিক্স চালানোর জন্য। |
| **Physics Engine** | **`@react-three/rapier` বা `cannon-es**` | বাসের চাকা, সাসপেনশন, ব্রেক, এবং রিকশা/গাড়ির সাথে ধাক্কা লাগার (Collision) ফিজিক্স হিসাব করার জন্য। |
| **State Management** | **Zustand** | বাসের স্পিড, আয়ের টাকা, যাত্রীর সংখ্যা, এবং হেল্পারের ডায়লগ দ্রুত আপডেট করার জন্য (Redux-এর চেয়ে ফাস্ট)। |
| **3D Asset Tool** | **Blender (Exports as `.glb` / `.gltf`)** | বাস, রাস্তা, এবং ক্যারেক্টার মডেলিং করে হালকা সাইজে এক্সপোর্ট করার জন্য। |
| **Audio Engine** | **`expo-av` / `Howler.js**` | হেল্পারের ভয়েস, বাসের হর্ন, এবং রাস্তার কোলাহল একসাথে বাজানোর জন্য। |

---

## ৩. কোর গেমপ্লে এবং মেকানিক্স (Core Gameplay & Mechanics)

### ক. ড্রাইভিং কন্ট্রোল (User Interface)

* **Mobile Screen:** বাম পাশে Steering Wheel (বা Left/Right বাটন), ডান পাশে Accelerator, Brake, একটি বড় **"Hydraulic Horn"** বাটন, এবং দরজা খোলা/বন্ধ করার বাটন।
* **Website (PC):** `W, A, S, D` বা `Arrow Keys` দিয়ে ড্রাইভিং, `Spacebar` দিয়ে ব্রেক, এবং `H` চাপলে হর্ন।

### খ. দ্য হেল্পার সিস্টেম (The Helper AI - গেমের মূল আকর্ষণ)

বাসের বাম পাশের দরজায় হেল্পার ঝুলে থাকবে। কোডে বাসের চারপাশে **Raycasting / Proximity Sensor (অদৃশ্য সেন্সর)** বসানো থাকবে:

1. **Left/Right Clearance:** বাসের বাম দিকে ১ মিটারের মধ্যে রিকশা বা গাড়ি চলে আসলেই সেন্সর ট্রিগার করবে। হেল্পার দরজায় থাপড়ানোর অ্যানিমেশন দেবে আর অডিও বাজবে: *"ওস্তাদ বামে রিকশা, চাপায়ে দিয়েন না!"*
2. **Overtaking Trigger:** সামনে অন্য কোম্পানির বাস থাকলে হেল্পার চিৎকার করবে: *"ওস্তাদ সামনে লাল বাস! ডাইনে জায়গা আছে, টান দেন, যাত্রী সব ওরা নিয়া গেল!"*
3. **Braking Signal:** স্টপেজের কাছাকাছি গেলে হেল্পার দরজায় জোরে দুইবার থাপড়াবে (*"ঠাস! ঠাস!"*)—যার মানে ওস্তাদকে এখন ব্রেক করতে হবে।

### গ. প্যাসেঞ্জার ও "চাপাবাজি" মেকানিক্স

* **Bus Capacity Bar:** বাসের ভেতর সিট খালি নাকি মানুষ বাদুড়ঝোলা হয়ে আছে, তা স্ক্রিনের উপরে দেখাবে।বাস ১০০% ফুল হওয়ার পরেও হেল্পার বলবে: *"ভেতরে পুরা ফাঁকা, পেছনে চার সিট খালি, ওঠেন মামা!"*
* **Overload Penalty:** অতিরিক্ত যাত্রী তুললে বাসের ওজন বেড়ে যাবে (Physics mass বৃদ্ধি পাবে), ব্রেক কম কাজ করবে এবং বাস একদিকে কাত হয়ে চলবে!

### ঘ. প্রতিদ্বন্দ্বী বাস ও ট্রাফিক পুলিশ (Rival Bus & Police)

* **Rival Bus AI:** পেছনের বাস সবসময় আপনাকে ওভারটেক করে সামনের স্টপেজে গিয়ে রাস্তা ব্লক করে দাঁড়াতে চাইবে। আপনাকে তার আগেই স্টপেজে পৌঁছাতে হবে।
* **Traffic Sergeant:** নির্দিষ্ট কিছু মোড়ে ট্রাফিক সার্জেন্ট দাঁড়িয়ে থাকবে। সিগন্যাল অমান্য করলে বা পুলিশের সামনে অন্য বাসকে ধাক্কা দিলে **"মামলা" (Fine)** হয়ে যাবে এবং আয়ের টাকা কেটে নেওয়া হবে।

---

## ৪. কীভাবে গেমটাকে রিয়েলিস্টিক (Realistic) বানাবেন?

React Native ও Web-এ গেমটি যাতে ভারী না হয়ে যায় (ল্যাগ না করে), আবার দেখতেও একদম ঢাকার আসল রাস্তার মতো লাগে, তার জন্য **"Photo-Texture Baking"** টেকনিক ব্যবহার করতে হবে:

1. **আসল ছবি দিয়ে 3D মডেল (Photorealistic Texturing):**
* কার্টুনিশ রঙ ব্যবহার না করে মোবাইল দিয়ে ঢাকার আসল লোকাল বাসের (রঙ চটা বডি, জানালার স্টিকার), চায়ের টং, এবং রাস্তার দেয়ালের ছবি তুলুন।
* **Blender**-এ সাধারণ কম পলিগনের (Low-Poly) বাস ও বিল্ডিং বানিয়ে তার ওপর এই আসল ছবিগুলো টেক্সচার (UV Mapping) হিসেবে বসিয়ে দিন। এতে গেম ফাইল হবে মাত্র ২০-৩০ মেগাবাইট, কিন্তু দেখতে লাগবে একদম বাস্তব ঢাকার রাস্তা!


2. **বাসের রিয়েলিস্টিক সাসপেনশন (Suspension Physics):**
* ঢাকার বাস ব্রেক করলে সামনের দিকে ঝুঁকে পড়ে এবং ভাঙা রাস্তায় দুলতে থাকে। ফিজিক্স ইঞ্জিনে বাসের বডি এবং চাকার মাঝে **Spring/Damper joint** দিলে বাস চালানোর সময় আসল বাসের মতো ঝাঁকুনি পাওয়া যাবে।


3. **আসল রুটের ল্যান্ডমার্ক (Phase 1 Map - মিরপুর ১০ থেকে ফার্মগেট):**
* পুরো শহর না বানিয়ে শুরুতে ২ কিলোমিটারের একটি রুট বানান। রাস্তার উপরে মেট্রোরেলের পিলার, ফুটওভার ব্রিজ, রাস্তার পাশে ফলের ভ্যান আর কালো ধোঁয়া—এই কয়েকটি জিনিস রাখলেই যে কেউ দেখেই বুঝবে এটা ঢাকা।


4. **Baked Lighting ও ধুলোবালি:**
* রিয়েল-টাইম শ্যাডো মোবাইলে স্লো হতে পারে। তাই Blender থেকেই রোদ এবং মেট্রোরেলের পিলারের ছায়া রাস্তার টেক্সচারে **Bake** করে নিন। সাথে বাসের পেছনে হালকা ধুলো ও কালো ধোঁয়ার **Particle Effect** দিন।



---

## ৫. কীভাবে গেমটাকে চরম ফানি (Funny & Viral) করবেন?

এই গেম মানুষ খেলবে বিনোদনের জন্য। নিচের ফিচারগুলো রাখলে ইউটিউবার ও ফেসবুক স্ট্রিমাররা নিজে থেকেই গেমটির ভিডিও বানাবে:

### ১. বাসের পেছনের বিখ্যাত উক্তি (Custom Bus Quotes)

গেমের গ্যারেজে বাস আপগ্রেড করার সময় বাসের পেছনে মজার লেখা লাগানোর অপশন থাকবে:

* *"হর্ন দিন, সাইড নিন"*
* *"মায়ের দোয়া পরিবহন"*
* *"দেখিস না কেন, কানা নাকি?"*
* *"জীবন একটা ডাবল ডেকার, উপরে উঠলে নিচে তাকায় না"*

### ২. ভাড়া নিয়ে ক্যাচাল (Mini-Event)

মাঝেমধ্যে বাসে যাত্রী ওঠার পর স্ক্রিনে ছোট একটি পপ-আপ আসবে (২ সেকেন্ডের সিদ্ধান্ত):

* **ঘটনা:** *"ছাত্র হাফ ভাড়া দিতে চায়, কিন্তু আইডি কার্ড আনে নাই!"*
* **Option A:** *হাফ ভাড়া নিন* (টাকা কম পাবেন, কিন্তু বাস দ্রুত চলবে)।
* **Option B:** *তর্ক করুন* (পূর্ণ ভাড়া পাবেন, কিন্তু তর্কের কারণে বাস ৫ সেকেন্ড স্লো হয়ে যাবে, পেছনের বাস আগে চলে যাবে!)।



### ৩. মজার দেয়াল পোস্টার (Deshi Easter Eggs)

রাস্তার পাশের দেয়ালে ও মেট্রোর পিলারে ফানি পোস্টার লাগিয়ে দিন:

* *"হারানো বিজ্ঞপ্তি: আমার গার্লফ্রেন্ডের মন হারিয়ে গেছে"*
* *"অমুক ভাইয়ের চরিত্র, ফুলের মতো পবিত্র"*
* *"মাত্র ৭ দিনে কোডিং শিখুন, নাহলে টাকা ফেরত"*

### ৪. র‍্যাগডল ও ফানি রিঅ্যাকশন (Non-violent Chaos)

রিকশা বা ভ্যানে হালকা ঘষা লাগলে রিকশাওয়ালা লুঙ্গি উঁচু করে কোমরে হাত দিয়ে দাঁড়িয়ে গালি দেওয়ার অ্যানিমেশন দেখাবে (*"ওই মিয়া, চোখ কি পকেটে রাইখা গাড়ি চালান?!"*)।

---

## ৬. প্রজেক্টের ফোল্ডার স্ট্রাকচার (Codebase Architecture)

VS Code-এ প্রজেক্টটি শুরু করার জন্য নিচের মতো ক্লিন আর্কিটেকচার ফলো করতে পারেন:

```text
ostad-daine-bame/
├── assets/
│   ├── models/          # bus.glb, rickshaw.glb, helper.glb, road_chunk.glb
│   ├── textures/        # poster_memes.jpg, dhaka_bus_skin.png
│   └── audio/           # ostad_bame.mp3, gate_slap.mp3, hydraulic_horn.mp3
├── src/
│   ├── components/
│   │   ├── GameCanvas.tsx       # Main Three.js / R3F Canvas
│   │   ├── BusController.tsx    # Bus physics, steering & suspension
│   │   ├── HelperAI.tsx         # Raycasting sensors & voice triggers
│   │   ├── TrafficSpawner.tsx   # Spawns rickshaws, CNGs & rival buses
│   │   └── RoadGenerator.tsx    # Loads Dhaka road segments
│   ├── ui/
│   │   ├── HUD.tsx              # Speedometer, Taka counter, Horn button
│   │   ├── BargainModal.tsx     # Half-pass / Bhangti nai mini-events
│   │   └── MainMenu.tsx         # Garage, Route selection
│   ├── store/
│   │   └── useGameStore.ts      # Zustand store (score, speed, helper state)
│   └── utils/
│       └── soundManager.ts      # Audio controller for overlapping sounds
├── App.tsx
└── package.json

```

---

## ৭. ডেভেলপমেন্ট রোডম্যাপ (Step-by-Step Action Plan)

সবকিছু একসাথে করতে গেলে প্রজেক্ট শেষ করা কঠিন হয়ে যাবে। তাই **৫টি ছোট ধাপে (Milestones)** কাজ ভাগ করে নিন:

* **Phase 1: The Prototype (সপ্তাহ ১-২)**
* Expo প্রজেক্ট সেটআপ করে `@react-three/fiber` এবং `@react-three/rapier` ইনস্টল করুন।
* একটি সিম্পল বক্সকে (বাস হিসেবে) রাস্তার ওপর বামে-ডানে চালানো এবং ব্রেক করার ফিজিক্স তৈরি করুন।


* **Phase 2: The Helper & Audio System (সপ্তাহ ৩)**
* বাসের বাম ও ডান পাশে সেন্সর যোগ করুন।
* নিজের বা বন্ধুদের গলায় ১০-১৫টা মজার ডায়লগ রেকর্ড করে সেন্সরের সাথে কানেক্ট করুন (পাশে অবজেক্ট আসলেই যেন ডায়লগ বাজে)।


* **Phase 3: 3D Models & Dhaka Environment (সপ্তাহ ৪-৫)**
* Blender-এ একটি লোকাল বাস, রিকশা, সিএনজি এবং ৫০০ মিটারের একটি রাস্তার সেগমেন্ট বানিয়ে `.glb` ফরম্যাটে প্রজেক্টে ইমপোর্ট করুন (Draco compression ব্যবহার করবেন যাতে ফাইল সাইজ ছোট থাকে)।


* **Phase 4: Gameplay Loop (সপ্তাহ ৬)**
* স্টপেজ, যাত্রী তোলা, টাকার হিসাব, এবং পেছনের প্রতিদ্বন্দ্বী বাসের AI যোগ করুন।


* **Phase 5: Polish & Release (সপ্তাহ ৭-৮)**
* UI বাটনগুলো সুন্দর করা, বাসের পেছনের ফানি লেখা যোগ করা, এবং Web (Vercel/Netlify) ও Android (Play Store)-এ বিল্ড রিলিজ দেওয়া।

**Expo (React Native + Web)** এবং **React Three Fiber (Three.js)** দিয়ে **"Ostad Daine Bame!"** গেমটির বেসিক প্রোটোটাইপ সেটআপ করার সম্পূর্ণ স্টেপ-বাই-স্টেপ গাইড এবং স্টার্টার কোড নিচে দেওয়া হলো।

এই কোডটি রান করলে একই সাথে **Web Browser** (কীবোর্ড দিয়ে) এবং **Mobile-এ Expo Go অ্যাপে** (টাচ বাটন দিয়ে) একটি 3D বাস চালানো যাবে এবং পাশ দিয়ে রিকশা বা অন্য গাড়ি গেলে **Helper AI Sensor** স্বয়ংক্রিয়ভাবে সিগন্যাল ও ডায়লগ দেবে।

1. **প্রজেক্ট তৈরি এবং ডিপেন্ডেন্সি ইনস্টল:** VS Code টার্মিনালে কমান্ডগুলো রান করুন.
প্রথমে একটি নতুন TypeScript Expo প্রজেক্ট তৈরি করে 3D রেন্ডারিং, ওয়েব সাপোর্ট এবং স্টেট ম্যানেজমেন্টের প্যাকেজগুলো ইনস্টল করে নিন:

```bash
# ১. নতুন Expo প্রজেক্ট তৈরি করুন
npx create-expo-app@latest ostad-daine-bame --template blank-typescript
cd ostad-daine-bame

# ২. Website (Browser)-এ চালানোর জন্য Web ডিপেন্ডেন্সি ইনস্টল করুন
npx expo install react-dom react-native-web @expo/metro-runtime

# ৩. Three.js, React Three Fiber এবং অডিও/স্টেট প্যাকেজ ইনস্টল করুন
npx expo install expo-gl expo-three three @react-three/fiber zustand expo-av
npm install --save-dev @types/three

```

> **টিপস:** মোবাইল ও ওয়েব—দুই প্ল্যাটফর্মেই যেন কোনো WASM ক্র্যাশ ছাড়া সাথে সাথে গেমটি চলে, তাই আমরা শুরুতে কাস্টম 3D বাউন্ডিং-বক্স ফিজিক্স এবং প্রক্সিমিটি সেন্সর ব্যবহার করছি।


2. **3D Model (.glb) সাপোর্টের জন্য Metro কনফিগারেশন:** প্রজেক্টের রুট ফোল্ডারে metro.config.js তৈরি করুন.
ভবিষ্যতে Blender থেকে বাস বা রিকশার `.glb` ফাইল লোড করার জন্য প্রজেক্টের মূল ফোল্ডারে `metro.config.js` নামে একটি ফাইল খুলে নিচের কোডটি দিন:

```javascript
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// 3D Model (.glb, .gltf) এবং অডিও ফাইল সাপোর্ট যোগ করা
config.resolver.assetExts.push('glb', 'gltf', 'png', 'jpg', 'mp3', 'wav');

module.exports = config;

```


3. **Game State ও Helper AI Store তৈরি:** ফাইল পাথ: src/store/useGameStore.ts.
বাসের স্পিড, স্টিয়ারিং, আয়ের টাকা এবং হেল্পারের ডায়লগ নিয়ন্ত্রণ করার জন্য `src/store/useGameStore.ts` ফাইলটি তৈরি করুন:

```typescript
import { create } from 'zustand';

interface GameState {
  speed: number;
  steering: number; // -1 (Left), 0 (Straight), 1 (Right)
  isBraking: boolean;
  taka: number;
  helperDialogue: string;
  helperAlertLevel: 'normal' | 'warning' | 'danger';
  setSteering: (dir: number) => void;
  setBraking: (brake: boolean) => void;
  setHelperMsg: (msg: string, level?: 'normal' | 'warning' | 'danger') => void;
  addTaka: (amount: number) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  speed: 12,
  steering: 0,
  isBraking: false,
  taka: 0,
  helperDialogue: 'ওস্তাদ, বিসমিল্লাহ বইলা টান দেন! রাস্তা ফাঁকা!',
  helperAlertLevel: 'normal',

  setSteering: (dir) => set({ steering: dir }),
  setBraking: (brake) => set({ isBraking: brake }),

  setHelperMsg: (msg, level = 'normal') =>
    set((state) => {
      if (state.helperDialogue === msg) return state;
      return { helperDialogue: msg, helperAlertLevel: level };
    }),

  addTaka: (amount) => set((state) => ({ taka: state.taka + amount })),

  resetGame: () =>
    set({
      speed: 12,
      steering: 0,
      isBraking: false,
      taka: 0,
      helperDialogue: 'ওস্তাদ আবার টান দেন! এইবার রিকশা দেখলে হর্ন দিবেন!',
      helperAlertLevel: 'normal',
    }),
}));

```


4. **3D Bus, Suspension এবং Helper Sensor তৈরি:** ফাইল পাথ: src/components/GameScene.tsx.
এই কম্পোনেন্টটি ঢাকার রাস্তা, লোকাল বাসের ঝাঁকুনি (Suspension Tilt), সামনে থাকা রিকশা/সিএনজি এবং **Helper Proximity Sensor** পরিচালনা করবে। `src/components/GameScene.tsx` ফাইলটি তৈরি করুন:

```tsx
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../store/useGameStore';

interface ObstacleData {
  id: number;
  type: 'rickshaw' | 'rival_bus';
  x: number;
  z: number;
  speed: number;
  color: string;
}

export const GameScene = () => {
  const busRef = useRef<THREE.Group>(null);
  const roadStripesRef = useRef<THREE.Group>(null);

  // রাস্তার ট্রাফিক (রিকশা এবং প্রতিদ্বন্দ্বী বাস)
  const obstaclesRef = useRef<ObstacleData[]>([
    { id: 1, type: 'rickshaw', x: -2.2, z: -25, speed: 5, color: '#facc15' },
    { id: 2, type: 'rival_bus', x: 2.2, z: -45, speed: 9, color: '#ef4444' },
    { id: 3, type: 'rickshaw', x: 0, z: -65, speed: 4, color: '#22c55e' },
  ]);

  const obstacleMeshes = useRef<(THREE.Mesh | null)[]>([]);

  const { steering, isBraking, setHelperMsg, addTaka } = useGameStore();
  const currentSpeed = useRef(12);

  // রাস্তার সাদা দাগগুলোর পজিশন
  const stripePositions = useMemo(() => [-5, -15, -25, -35, -45, -55], []);

  useFrame((_, delta) => {
    if (!busRef.current) return;

    // ১. বাসের স্পিড ও ব্রেকিং ফিজিক্স
    const targetSpeed = isBraking ? 2 : 15;
    currentSpeed.current = THREE.MathUtils.lerp(currentSpeed.current, targetSpeed, delta * 4);

    // ২. বাসের ডানে-বামে মুভমেন্ট (রাস্তার সীমানার ভেতরে)
    const nextX = busRef.current.position.x + steering * 7 * delta;
    busRef.current.position.x = THREE.MathUtils.clamp(nextX, -3.5, 3.5);

    // ৩. রিয়েলিস্টিক বাস সাসপেনশন (মোড় নিলে বা ব্রেক করলে বাস কাত হবে)
    const targetRoll = -steering * 0.12; // ডানে-বামে কাত হওয়া
    const targetPitch = isBraking ? -0.08 : 0.02; // ব্রেক করলে সামনে ঝুঁকে পড়া
    busRef.current.rotation.z = THREE.MathUtils.lerp(busRef.current.rotation.z, targetRoll, delta * 8);
    busRef.current.rotation.x = THREE.MathUtils.lerp(busRef.current.rotation.x, targetPitch, delta * 8);

    // ৪. রাস্তার সাদা দাগ মুভ করানো (গতির ফিল দেওয়ার জন্য)
    if (roadStripesRef.current) {
      roadStripesRef.current.children.forEach((stripe) => {
        stripe.position.z += currentSpeed.current * delta;
        if (stripe.position.z > 10) stripe.position.z = -50;
      });
    }

    // ৫. ট্রাফিক মুভমেন্ট এবং HELPER AI SENSOR লজিক
    let closestThreat: ObstacleData | null = null;
    let minDistanceZ = 999;

    obstaclesRef.current.forEach((obs, idx) => {
      const relativeSpeed = currentSpeed.current - obs.speed;
      obs.z += relativeSpeed * delta;

      // গাড়ি পেছনে চলে গেলে আবার সামনে স্পন করা ও ভাড়া যোগ করা
      if (obs.z > 8) {
        obs.z = -60 - Math.random() * 25;
        obs.x = (Math.floor(Math.random() * 3) - 1) * 2.3; // -2.3, 0, or 2.3 lane
        addTaka(20);
      }

      // 3D Mesh পজিশন আপডেট
      const mesh = obstacleMeshes.current[idx];
      if (mesh) {
        mesh.position.set(obs.x, obs.type === 'rival_bus' ? 1.1 : 0.6, obs.z);
      }

      // সেন্সর চেক: বাসের সামনে ২০ ইউনিটের মধ্যে কোনো বাধা আছে কি না
      const distZ = Math.abs(obs.z - busRef.current!.position.z);
      if (obs.z < 2 && obs.z > -22 && distZ < minDistanceZ) {
        minDistanceZ = distZ;
        closestThreat = obs;
      }
    });

    // ৬. হেল্পারের ডায়লগ ডিসিশন (Helper AI Trigger)
    if (closestThreat) {
      const threat = closestThreat as ObstacleData;
      const lateralDiff = threat.x - busRef.current.position.x;

      if (minDistanceZ < 6 && Math.abs(lateralDiff) < 1.6) {
        // একদম সামনে চলে আসলে (Danger)
        setHelperMsg('ঠাস! ঠাস! ওস্তাদ ব্রেক ধরেন! রিকশা মাইরা দিলেন তো!', 'danger');
      } else if (lateralDiff < -0.5) {
        // বাম পাশে গাড়ি থাকলে
        setHelperMsg(
          threat.type === 'rickshaw'
            ? 'ওস্তাদ বামে রিকশা! ডাইনে চাপায়া টান দেন!'
            : 'ওস্তাদ বামে লাল বাস! ওরে সাইড দিয়েন না!',
          'warning'
        );
      } else if (lateralDiff > 0.5) {
        // ডান পাশে গাড়ি থাকলে
        setHelperMsg('ওস্তাদ ডাইনে গাড়ি! বামে জায়গা আছে, চাকা যায়!', 'warning');
      } else {
        // সোজাসুজি সামনে থাকলে
        setHelperMsg('ওস্তাদ সামনে জ্যাম! ডাইনে-বামে দেইখা ওভারটেক করেন!', 'warning');
      }
    } else {
      setHelperMsg('খালি গাড়ি! ভেতরে পুরা ফাঁকা! ওস্তাদ টান দেন!', 'normal');
    }
  });

  return (
    <>
      {/* লাইটিং */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 20, 10]} intensity={1.2} />

      {/* ঢাকার পিচ ঢালা রাস্তা */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -25]}>
        <planeGeometry args={[10, 80]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* রাস্তার দুই পাশের ফুটপাত */}
      <mesh position={[-5.5, 0.2, -25]}>
        <boxGeometry args={[1, 0.4, 80]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[5.5, 0.2, -25]}>
        <boxGeometry args={[1, 0.4, 80]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      {/* রাস্তার সাদা ডিভাইডার দাগ */}
      <group ref={roadStripesRef}>
        {stripePositions.map((zPos, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, zPos]}>
            <planeGeometry args={[0.25, 4]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        ))}
      </group>

      {/* প্লেয়ারের লোকাল বাস + দরজায় ঝুলে থাকা হেল্পার */}
      <group ref={busRef} position={[0, 0, 0]}>
        {/* বাসের মূল বডি */}
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[2.0, 2.0, 4.2]} />
          <meshStandardMaterial color="#16a34a" />
        </mesh>

        {/* বাসের ছাদ */}
        <mesh position={[0, 2.15, 0]}>
          <boxGeometry args={[1.9, 0.15, 4.0]} />
          <meshStandardMaterial color="#fef08a" />
        </mesh>

        {/* দরজায় ঝুলে থাকা হেল্পার (বাম পাশে) */}
        <mesh position={[-1.1, 0.8, 0.8]}>
          <boxGeometry args={[0.35, 1.1, 0.35]} />
          <meshStandardMaterial color="#38bdf8" />
        </mesh>
      </group>

      {/* রাস্তার রিকশা ও প্রতিদ্বন্দ্বী বাস */}
      {obstaclesRef.current.map((obs, idx) => (
        <mesh
          key={obs.id}
          ref={(el) => (obstacleMeshes.current[idx] = el)}
          position={[obs.x, 0.6, obs.z]}
        >
          <boxGeometry
            args={obs.type === 'rival_bus' ? [2.0, 2.0, 4.0] : [1.1, 1.2, 1.8]}
          />
          <meshStandardMaterial color={obs.color} />
        </mesh>
      ))}
    </>
  );
};

```


5. **Main App, HUD এবং টাচ/কীবোর্ড কন্ট্রোল যুক্ত করা:** ফাইল পাথ: App.tsx.
এবার মূল `App.tsx` ফাইলে 3D ক্যানভাস, হেল্পারের ডায়লগ বক্স, আয়ের টাকার হিসাব এবং কন্ট্রোল বাটনগুলো যুক্ত করুন:

```tsx
import React, { useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Platform } from 'react-native';
import { Canvas } from '@react-three/fiber';
import { GameScene } from './src/components/GameScene';
import { useGameStore } from './src/store/useGameStore';

export default function App() {
  const {
    taka,
    helperDialogue,
    helperAlertLevel,
    setSteering,
    setBraking,
     setHelperMsg,
  } = useGameStore();

  // Website (PC Browser)-এর জন্য Keyboard Controls (A/D বা Arrow Keys)
  useEffect(() => {
    if (Platform.OS !== 'web') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') setSteering(-1);
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') setSteering(1);
      if (e.key === ' ' || e.key === 'ArrowDown' || e.key === 's') setBraking(true);
      if (e.key === 'h' || e.key === 'H') {
        setHelperMsg('পো-পো!! ওই রিকশা সইরা যা, ওস্তাদ রানিংয়ে আছে!', 'warning');
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(e.key)) {
        setSteering(0);
      }
      if ([' ', 'ArrowDown', 's'].includes(e.key)) {
        setBraking(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const alertColors = {
    normal: '#16a34a',
    warning: '#d97706',
    danger: '#dc2626',
  };

  return (
    <View style={styles.container}>
      {/* 3D Game World */}
      <Canvas camera={{ position: [0, 4.5, 7.5], fov: 55 }}>
        <GameScene />
      </Canvas>

      {/* Top HUD: গেমের নাম ও আয়ের টাকা */}
      <View style={styles.topHud}>
        <View style={styles.badge}>
          <Text style={styles.titleText}>ওস্তাদ ডাইনে বামে!</Text>
          <Text style={styles.subText}>রুট: মিরপুর ১০ - ফার্মগেট</Text>
        </View>
        <View style={styles.takaBox}>
          <Text style={styles.takaText}>জমা: ৳ {taka}</Text>
        </View>
      </View>

      {/* Helper Dialogue Banner */}
      <View
        style={[
          styles.helperBox,
          { backgroundColor: alertColors[helperAlertLevel] },
        ]}
      >
        <Text style={styles.helperLabel}>হেল্পার সাদ্দাম:</Text>
        <Text style={styles.helperSpeech}>{helperDialogue}</Text>
      </View>

      {/* Bottom Controls (Mobile Touch + Web Clickable) */}
      <View style={styles.controlsContainer}>
        {/* বাম-ডান স্টিয়ারিং */}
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

        {/* হর্ন এবং ব্রেক বাটন */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.ctrlBtn, styles.hornBtn]}
            onPress={() =>
              setHelperMsg('পো-পো!! ওই মিয়া রাস্তার মাঝখানে রিকশা ঘুরান কেন?!', 'warning')
            }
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
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  topHud: {
    position: 'absolute',
    top: 45,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#facc15',
  },
  titleText: {
    color: '#facc15',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subText: {
    color: '#cbd5e1',
    fontSize: 12,
  },
  takaBox: {
    backgroundColor: '#15803d',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  takaText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  helperBox: {
    position: 'absolute',
    top: 115,
    left: 16,
    right: 16,
    padding: 12,
    borderRadius: 12,
    elevation: 5,
  },
  helperLabel: {
    color: '#fef08a',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  helperSpeech: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 30,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  steeringRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  ctrlBtn: {
    backgroundColor: 'rgba(30, 41, 59, 0.9)',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#475569',
  },
  hornBtn: {
    backgroundColor: '#ca8a04',
    borderColor: '#fde047',
  },
  brakeBtn: {
    backgroundColor: '#b91c1c',
    borderColor: '#f87171',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

```


6. **গেমটি রান করুন (Web এবং Mobile):** টার্মিনালে স্টার্ট কমান্ড দিন.
সবগুলো ফাইল সেভ করার পর টার্মিনালে নিচের কমান্ডটি চালান:

```bash
npx expo start

```

* **Website-এ খেলার জন্য:** টার্মিনালে `w` প্রেস করুন। ব্রাউজারে গেমটি ওপেন হবে এবং কীবোর্ডের `A` / `D` (অথবা `Left` / `Right` Arrow), `Spacebar` (ব্রেক) এবং `H` (হর্ন) দিয়ে খেলতে পারবেন।
* **Mobile-এ খেলার জন্য:** ফোনে **Expo Go** অ্যাপ দিয়ে টার্মিনালের QR কোডটি স্ক্যান করুন।



3D গেমে `useFrame` প্রতি সেকেন্ডে ৬০ বার (60 FPS) রান করে। তাই সরাসরি গেম লুপের ভেতর `expo-av` কল করলে এক সেকেন্ডেই ৬০টি অডিও একসাথে বেজে অ্যাপ ক্র্যাশ করবে।

অডিও ওভারল্যাপ (Overlapping) বন্ধ করতে এবং **"ব্রেক ধরেন!"**-এর মতো জরুরি ডায়লগকে অগ্রাধিকার (Priority Interrupt) দিতে একটি **Preloaded Sound Manager** তৈরি করতে হবে। নিচে সম্পূর্ণ ইমপ্লিমেন্টেশন দেওয়া হলো:

---

## ১. অডিও ফাইলগুলো প্রজেক্টে রাখুন

প্রজেক্টের রুটে `assets/audio/` ফোল্ডার তৈরি করে নিচের নামগুলোতে ছোট ছোট MP3 ফাইল (১ থেকে ৩ সেকেন্ডের) রাখুন:

```text
ostad-daine-bame/
└── assets/
    └── audio/
        ├── hydraulic_horn.mp3     # বাসের হাইড্রোলিক হর্ন (পো-পো!)
        ├── gate_slap.mp3          # দরজায় থাপড়ানোর শব্দ (ঠাস! ঠাস!)
        ├── khali_gari.mp3         # "খালি গাড়ি! ভেতরে পুরা ফাঁকা! ওস্তাদ টান দেন!"
        ├── bame_rickshaw.mp3      # "ওস্তাদ বামে রিকশা! ডাইনে চাপায়া টান দেন!"
        ├── bame_lal_bus.mp3       # "ওস্তাদ বামে লাল বাস! ওরে সাইড দিয়েন না!"
        ├── daine_gari.mp3         # "ওস্তাদ ডাইনে গাড়ি! বামে জায়গা আছে, চাকা যায়!"
        ├── samne_jam.mp3          # "ওস্তাদ সামনে জ্যাম! ডাইনে-বামে দেইখা ওভারটেক করেন!"
        ├── brake_danger.mp3       # "ওস্তাদ ব্রেক ধরেন! রিকশা মাইরা দিলেন তো!"
        └── horn_scold.mp3         # "ওই মিয়া রাস্তার মাঝখানে রিকশা ঘুরান কেন?!"

```

---

## ২. Non-Overlapping Sound Manager তৈরি করুন

`src/utils/soundManager.ts` নামে একটি নতুন ফাইল তৈরি করুন। এই কোডটি সব অডিও র‍্যামে প্রিলোড (Preload) করে রাখবে এবং দুটি আলাদা চ্যানেলে (**Voice Channel** ও **SFX Channel**) সাউন্ড বাজাবে:

* **সাধারণ ডায়লগ চলাকালীন:** হেল্পার একটা কথা বলা শেষ না করা পর্যন্ত নতুন কোনো সাধারণ ডায়লগ বাজবে না (No Overlap)।
* **ইমার্জেন্সি ব্রেক (Danger Priority):** হঠাৎ সামনে রিকশা চলে আসলে আগের কথা সাথে সাথে থামিয়ে (`stopAsync`) দরজায় থাপড়ানোর শব্দ ও *"ব্রেক ধরেন!"* ডায়লগটি বাজাবে।

```typescript
import { Audio } from 'expo-av';

export type VoiceKey =
  | 'khali_gari'
  | 'bame_rickshaw'
  | 'bame_lal_bus'
  | 'daine_gari'
  | 'samne_jam'
  | 'brake_danger'
  | 'horn_scold';

export type SfxKey = 'hydraulic_horn' | 'gate_slap';

// অডিও ফাইলগুলোর ম্যাপ
const VOICE_FILES: Record<VoiceKey, any> = {
  khali_gari: require('../../assets/audio/khali_gari.mp3'),
  bame_rickshaw: require('../../assets/audio/bame_rickshaw.mp3'),
  bame_lal_bus: require('../../assets/audio/bame_lal_bus.mp3'),
  daine_gari: require('../../assets/audio/daine_gari.mp3'),
  samne_jam: require('../../assets/audio/samne_jam.mp3'),
  brake_danger: require('../../assets/audio/brake_danger.mp3'),
  horn_scold: require('../../assets/audio/horn_scold.mp3'),
};

const SFX_FILES: Record<SfxKey, any> = {
  hydraulic_horn: require('../../assets/audio/hydraulic_horn.mp3'),
  gate_slap: require('../../assets/audio/gate_slap.mp3'),
};

class SoundManager {
  private voiceSounds: Partial<Record<VoiceKey, Audio.Sound>> = {};
  private sfxSounds: Partial<Record<SfxKey, Audio.Sound>> = {};

  private currentVoice: Audio.Sound | null = null;
  private isVoicePlaying: boolean = false;
  private lastPlayedKey: VoiceKey | null = null;
  private lastPlayedTime: number = 0;
  private isInitialized: boolean = false;

  // ১. গেম ওপেন হওয়ার সময় সব সাউন্ড মেমোরিতে লোড করা
  async init() {
    if (this.isInitialized) return;

    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        staysActiveInBackground: false,
      });

      // সব Voice Clip লোড করা
      for (const key of Object.keys(VOICE_FILES) as VoiceKey[]) {
        const { sound } = await Audio.Sound.createAsync(VOICE_FILES[key]);
        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded && status.didJustFinish) {
            this.isVoicePlaying = false;
            this.currentVoice = null;
          }
        });
        this.voiceSounds[key] = sound;
      }

      // সব SFX (হর্ন ও থাপড়ানোর শব্দ) লোড করা
      for (const key of Object.keys(SFX_FILES) as SfxKey[]) {
        const { sound } = await Audio.Sound.createAsync(SFX_FILES[key]);
        this.sfxSounds[key] = sound;
      }

      this.isInitialized = true;
    } catch (error) {
      console.warn('Audio initialization failed:', error);
    }
  }

  // ২. হেল্পারের ভয়েস বাজানো (ওভারল্যাপ ছাড়া)
  async playHelperVoice(
    key: VoiceKey,
    priority: 'normal' | 'warning' | 'danger' = 'normal'
  ) {
    if (!this.isInitialized) return;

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
    if (!this.isInitialized) return;
    const sfx = this.sfxSounds[key];
    if (!sfx) return;

    try {
      // replayAsync() দিলে আগের হর্ন থামিয়ে নতুন হর্ন শুরু করবে, তাই মেমোরি লিক বা ডাবল সাউন্ড হবে না
      await sfx.replayAsync();
    } catch (error) {
      console.warn('SFX error:', error);
    }
  }

  // ৪. অ্যাপ বন্ধ হলে মেমোরি ক্লিয়ার করা
  async unloadAll() {
    for (const sound of Object.values(this.voiceSounds)) {
      await sound?.unloadAsync();
    }
    for (const sound of Object.values(this.sfxSounds)) {
      await sound?.unloadAsync();
    }
    this.isInitialized = false;
  }
}

export const soundManager = new SoundManager();

```

---

## ৩. `useGameStore.ts`-এর সাথে অডিও কানেক্ট করুন

এখন `src/store/useGameStore.ts` ফাইলটি আপডেট করুন, যাতে হেল্পারের ডায়লগ পরিবর্তন হওয়ার সাথে সাথে সংশ্লিষ্ট MP3 ফাইলটি বাজে:

```typescript
import { create } from 'zustand';
import { soundManager, VoiceKey } from '../utils/soundManager';

interface GameState {
  speed: number;
  steering: number;
  isBraking: boolean;
  taka: number;
  helperDialogue: string;
  helperAlertLevel: 'normal' | 'warning' | 'danger';
  setSteering: (dir: number) => void;
  setBraking: (brake: boolean) => void;
  setHelperMsg: (
    msg: string,
    level?: 'normal' | 'warning' | 'danger',
    audioKey?: VoiceKey
  ) => void;
  triggerHorn: () => void;
  addTaka: (amount: number) => void;
}

export const useGameStore = create<GameState>((set) => ({
  speed: 12,
  steering: 0,
  isBraking: false,
  taka: 0,
  helperDialogue: 'ওস্তাদ, বিসমিল্লাহ বইলা টান দেন! রাস্তা ফাঁকা!',
  helperAlertLevel: 'normal',

  setSteering: (dir) => set({ steering: dir }),
  setBraking: (brake) => set({ isBraking: brake }),

  setHelperMsg: (msg, level = 'normal', audioKey) =>
    set((state) => {
      // ভয়েস ম্যানেজারকে কল করা (ওভারল্যাপ চেক ভেতরেই হবে)
      if (audioKey) {
        soundManager.playHelperVoice(audioKey, level);
      }
      if (state.helperDialogue === msg) return state;
      return { helperDialogue: msg, helperAlertLevel: level };
    }),

  triggerHorn: () => {
    // ১. হাইড্রোলিক হর্ন বাজাবে
    soundManager.playSfx('hydraulic_horn');
    // ২. হেল্পারের বকা দেওয়ার অডিও ও টেক্সট দেখাবে
    soundManager.playHelperVoice('horn_scold', 'warning');
    set({
      helperDialogue: 'পো-পো!! ওই মিয়া রাস্তার মাঝখানে রিকশা ঘুরান কেন?!',
      helperAlertLevel: 'warning',
    });
  },

  addTaka: (amount) => set((state) => ({ taka: state.taka + amount })),
}));

```

---

## ৪. `GameScene.tsx` এবং `App.tsx`-এ আপডেট

### ক. `src/components/GameScene.tsx`-এর ৬ নম্বর অংশটুকু পরিবর্তন করুন

`GameScene.tsx`-এর ভেতরে যেখানে `setHelperMsg` কল করা হয়েছিল, সেখানে তৃতীয় প্যারামিটার হিসেবে `audioKey` পাস করে দিন:

```tsx
    // ৬. হেল্পারের ডায়লগ এবং অডিও ডিসিশন (Helper AI Trigger)
    if (closestThreat) {
      const threat = closestThreat as ObstacleData;
      const lateralDiff = threat.x - busRef.current.position.x;

      if (minDistanceZ < 6 && Math.abs(lateralDiff) < 1.6) {
        setHelperMsg(
          'ঠাস! ঠাস! ওস্তাদ ব্রেক ধরেন! রিকশা মাইরা দিলেন তো!',
          'danger',
          'brake_danger'
        );
      } else if (lateralDiff < -0.5) {
        setHelperMsg(
          threat.type === 'rickshaw'
            ? 'ওস্তাদ বামে রিকশা! ডাইনে চাপায়া টান দেন!'
            : 'ওস্তাদ বামে লাল বাস! ওরে সাইড দিয়েন না!',
          'warning',
          threat.type === 'rickshaw' ? 'bame_rickshaw' : 'bame_lal_bus'
        );
      } else if (lateralDiff > 0.5) {
        setHelperMsg(
          'ওস্তাদ ডাইনে গাড়ি! বামে জায়গা আছে, চাকা যায়!',
          'warning',
          'daine_gari'
        );
      } else {
        setHelperMsg(
          'ওস্তাদ সামনে জ্যাম! ডাইনে-বামে দেইখা ওভারটেক করেন!',
          'warning',
          'samne_jam'
        );
      }
    } else {
      setHelperMsg(
        'খালি গাড়ি! ভেতরে পুরা ফাঁকা! ওস্তাদ টান দেন!',
        'normal',
        'khali_gari'
      );
    }

```

### খ. `App.tsx`-এ সাউন্ড ইনিশিয়ালাইজ ও হর্ন বাটন যুক্ত করুন

`App.tsx`-এর শুরুতে `useEffect` দিয়ে `soundManager.init()` কল করুন এবং হর্ন বাটনে `triggerHorn()` বসিয়ে দিন:

```tsx
// App.tsx এর ভেতরে উপরে ইম্পোর্ট করুন:
import { soundManager } from './src/utils/soundManager';

// App() কম্পোনেন্টের ভেতরে:
const { taka, helperDialogue, helperAlertLevel, setSteering, setBraking, triggerHorn } = useGameStore();

// সাউন্ড প্রিলোড করার জন্য নতুন useEffect:
useEffect(() => {
  soundManager.init();
  return () => {
    soundManager.unloadAll();
  };
}, []);

```

আর `App.tsx`-এর হর্ন বাটনের `onPress`-এ `triggerHorn` দিয়ে দিন:

```tsx
<TouchableOpacity
  style={[styles.ctrlBtn, styles.hornBtn]}
  onPress={triggerHorn}
>
  <Text style={styles.btnText}>📢 হর্ন</Text>
</TouchableOpacity>

```

*(একইভাবে কীবোর্ডের `H` প্রেস করার জায়গাতেও `triggerHorn()` বসিয়ে দিন।)*

---

## ভয়েসগুলো আরও ফানি ও রিয়েলিস্টিক করার প্রো-টিপস

* **মোবাইল মাউথপিস টেকনিক:** ভয়েস রেকর্ড করার সময় মুখের খুব কাছে ফোন ধরে একটু চিল্লিয়ে (বাসের হেল্পাররা যেভাবে গলা ফাটিয়ে ডাকে) রেকর্ড করুন। হালকা বাতাস বা মাইক্রোফোনের ক্লিপিং থাকলে ভয়েসটা আরও বেশি ন্যাচারাল ও দেশি মিমের মতো শোনায়।
* **গেট থাপড়ানোর শব্দ (`gate_slap.mp3`):** বাসায় স্টিলের আলমারি বা লোহার গেটে হাত দিয়ে জোরে দুইবার *"ঠাস! ঠাস!"* করে বাড়ি দিয়ে শব্দটা রেকর্ড করে নিন—শুনতে একদম লোকাল বাসের দরজার মতো লাগবে!


**Expo (Mobile + Web)** প্রজেক্টে সরাসরি ওয়েবের মতো পাথ দিয়ে `.glb` ফাইল লোড করলে মোবাইলে এরর দেয়, কারণ React Native তার ফাইলগুলোকে মেট্রো বান্ডলারের মাধ্যমে সংখ্যায় (Module ID) রূপান্তর করে।

মোবাইল এবং ওয়েব—দুই জায়গাতেই এক কোডে `.glb` 3D মডেল লোড করার জন্য **`expo-asset`** এবং Three.js-এর **`GLTFLoader`** ব্যবহার করতে হবে। নিচে ধাপে ধাপে সম্পূর্ণ কোড দেওয়া হলো:

---

## ১. প্রয়োজনীয় প্যাকেজ ইনস্টল ও ফোল্ডার সেটআপ

প্রথমে টার্মিনালে `expo-asset` ইনস্টল করে নিন:

```bash
npx expo install expo-asset

```

এরপর আপনার প্রজেক্টের `assets/models/` ফোল্ডারে নিচের ৩টি `.glb` ফাইল রাখুন (ফ্রি মডেল ডাউনলোড করতে পারেন Sketchfab থেকে অথবা Blender থেকে এক্সপোর্ট করে নিন):

```text
ostad-daine-bame/
└── assets/
    └── models/
        ├── dhaka_bus.glb      # লোকাল বাসের 3D মডেল
        ├── helper.glb         # দরজায় ঝুলে থাকা হেল্পারের মডেল
        └── rickshaw.glb       # রিকশার 3D মডেল

```

---

## ২. Cross-Platform 3D Model Loader তৈরি করুন

`src/utils/useLoadGLB.ts` নামে একটি কাস্টম হুক তৈরি করুন। এটি মোবাইল ও ওয়েব উভয় প্ল্যাটফর্মেই `.glb` ফাইল ডাউনলোড করে Three.js Scene-এ রূপান্তর করবে:

```typescript
import { useState, useEffect } from 'react';
import { Asset } from 'expo-asset';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';

export function useLoadGLB(assetModule: number): THREE.Group | null {
  const [modelScene, setModelScene] = useState<THREE.Group | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        // ১. Expo Asset দিয়ে ফাইলটির লোকাল URI বের করা (Mobile + Web)
        const asset = Asset.fromModule(assetModule);
        await asset.downloadAsync();
        const uri = asset.localUri || asset.uri;

        if (!uri) return;

        // ২. GLTFLoader দিয়ে 3D মডেল পার্স করা
        const loader = new GLTFLoader();
        loader.load(
          uri,
          (gltf) => {
            if (isMounted) {
              setModelScene(gltf.scene);
            }
          },
          undefined,
          (err) => console.warn('GLB Load Error:', err)
        );
      } catch (error) {
        console.warn('Asset Error:', error);
      }
    }

    load();
    return () => {
      isMounted = false;
    };
  }, [assetModule]);

  return modelScene;
}

```

---

## ৩. `GameScene.tsx`-এ বক্সের বদলে `.glb` মডেল বসানো

Three.js-এ একই 3D মডেল (যেমন: একাধিক রিকশা বা প্রতিদ্বন্দ্বী বাস) স্ক্রিনে একসাথে দেখাতে হলে `.clone(true)` ব্যবহার করতে হয়, নাহলে কেবল শেষের মডেলটি দেখা যায়।

নিচের আপডেট করা `src/components/GameScene.tsx` কোডটি কপি করে নিন। এতে মডেল লোড হওয়ার আগ পর্যন্ত বক্স দেখাবে এবং লোড হওয়া মাত্রই আসল 3D বাস ও রিকশা চলে আসবে:

```tsx
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../store/useGameStore';
import { useLoadGLB } from '../utils/useLoadGLB';

// ১. আপনার .glb মডেলগুলো রিকোয়ার করুন
const BUS_MODEL = require('../../assets/models/dhaka_bus.glb');
const HELPER_MODEL = require('../../assets/models/helper.glb');
const RICKSHAW_MODEL = require('../../assets/models/rickshaw.glb');

interface ObstacleData {
  id: number;
  type: 'rickshaw' | 'rival_bus';
  x: number;
  z: number;
  speed: number;
  color: string;
}

export const GameScene = () => {
  const busRef = useRef<THREE.Group>(null);
  const helperRef = useRef<THREE.Group>(null);
  const roadStripesRef = useRef<THREE.Group>(null);

  // ২. কাস্টম হুক দিয়ে 3D মডেল লোড করা
  const busScene = useLoadGLB(BUS_MODEL);
  const helperScene = useLoadGLB(HELPER_MODEL);
  const rickshawScene = useLoadGLB(RICKSHAW_MODEL);

  // প্লেয়ারের বাসের জন্য আলাদা ক্লোন
  const playerBusClone = useMemo(
    () => (busScene ? busScene.clone(true) : null),
    [busScene]
  );

  // রাস্তার ট্রাফিক ডাটা
  const obstaclesRef = useRef<ObstacleData[]>([
    { id: 1, type: 'rickshaw', x: -2.2, z: -25, speed: 5, color: '#facc15' },
    { id: 2, type: 'rival_bus', x: 2.2, z: -45, speed: 9, color: '#ef4444' },
    { id: 3, type: 'rickshaw', x: 0, z: -65, speed: 4, color: '#22c55e' },
  ]);

  // প্রতিটি ট্রাফিক গাড়ির জন্য আলাদা 3D Model Clone তৈরি করা
  const obstacleClones = useMemo(() => {
    return obstaclesRef.current.map((obs) => {
      if (obs.type === 'rival_bus' && busScene) {
        return busScene.clone(true);
      }
      if (obs.type === 'rickshaw' && rickshawScene) {
        return rickshawScene.clone(true);
      }
      return null;
    });
  }, [busScene, rickshawScene]);

  const obstacleGroups = useRef<(THREE.Group | null)[]>([]);
  const { steering, isBraking, helperAlertLevel, setHelperMsg, addTaka } = useGameStore();
  const currentSpeed = useRef(12);

  const stripePositions = useMemo(() => [-5, -15, -25, -35, -45, -55], []);

  useFrame((state, delta) => {
    if (!busRef.current) return;

    // ১. স্পিড ও স্টিয়ারিং ফিজিক্স
    const targetSpeed = isBraking ? 2 : 15;
    currentSpeed.current = THREE.MathUtils.lerp(currentSpeed.current, targetSpeed, delta * 4);

    const nextX = busRef.current.position.x + steering * 7 * delta;
    busRef.current.position.x = THREE.MathUtils.clamp(nextX, -3.5, 3.5);

    // ২. রিয়েলিস্টিক বাস সাসপেনশন ও ইঞ্জিন ভাইব্রেশন
    const engineBounce = Math.sin(state.clock.elapsedTime * 28) * 0.015;
    busRef.current.position.y = engineBounce;

    const targetRoll = -steering * 0.12;
    const targetPitch = isBraking ? -0.08 : 0.02;
    busRef.current.rotation.z = THREE.MathUtils.lerp(busRef.current.rotation.z, targetRoll, delta * 8);
    busRef.current.rotation.x = THREE.MathUtils.lerp(busRef.current.rotation.x, targetPitch, delta * 8);

    // ৩. হেল্পারের দরজা থাপড়ানোর অ্যানিমেশন (Danger বা Warning অবস্থায়)
    if (helperRef.current) {
      const slapSpeed = helperAlertLevel === 'danger' ? 25 : 8;
      helperRef.current.rotation.y = Math.sin(state.clock.elapsedTime * slapSpeed) * 0.25;
    }

    // ৪. রাস্তার সাদা দাগ মুভমেন্ট
    if (roadStripesRef.current) {
      roadStripesRef.current.children.forEach((stripe) => {
        stripe.position.z += currentSpeed.current * delta;
        if (stripe.position.z > 10) stripe.position.z = -50;
      });
    }

    // ৫. ট্রাফিক মুভমেন্ট ও হেল্পার সেন্সর
    let closestThreat: ObstacleData | null = null;
    let minDistanceZ = 999;

    obstaclesRef.current.forEach((obs, idx) => {
      const relativeSpeed = currentSpeed.current - obs.speed;
      obs.z += relativeSpeed * delta;

      if (obs.z > 8) {
        obs.z = -60 - Math.random() * 25;
        obs.x = (Math.floor(Math.random() * 3) - 1) * 2.3;
        addTaka(20);
      }

      const group = obstacleGroups.current[idx];
      if (group) {
        group.position.set(obs.x, 0, obs.z);
      }

      const distZ = Math.abs(obs.z - busRef.current!.position.z);
      if (obs.z < 2 && obs.z > -22 && distZ < minDistanceZ) {
        minDistanceZ = distZ;
        closestThreat = obs;
      }
    });

    // ৬. হেল্পারের ডায়লগ ও ভয়েস ট্রিগার
    if (closestThreat) {
      const threat = closestThreat as ObstacleData;
      const lateralDiff = threat.x - busRef.current.position.x;

      if (minDistanceZ < 6 && Math.abs(lateralDiff) < 1.6) {
        setHelperMsg(
          'ঠাস! ঠাস! ওস্তাদ ব্রেক ধরেন! রিকশা মাইরা দিলেন তো!',
          'danger',
          'brake_danger'
        );
      } else if (lateralDiff < -0.5) {
        setHelperMsg(
          threat.type === 'rickshaw'
            ? 'ওস্তাদ বামে রিকশা! ডাইনে চাপায়া টান দেন!'
            : 'ওস্তাদ বামে লাল বাস! ওরে সাইড দিয়েন না!',
          'warning',
          threat.type === 'rickshaw' ? 'bame_rickshaw' : 'bame_lal_bus'
        );
      } else if (lateralDiff > 0.5) {
        setHelperMsg(
          'ওস্তাদ ডাইনে গাড়ি! বামে জায়গা আছে, চাকা যায়!',
          'warning',
          'daine_gari'
        );
      } else {
        setHelperMsg(
          'ওস্তাদ সামনে জ্যাম! ডাইনে-বামে দেইখা ওভারটেক করেন!',
          'warning',
          'samne_jam'
        );
      }
    } else {
      setHelperMsg(
        'খালি গাড়ি! ভেতরে পুরা ফাঁকা! ওস্তাদ টান দেন!',
        'normal',
        'khali_gari'
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 20, 10]} intensity={1.4} />

      {/* রাস্তা */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -25]}>
        <planeGeometry args={[10, 80]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* ফুটপাত */}
      <mesh position={[-5.5, 0.2, -25]}>
        <boxGeometry args={[1, 0.4, 80]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[5.5, 0.2, -25]}>
        <boxGeometry args={[1, 0.4, 80]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      {/* রাস্তার ডিভাইডার দাগ */}
      <group ref={roadStripesRef}>
        {stripePositions.map((zPos, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, zPos]}>
            <planeGeometry args={[0.25, 4]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        ))}
      </group>

      {/* প্লেয়ারের 3D বাস এবং দরজায় ঝুলে থাকা হেল্পার */}
      <group ref={busRef} position={[0, 0, 0]}>
        {playerBusClone ? (
          <primitive
            object={playerBusClone}
            scale={[1, 1, 1]}
            rotation={[0, Math.PI, 0]} // মডেল উল্টো দিকে মুখ করে থাকলে Math.PI রাখুন
          />
        ) : (
          /* মডেল লোড হওয়ার আগ পর্যন্ত ফলব্যাক বক্স */
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[2.0, 2.0, 4.2]} />
            <meshStandardMaterial color="#16a34a" />
          </mesh>
        )}

        {/* দরজায় ঝুলে থাকা 3D হেল্পার */}
        <group ref={helperRef} position={[-1.1, 0.3, 0.8]}>
          {helperScene ? (
            <primitive object={helperScene} scale={[0.8, 0.8, 0.8]} />
          ) : (
            <mesh position={[0, 0.5, 0]}>
              <boxGeometry args={[0.35, 1.1, 0.35]} />
              <meshStandardMaterial color="#38bdf8" />
            </mesh>
          )}
        </group>
      </group>

      {/* রাস্তার রিকশা ও প্রতিদ্বন্দ্বী বাস (3D Models) */}
      {obstaclesRef.current.map((obs, idx) => {
        const clonedModel = obstacleClones[idx];
        return (
          <group
            key={obs.id}
            ref={(el) => (obstacleGroups.current[idx] = el)}
            position={[obs.x, 0, obs.z]}
          >
            {clonedModel ? (
              <primitive
                object={clonedModel}
                scale={obs.type === 'rival_bus' ? [1, 1, 1] : [0.9, 0.9, 0.9]}
                rotation={[0, Math.PI, 0]}
              />
            ) : (
              /* ফলব্যাক বক্স */
              <mesh position={[0, 0.6, 0]}>
                <boxGeometry
                  args={obs.type === 'rival_bus' ? [2.0, 2.0, 4.0] : [1.1, 1.2, 1.8]}
                />
                <meshStandardMaterial color={obs.color} />
              </mesh>
            )}
          </group>
        );
      })}
    </>
  );
};

```

---

## ৪. Blender থেকে `.glb` এক্সপোর্ট করার ৪টি জরুরি নিয়ম

ডাউনলোড করা বা নিজের বানানো 3D মডেল যেন গেমে ঢুকিয়েই পারফেক্ট সাইজে দেখা যায়, তার জন্য Blender-এ নিচের ৪টি কাজ করে এক্সপোর্ট করবেন:

| বিষয় | কেন করবেন? | Blender-এ যেভাবে করবেন |
| --- | --- | --- |
| **১. Origin Point (চাকার নিচে)** | বাস বা রিকশা যেন রাস্তার ভেতরে ঢুকে না যায় বা শূন্যে ভেসে না থাকে। | মডেল সিলেক্ট করে চাকার একদম নিচের তলে `3D Cursor` রেখে `Right Click -> Set Origin -> Origin to 3D Cursor` দিন। |
| **২. Scale & Rotation Apply** | Blender-এ ছোট-বড় করার পর গেমে যেন সাইজ নষ্ট না হয়। | কিবোর্ডে `Ctrl + A` চেপে **All Transforms** সিলেক্ট করুন। |
| **৩. Polygon Count (Low-Poly)** | মোবাইলে ৬০ FPS ধরে রাখার জন্য। | বাসের পলিগন **৫,০০০ Triangles**-এর নিচে এবং রিকশার পলিগন **২,০০০ Triangles**-এর নিচে রাখুন। |
| **৪. Texture Compression** | `.glb` ফাইলের সাইজ ২-৩ মেগাবাইটের নিচে রাখার জন্য। | বাসের গায়ের টেক্সচার ইমেজ `1024x1024` রেজোলিউশনের `.jpg` বা `.webp` ফরম্যাটে রাখুন। |


ঢাকার লোকাল বাসের আসল মজাটাই হলো **স্টপেজে অন্য বাসের আগে গিয়ে বামে চাপিয়ে ব্রেক করা এবং যাত্রী তোলা**।

এই মেকানিক্সটিতে আমরা ৪টি দারুণ বিষয় যোগ করবো:

1. **রুট ও স্টপেজ রাডার:** মিরপুর ১০ ➔ কাজীপাড়া ➔ শেওড়াপাড়া ➔ আগারগাঁও ➔ বিজয় সরণি ➔ ফার্মগেট।
2. **ব্রেকিং জোন (Green Pickup Zone):** স্টপেজের সবুজ জোনে বাম লেনে এসে ব্রেক চেপে বাস থামালে যাত্রীরা এক একজন করে বাসে উঠবে এবং ভাড়া জমা হবে।
3. **প্রতিদ্বন্দ্বী লাল বাসের সাথে রেস:** আপনি পৌঁছানোর আগেই যদি লাল বাস স্টপেজে চলে যায়, তবে সে যাত্রী উঠিয়ে নিয়ে যাবে এবং হেল্পার আফসোস করবে!
4. **ওভারলোড (বাদুড়ঝোলা) বোনাস:** সিট ফুল হওয়ার পরেও যাত্রী তুললে হেল্পার বলবে *"ভেতরে পুরা ফাঁকা!"*।

নিচে ধাপে ধাপে আপডেট করা কোড দেওয়া হলো:

---

## ১. `soundManager.ts`-এ স্টপেজের নতুন ভয়েস কী (Voice Keys) যোগ করুন

`src/utils/soundManager.ts` ফাইলে স্টপেজের ৪টি নতুন ডায়লগ কী (`stoppage_ahead`, `boarding_now`, `rival_stole`, `missed_stoppage`) যুক্ত করুন:

```typescript
// src/utils/soundManager.ts এর VoiceKey টাইপ এবং VOICE_FILES আপডেট করুন:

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
  | 'missed_stoppage'; // "ওস্তাদ স্টপেজ ফালায়া কই যান?! ব্রেক ফেল করছেন নাকি?!"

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
};

```

---

## ২. `useGameStore.ts`-এ যাত্রী ও স্টপেজ স্টেট যুক্ত করুন

`src/store/useGameStore.ts` ফাইলটি নিচের কোড দিয়ে রিপ্লেস করুন। এখানে ঢাকার স্টপেজগুলোর নাম, বাসে থাকা যাত্রীর সংখ্যা এবং স্টপেজের দূরত্ব ট্র্যাক করা হচ্ছে:

```typescript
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

interface GameState {
  steering: number;
  isBraking: boolean;
  taka: number;
  passengers: number;
  maxCapacity: number;
  stopIndex: number;
  stopDistance: number;
  waitingPassengers: number;
  isBoarding: boolean;
  helperDialogue: string;
  helperAlertLevel: 'normal' | 'warning' | 'danger';
  setSteering: (dir: number) => void;
  setBraking: (brake: boolean) => void;
  setHelperMsg: (
    msg: string,
    level?: 'normal' | 'warning' | 'danger',
    audioKey?: VoiceKey
  ) => void;
  triggerHorn: () => void;
  updateStopInfo: (distance: number, waiting: number, boarding: boolean) => void;
  boardOnePassenger: () => void;
  advanceToNextStop: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  steering: 0,
  isBraking: false,
  taka: 0,
  passengers: 8,
  maxCapacity: 25,
  stopIndex: 0,
  stopDistance: 120,
  waitingPassengers: 6,
  isBoarding: false,
  helperDialogue: 'ওস্তাদ, বিসমিল্লাহ বইলা টান দেন! সামনে কাজীপাড়া স্টপেজ!',
  helperAlertLevel: 'normal',

  setSteering: (dir) => set({ steering: dir }),
  setBraking: (brake) => set({ isBraking: brake }),

  setHelperMsg: (msg, level = 'normal', audioKey) =>
    set((state) => {
      if (audioKey) {
        soundManager.playHelperVoice(audioKey, level);
      }
      if (state.helperDialogue === msg) return state;
      return { helperDialogue: msg, helperAlertLevel: level };
    }),

  triggerHorn: () => {
    soundManager.playSfx('hydraulic_horn');
    soundManager.playHelperVoice('horn_scold', 'warning');
    set({
      helperDialogue: 'পো-পো!! ওই মিয়া রাস্তার মাঝখানে রিকশা ঘুরান কেন?!',
      helperAlertLevel: 'warning',
    });
  },

  updateStopInfo: (distance, waiting, boarding) =>
    set({
      stopDistance: Math.max(0, Math.round(distance)),
      waitingPassengers: waiting,
      isBoarding: boarding,
    }),

  boardOnePassenger: () =>
    set((state) => ({
      passengers: state.passengers + 1,
      taka: state.taka + 25, // প্রতি যাত্রী ২৫ টাকা ভাড়া
      waitingPassengers: Math.max(0, state.waitingPassengers - 1),
    })),

  advanceToNextStop: () =>
    set((state) => {
      const nextIdx = (state.stopIndex + 1) % DHAKA_STOPS.length;
      // স্টপেজে কিছু যাত্রী নামবে, আবার নতুন স্টপেজে যাত্রী অপেক্ষা করবে
      const droppedOff = Math.floor(Math.random() * 4);
      return {
        stopIndex: nextIdx,
        passengers: Math.max(5, state.passengers - droppedOff),
        waitingPassengers: 5 + Math.floor(Math.random() * 5),
        isBoarding: false,
      };
    }),
}));

```

---

## ৩. `GameScene.tsx`-এ 3D বাস স্টপেজ ও যাত্রী তোলার লজিক যোগ করুন

এখন `src/components/GameScene.tsx` ফাইলটি আপডেট করুন। এতে রাস্তার বাম পাশে **বাস স্ট্যান্ড শেড**, **সবুজ ব্রেকিং জোন**, অপেক্ষমাণ **যাত্রীদের ভিড়**, এবং **লাল বাসের যাত্রী চুরি করার AI** যুক্ত করা হয়েছে:

```tsx
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore, DHAKA_STOPS } from '../store/useGameStore';
import { useLoadGLB } from '../utils/useLoadGLB';

const BUS_MODEL = require('../../assets/models/dhaka_bus.glb');
const HELPER_MODEL = require('../../assets/models/helper.glb');
const RICKSHAW_MODEL = require('../../assets/models/rickshaw.glb');

interface ObstacleData {
  id: number;
  type: 'rickshaw' | 'rival_bus';
  x: number;
  z: number;
  speed: number;
  color: string;
}

export const GameScene = () => {
  const busRef = useRef<THREE.Group>(null);
  const helperRef = useRef<THREE.Group>(null);
  const roadStripesRef = useRef<THREE.Group>(null);
  const stoppageGroupRef = useRef<THREE.Group>(null);

  const busScene = useLoadGLB(BUS_MODEL);
  const helperScene = useLoadGLB(HELPER_MODEL);
  const rickshawScene = useLoadGLB(RICKSHAW_MODEL);

  const playerBusClone = useMemo(
    () => (busScene ? busScene.clone(true) : null),
    [busScene]
  );

  const obstaclesRef = useRef<ObstacleData[]>([
    { id: 1, type: 'rickshaw', x: -2.2, z: -25, speed: 5, color: '#facc15' },
    { id: 2, type: 'rival_bus', x: 2.0, z: -35, speed: 11.5, color: '#ef4444' },
    { id: 3, type: 'rickshaw', x: 0, z: -60, speed: 4, color: '#22c55e' },
  ]);

  const obstacleClones = useMemo(() => {
    return obstaclesRef.current.map((obs) => {
      if (obs.type === 'rival_bus' && busScene) return busScene.clone(true);
      if (obs.type === 'rickshaw' && rickshawScene) return rickshawScene.clone(true);
      return null;
    });
  }, [busScene, rickshawScene]);

  const obstacleGroups = useRef<(THREE.Group | null)[]>([]);

  const {
    steering,
    isBraking,
    passengers,
    maxCapacity,
    stopIndex,
    waitingPassengers,
    helperAlertLevel,
    setHelperMsg,
    updateStopInfo,
    boardOnePassenger,
    advanceToNextStop,
  } = useGameStore();

  const currentSpeed = useRef(12);

  // বাস স্টপেজের স্টেট রেফারেন্স
  const stoppageZ = useRef(-130);
  const waitingCountRef = useRef(6);
  const boardingTimer = useRef(0);
  const rivalStoleThisStop = useRef(false);
  const playerStoppedAtThisStop = useRef(false);

  const stripePositions = useMemo(() => [-5, -15, -25, -35, -45, -55], []);

  useFrame((state, delta) => {
    if (!busRef.current) return;

    // ১. অতিরিক্ত যাত্রী তুললে বাস ভারী হবে এবং ব্রেক স্লো কাজ করবে (Overload Physics)
    const overloadFactor = passengers > maxCapacity ? 0.65 : 1.0;
    const targetSpeed = isBraking ? 0 : 16 * overloadFactor;
    currentSpeed.current = THREE.MathUtils.lerp(
      currentSpeed.current,
      targetSpeed,
      delta * (isBraking ? 5 : 2.5)
    );

    const nextX = busRef.current.position.x + steering * 7 * delta;
    busRef.current.position.x = THREE.MathUtils.clamp(nextX, -3.5, 3.5);

    // ২. বাসের সাসপেনশন (অতিরিক্ত যাত্রী উঠলে বাস বাম দিকে একটু কাত হয়ে থাকবে!)
    const overloadTilt = passengers > maxCapacity ? 0.06 : 0;
    const targetRoll = -steering * 0.12 + overloadTilt;
    const targetPitch = isBraking ? -0.09 : 0.02;
    busRef.current.rotation.z = THREE.MathUtils.lerp(busRef.current.rotation.z, targetRoll, delta * 8);
    busRef.current.rotation.x = THREE.MathUtils.lerp(busRef.current.rotation.x, targetPitch, delta * 8);

    if (helperRef.current) {
      const slapSpeed = helperAlertLevel === 'danger' ? 25 : 8;
      helperRef.current.rotation.y = Math.sin(state.clock.elapsedTime * slapSpeed) * 0.25;
    }

    // ৩. রাস্তার সাদা দাগ মুভমেন্ট
    if (roadStripesRef.current) {
      roadStripesRef.current.children.forEach((stripe) => {
        stripe.position.z += currentSpeed.current * delta;
        if (stripe.position.z > 10) stripe.position.z = -50;
      });
    }

    // ৪. বাস স্টপেজ মুভমেন্ট ও যাত্রী তোলার মেকানিক্স
    stoppageZ.current += currentSpeed.current * delta;
    if (stoppageGroupRef.current) {
      stoppageGroupRef.current.position.z = stoppageZ.current;
    }

    const distToStop = Math.abs(stoppageZ.current);
    const isInStopZone = stoppageZ.current > -7 && stoppageZ.current < 5;
    const isInLeftLane = busRef.current.position.x < -1.0;
    const isBusStopped = currentSpeed.current < 2.2;

    let isCurrentlyBoarding = false;

    // প্লেয়ার যদি স্টপেজের সবুজ জোনে বাম লেনে এসে ব্রেক করে থামে:
    if (isInStopZone && isInLeftLane && isBusStopped && waitingCountRef.current > 0) {
      isCurrentlyBoarding = true;
      playerStoppedAtThisStop.current = true;
      boardingTimer.current += delta;

      const currentStopName = DHAKA_STOPS[stopIndex];
      setHelperMsg(
        `এই ${currentStopName}! জলদি ওঠেন মামা, পেছনে পুরা ফাঁকা!`,
        'normal',
        'boarding_now'
      );

      // প্রতি ০.৪৫ সেকেন্ডে একজন করে যাত্রী বাসে উঠবে
      if (boardingTimer.current >= 0.45) {
        boardingTimer.current = 0;
        waitingCountRef.current -= 1;
        boardOnePassenger();
      }
    }

    // ৫. স্টপেজ পেছনে চলে গেলে পরবর্তী স্টপেজ স্পন করা
    if (stoppageZ.current > 14) {
      if (!playerStoppedAtThisStop.current && waitingCountRef.current > 0 && !rivalStoleThisStop.current) {
        // স্টপেজে না থেমে চলে গেলে হেল্পার চিল্লাবে
        setHelperMsg(
          'ওস্তাদ স্টপেজ ফালায়া কই যান?! ব্রেক ফেল করছেন নাকি?!',
          'danger',
          'missed_stoppage'
        );
      }

      stoppageZ.current = -140;
      waitingCountRef.current = 5 + Math.floor(Math.random() * 5);
      rivalStoleThisStop.current = false;
      playerStoppedAtThisStop.current = false;
      advanceToNextStop();
    }

    updateStopInfo(-stoppageZ.current, waitingCountRef.current, isCurrentlyBoarding);

    // ৬. ট্রাফিক ও প্রতিদ্বন্দ্বী লাল বাসের সাথে প্রতিযোগিতা
    let closestThreat: ObstacleData | null = null;
    let minDistanceZ = 999;

    obstaclesRef.current.forEach((obs, idx) => {
      const relativeSpeed = currentSpeed.current - obs.speed;
      obs.z += relativeSpeed * delta;

      // লাল বাস যদি প্লেয়ারের আগে স্টপেজে পৌঁছে যায়, তবে সে যাত্রী চুরি করে নেবে!
      if (
        obs.type === 'rival_bus' &&
        !rivalStoleThisStop.current &&
        stoppageZ.current > -25 &&
        stoppageZ.current < -2 &&
        obs.z < 0 && // লাল বাস প্লেয়ারের সামনে আছে
        Math.abs(obs.z - stoppageZ.current) < 6 &&
        waitingCountRef.current > 0
      ) {
        rivalStoleThisStop.current = true;
        waitingCountRef.current = Math.max(0, waitingCountRef.current - 4);
        setHelperMsg(
          'ধুরু ওস্তাদ! লাল বাসটা আগে গিয়া সব ক্ষ্যাপ মাইরা দিলো!',
          'danger',
          'rival_stole'
        );
      }

      if (obs.z > 12) {
        obs.z = -65 - Math.random() * 25;
        obs.x = (Math.floor(Math.random() * 3) - 1) * 2.3;
      } else if (obs.z < -90) {
        // প্লেয়ার ব্রেক করে দাঁড়ালে প্রতিদ্বন্দ্বী বাস যেন খুব বেশি দূরে না চলে যায়
        obs.z = -45;
      }

      const group = obstacleGroups.current[idx];
      if (group) {
        group.position.set(obs.x, 0, obs.z);
      }

      const distZ = Math.abs(obs.z - busRef.current!.position.z);
      if (obs.z < 2 && obs.z > -22 && distZ < minDistanceZ) {
        minDistanceZ = distZ;
        closestThreat = obs;
      }
    });

    // ৭. হেল্পারের ডায়লগ প্রায়োরিটি (স্টপেজ বনাম ট্রাফিক)
    if (isCurrentlyBoarding || rivalStoleThisStop.current) {
      return;
    }

    if (stoppageZ.current > -48 && stoppageZ.current < -6 && waitingCountRef.current > 0) {
      setHelperMsg(
        `ওস্তাদ সামনে ${DHAKA_STOPS[stopIndex]} স্টপেজ! বামে চাপায়া ব্রেক ধরেন!`,
        'warning',
        'stoppage_ahead'
      );
    } else if (closestThreat) {
      const threat = closestThreat as ObstacleData;
      const lateralDiff = threat.x - busRef.current.position.x;

      if (minDistanceZ < 6 && Math.abs(lateralDiff) < 1.6) {
        setHelperMsg(
          'ঠাস! ঠাস! ওস্তাদ ব্রেক ধরেন! রিকশা মাইরা দিলেন তো!',
          'danger',
          'brake_danger'
        );
      } else if (lateralDiff < -0.5) {
        setHelperMsg(
          threat.type === 'rickshaw'
            ? 'ওস্তাদ বামে রিকশা! ডাইনে চাপায়া টান দেন!'
            : 'ওস্তাদ বামে লাল বাস! ওরে সাইড দিয়েন না!',
          'warning',
          threat.type === 'rickshaw' ? 'bame_rickshaw' : 'bame_lal_bus'
        );
      } else if (lateralDiff > 0.5) {
        setHelperMsg(
          'ওস্তাদ ডাইনে গাড়ি! বামে জায়গা আছে, চাকা যায়!',
          'warning',
          'daine_gari'
        );
      } else {
        setHelperMsg(
          'ওস্তাদ সামনে জ্যাম! ডাইনে-বামে দেইখা ওভারটেক করেন!',
          'warning',
          'samne_jam'
        );
      }
    } else if (distToStop > 25) {
      setHelperMsg(
        'খালি গাড়ি! ভেতরে পুরা ফাঁকা! ওস্তাদ টান দেন!',
        'normal',
        'khali_gari'
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 20, 10]} intensity={1.4} />

      {/* রাস্তা */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -35]}>
        <planeGeometry args={[10, 120]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* ফুটপাত */}
      <mesh position={[-5.5, 0.2, -35]}>
        <boxGeometry args={[1, 0.4, 120]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[5.5, 0.2, -35]}>
        <boxGeometry args={[1, 0.4, 120]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      {/* রাস্তার সাদা দাগ */}
      <group ref={roadStripesRef}>
        {stripePositions.map((zPos, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, zPos]}>
            <planeGeometry args={[0.25, 4]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        ))}
      </group>

      {/* 3D বাস স্টপেজ শেড, সবুজ ব্রেকিং জোন ও অপেক্ষমাণ যাত্রী */}
      <group ref={stoppageGroupRef} position={[0, 0, -130]}>
        {/* রাস্তার ওপর সবুজ Braking Box (যেখানে বাস থামাতে হবে) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.6, 0.03, 0]}>
          <planeGeometry args={[3.2, 10]} />
          <meshStandardMaterial color="#22c55e" transparent opacity={0.45} />
        </mesh>

        {/* ফুটপাতের ওপর যাত্রী ছাউনি (Bus Stand Shed) */}
        <mesh position={[-5.8, 1.4, 0]}>
          <boxGeometry args={[1.2, 2.4, 5]} />
          <meshStandardMaterial color="#0284c7" />
        </mesh>
        <mesh position={[-5.4, 2.7, 0]}>
          <boxGeometry args={[2.2, 0.25, 5.4]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>

        {/* অপেক্ষমাণ যাত্রীদের ভিড় (যতজন বাকি আছে ততগুলো ক্যারেক্টার দেখাবে) */}
        {Array.from({ length: waitingPassengers }).map((_, idx) => (
          <mesh
            key={idx}
            position={[-4.6, 0.7, -2.5 + idx * 0.75]}
          >
            <capsuleGeometry args={[0.22, 0.7, 4, 8]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#f97316' : '#ec4899'}
            />
          </mesh>
        ))}
      </group>

      {/* প্লেয়ারের বাস ও হেল্পার */}
      <group ref={busRef} position={[0, 0, 0]}>
        {playerBusClone ? (
          <primitive
            object={playerBusClone}
            scale={[1, 1, 1]}
            rotation={[0, Math.PI, 0]}
          />
        ) : (
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[2.0, 2.0, 4.2]} />
            <meshStandardMaterial color="#16a34a" />
          </mesh>
        )}

        <group ref={helperRef} position={[-1.1, 0.3, 0.8]}>
          {helperScene ? (
            <primitive object={helperScene} scale={[0.8, 0.8, 0.8]} />
          ) : (
            <mesh position={[0, 0.5, 0]}>
              <boxGeometry args={[0.35, 1.1, 0.35]} />
              <meshStandardMaterial color="#38bdf8" />
            </mesh>
          )}
        </group>
      </group>

      {/* ট্রাফিক রিকশা ও প্রতিদ্বন্দ্বী বাস */}
      {obstaclesRef.current.map((obs, idx) => {
        const clonedModel = obstacleClones[idx];
        return (
          <group
            key={obs.id}
            ref={(el) => (obstacleGroups.current[idx] = el)}
            position={[obs.x, 0, obs.z]}
          >
            {clonedModel ? (
              <primitive
                object={clonedModel}
                scale={obs.type === 'rival_bus' ? [1, 1, 1] : [0.9, 0.9, 0.9]}
                rotation={[0, Math.PI, 0]}
              />
            ) : (
              <mesh position={[0, 0.6, 0]}>
                <boxGeometry
                  args={obs.type === 'rival_bus' ? [2.0, 2.0, 4.0] : [1.1, 1.2, 1.8]}
                />
                <meshStandardMaterial color={obs.color} />
              </mesh>
            )}
          </group>
        );
      })}
    </>
  );
};

```

---

## ৪. `App.tsx`-এর HUD-এ স্টপেজ রাডার ও যাত্রী কাউন্টার যুক্ত করুন

`App.tsx`-এর `topHud` অংশটুকু আপডেট করুন যাতে স্ক্রিনের উপরে পরবর্তী স্টপেজের দূরত্ব, অপেক্ষমাণ যাত্রী এবং বাসের ভেতরের অবস্থা (যেমন: **"বাদুড়ঝোলা অবস্থা!"**) দেখা যায়:

```tsx
// App.tsx এ useGameStore এর সাথে DHAKA_STOPS ইম্পোর্ট করুন:
import { useGameStore, DHAKA_STOPS } from './src/store/useGameStore';

// App() এর ভেতরে স্টেটগুলো নিন:
const {
  taka,
  passengers,
  maxCapacity,
  stopIndex,
  stopDistance,
  waitingPassengers,
  isBoarding,
  helperDialogue,
  helperAlertLevel,
  setSteering,
  setBraking,
  triggerHorn,
} = useGameStore();

const nextStopName = DHAKA_STOPS[stopIndex];
const isOverloaded = passengers > maxCapacity;

```

আর `App.tsx`-এর `<View style="{styles.topHud}">` ব্লকটির জায়গায় নিচের কোডটি বসান:

```tsx
      {/* Top HUD: স্টপেজ রাডার, যাত্রী সংখ্যা ও আয়ের টাকা */}
      <View style={styles.topHud}>
        <View style={styles.badge}>
          <Text style={styles.titleText}>
            📍 পরবর্তী স্টপেজ: {nextStopName} ({stopDistance}m)
          </Text>
          <Text style={styles.subText}>
            {isBoarding
              ? `🟢 যাত্রী উঠছে... (বাকি ${waitingPassengers} জন)`
              : `অপেক্ষমাণ যাত্রী: ${waitingPassengers} জন | বাম লেনে ব্রেক করুন`}
          </Text>
        </View>

        <View style={styles.statsColumn}>
          <View style={styles.takaBox}>
            <Text style={styles.takaText}>৳ {taka}</Text>
          </View>
          <View
            style={[
              styles.passengerBox,
              isOverloaded && { backgroundColor: '#dc2626' },
            ]}
          >
            <Text style={styles.passengerText}>
              👥 {passengers}/{maxCapacity} {isOverloaded ? '(বাদুড়ঝোলা!)' : ''}
            </Text>
          </View>
        </View>
      </View>

```

এবং `styles`-এর ভেতরে এই নতুন স্টাইল তিনটি যোগ করে দিন:

```tsx
  statsColumn: {
    alignItems: 'flex-end',
    gap: 6,
  },
  passengerBox: {
    backgroundColor: '#0284c7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  passengerText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },

```

---

## গেমপ্লেতে এখন যা ঘটবে

* **সবুজ ব্রেকিং জোন:** প্রতি ১৪০ মিটার পরপর রাস্তার বাম পাশে একটি নীল-হলুদ বাস স্ট্যান্ড এবং রাস্তার ওপর সবুজ রঙের ব্রেকিং জোন আসবে।
* **ব্রেকিং চ্যালেঞ্জ:** প্লেয়ারকে `⬅️ বামে` চেপে বাম লেনে গিয়ে সঠিক সময়ে `🛑 ব্রেক` চেপে ধরতে হবে। বাস থামলেই ফুটপাত থেকে যাত্রীরা এক এক করে কমে বাসে উঠবে এবং প্রতি যাত্রীর জন্য **২৫ টাকা** করে জমা হবে।
* **বাদুড়ঝোলা ফিজিক্স:** বাসে ২৫ জনের বেশি যাত্রী উঠলেই স্ট্যাটাসে `(বাদুড়ঝোলা!)` লেখা আসবে এবং বাস সত্যি সত্যিই বাম দিকে একটু কাত হয়ে চলবে!



বাসে যাত্রী ওঠার পর **“মামা স্টুডেন্ট, হাফ ভাড়া লন!”** কিংবা **“২০ টাকার ভাড়ায় ১০০০ টাকার নোট দিছে!”**—এই দেশি ক্যাচালগুলো গেমে যোগ করলে প্লেয়ারকে প্রতি মুহূর্তে **টাকা বনাম সময়ের (Taka vs. Speed)** সিদ্ধান্ত নিতে হবে।

তুমি যদি বেশি টাকার লোভে যাত্রীর সাথে তর্ক করো, তবে **বাস ৫ সেকেন্ড স্লো হয়ে যাবে** এবং পেছনের লাল বাস তোমাকে ওভারটেক করে পরের স্টপেজের সব যাত্রী চুরি করে নিয়ে যাবে!

নিচে ৪টি ধাপে এই **Bargaining Mini-Event Modal** যোগ করার সম্পূর্ণ কোড দেওয়া হলো:

---

### ১. `soundManager.ts`-এ ক্যাচালের ভয়েস কী (Voice Keys) যোগ করুন

`src/utils/soundManager.ts` ফাইলে ক্যাচাল শুরু হওয়া এবং তর্ক করার ২টি নতুন অডিও কী যুক্ত করুন:

```typescript
// src/utils/soundManager.ts এর VoiceKey টাইপ এবং VOICE_FILES-এ এই ২টি লাইন যোগ করুন:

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
  | 'kachal_alert'   // "ওস্তাদ! পেছনে ভাড়া নিয়া যাত্রীগো লগে গ্যাঞ্জাম লাগছে!"
  | 'kachal_argue';  // "ওই মিয়া! আইডি কার্ড ছাড়া কিসের স্টুডেন্ট?! পুরা ভাড়া দেন!"

// VOICE_FILES অবজেক্টের ভেতরে যোগ করুন:
  kachal_alert: require('../../assets/audio/kachal_alert.mp3'),
  kachal_argue: require('../../assets/audio/kachal_argue.mp3'),

```

---

### ২. `useGameStore.ts`-এ ক্যাচাল ইভেন্ট ও পেনাল্টি লজিক যুক্ত করুন

`src/store/useGameStore.ts` ফাইলটি নিচের কোড দিয়ে আপডেট করুন। এখানে ৩টি মজার দেশি ক্যাচাল সিনারিও এবং তর্ক করার কারণে বাস স্লো হয়ে যাওয়ার টাইমার (`kachalPenaltyTimer`) যোগ করা হয়েছে:

```typescript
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
    complaint: '“মামা আমি স্টুডেন্ট, হাফ ভাড়া লন! আইডি কার্ড বাসায় ভুইলা রাইখা আসছি!”',
    optionAText: 'হাফ ভাড়া নিন (+১০৳, দ্রুত যান)',
    optionATaka: 10,
    optionBText: 'তর্ক করুন (+৩০৳, ৫ সে. বাস স্লো)',
    optionBTaka: 30,
    optionBPenaltySec: 5,
    helperReplyA: 'আচ্ছা যান মিয়া! কালকে থেইকা আইডি কার্ড গলায় ঝুলায়া আনবেন!',
    helperReplyB: 'আইডি কার্ড ছাড়া কিসের স্টুডেন্ট?! ওস্তাদ গাড়ি স্লো করেন, ভাড়া আদায় করতাছি!',
  },
  {
    id: 'bhangti_nai',
    passengerType: '🧔 মুরুব্বি যাত্রী',
    complaint: '“ভাতিজা, ২৫ টাকার ভাড়ায় ১০০০ টাকার কড়কড়ে নোট দিছি! ভাঙতি দাও!”',
    optionAText: 'ভাড়া মাফ করুন (০৳, সময় বাঁচান)',
    optionATaka: 0,
    optionBText: 'ভাঙতি খুঁজুন (+৪০৳, ৪ সে. বাস স্লো)',
    optionBTaka: 40,
    optionBPenaltySec: 4,
    helperReplyA: 'সাত সকালে ১০০০ টাকার নোট! যান চাচা, আজকে ফ্রি চড়েন!',
    helperReplyB: 'ওস্তাদ আস্তে টানেন! সারা বাসের মানুষের পকেট খুঁইজা ১০০০ টাকার ভাঙতি মিলাইতাছি!',
  },
  {
    id: 'rumal_seat',
    passengerType: '😠 দুই ক্ষ্যাপা যাত্রী',
    complaint: '“জানালা দিয়া রুমাল ফালায়া সিট ধরছি আমি, আর উনি আইসা বইসা পড়ছে!”',
    optionAText: 'ধমক দিয়ে বসান (+১৫৳, দ্রুত যান)',
    optionATaka: 15,
    optionBText: 'দুইজনের ভাড়াই ডাবল (+৫০৳, ৬ সে. স্লো)',
    optionBTaka: 50,
    optionBPenaltySec: 6,
    helperReplyA: 'এই মিয়া চুপচাপ চাপায়া বসেন! রুমালের কোনো সিট নাই!',
    helperReplyB: 'ওস্তাদ ব্রেক ধরেন! দুইজনরে এক সিটে বসায়া ডাবল ভাড়া কাটতাছি!',
  },
];

interface GameState {
  steering: number;
  isBraking: boolean;
  taka: number;
  passengers: number;
  maxCapacity: number;
  stopIndex: number;
  stopDistance: number;
  waitingPassengers: number;
  isBoarding: boolean;
  activeKachal: KachalEvent | null;
  kachalPenaltyTimer: number;
  helperDialogue: string;
  helperAlertLevel: 'normal' | 'warning' | 'danger';
  setSteering: (dir: number) => void;
  setBraking: (brake: boolean) => void;
  setHelperMsg: (
    msg: string,
    level?: 'normal' | 'warning' | 'danger',
    audioKey?: VoiceKey
  ) => void;
  triggerHorn: () => void;
  updateStopInfo: (distance: number, waiting: number, boarding: boolean) => void;
  boardOnePassenger: () => void;
  advanceToNextStop: () => void;
  resolveKachal: (choice: 'A' | 'B') => void;
  tickKachalPenalty: (delta: number) => void;
}

export const useGameStore = create<GameState>((set) => ({
  steering: 0,
  isBraking: false,
  taka: 0,
  passengers: 8,
  maxCapacity: 25,
  stopIndex: 0,
  stopDistance: 120,
  waitingPassengers: 6,
  isBoarding: false,
  activeKachal: null,
  kachalPenaltyTimer: 0,
  helperDialogue: 'ওস্তাদ, বিসমিল্লাহ বইলা টান দেন! সামনে কাজীপাড়া স্টপেজ!',
  helperAlertLevel: 'normal',

  setSteering: (dir) => set({ steering: dir }),
  setBraking: (brake) => set({ isBraking: brake }),

  setHelperMsg: (msg, level = 'normal', audioKey) =>
    set((state) => {
      if (audioKey) {
        soundManager.playHelperVoice(audioKey, level);
      }
      if (state.helperDialogue === msg) return state;
      return { helperDialogue: msg, helperAlertLevel: level };
    }),

  triggerHorn: () => {
    soundManager.playSfx('hydraulic_horn');
    soundManager.playHelperVoice('horn_scold', 'warning');
    set({
      helperDialogue: 'পো-পো!! ওই মিয়া রাস্তার মাঝখানে রিকশা ঘুরান কেন?!',
      helperAlertLevel: 'warning',
    });
  },

  updateStopInfo: (distance, waiting, boarding) =>
    set({
      stopDistance: Math.max(0, Math.round(distance)),
      waitingPassengers: waiting,
      isBoarding: boarding,
    }),

  boardOnePassenger: () =>
    set((state) => {
      const nextWaiting = Math.max(0, state.waitingPassengers - 1);
      let triggeredKachal = state.activeKachal;

      // শেষ যাত্রী ওঠার সময় বা ৩০% চান্সে হঠাৎ ভাড়া নিয়ে ক্যাচাল পপ-আপ আসবে!
      if (!state.activeKachal && state.kachalPenaltyTimer <= 0 && (nextWaiting === 1 || Math.random() < 0.25)) {
        const randomIndex = Math.floor(Math.random() * KACHAL_SCENARIOS.length);
        triggeredKachal = KACHAL_SCENARIOS[randomIndex];
        soundManager.playHelperVoice('kachal_alert', 'warning');
      }

      return {
        passengers: state.passengers + 1,
        taka: state.taka + 25,
        waitingPassengers: nextWaiting,
        activeKachal: triggeredKachal,
      };
    }),

  advanceToNextStop: () =>
    set((state) => {
      const nextIdx = (state.stopIndex + 1) % DHAKA_STOPS.length;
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
        return {
          taka: state.taka + kachal.optionATaka,
          helperDialogue: kachal.helperReplyA,
          helperAlertLevel: 'normal',
          activeKachal: null,
        };
      } else {
        // তর্ক করলে টাকা বেশি, কিন্তু নির্দিষ্ট সেকেন্ডের জন্য বাস স্লো হয়ে যাবে!
        soundManager.playHelperVoice('kachal_argue', 'danger');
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
}));

```

---

### ৩. ক্যাচাল পপ-আপ UI তৈরি করুন (`src/ui/BargainModal.tsx`)

`src/ui/BargainModal.tsx` নামে একটি নতুন ফাইল তৈরি করুন। এটি স্ক্রিনের মাঝখানে কমিক স্টাইলে ভেসে উঠবে এবং প্লেয়ারকে দ্রুত সিদ্ধান্ত নিতে বলবে:

```tsx
import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/useGameStore';

export const BargainModal = () => {
  const { activeKachal, resolveKachal } = useGameStore();

  if (!activeKachal) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <View style={styles.headerBadge}>
          <Text style={styles.headerText}>🔥 বাসের ভেতর ক্যাচাল! 🔥</Text>
        </View>

        <Text style={styles.passengerTitle}>{activeKachal.passengerType}</Text>
        <Text style={styles.complaintText}>{activeKachal.complaint}</Text>

        <View style={styles.btnColumn}>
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
    top: 195,
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 50,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: 'rgba(15, 23, 42, 0.96)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 3,
    borderColor: '#facc15',
    elevation: 10,
  },
  headerBadge: {
    backgroundColor: '#dc2626',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  headerText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  passengerTitle: {
    color: '#facc15',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  complaintText: {
    color: '#f8fafc',
    fontSize: 15,
    fontStyle: 'italic',
    marginBottom: 14,
    lineHeight: 22,
  },
  btnColumn: {
    gap: 10,
  },
  choiceBtn: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: 'center',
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
    fontSize: 14,
    fontWeight: 'bold',
  },
});

```

---

### ৪. `GameScene.tsx` এবং `App.tsx`-এ ইন্টিগ্রেট করুন

#### ক. `src/components/GameScene.tsx`-এ স্পিড পেনাল্টি যুক্ত করুন

`GameScene.tsx`-এর ভেতরে `useGameStore()` থেকে `kachalPenaltyTimer` এবং `tickKachalPenalty` নিন:

```tsx
  const {
    steering,
    isBraking,
    passengers,
    maxCapacity,
    stopIndex,
    waitingPassengers,
    kachalPenaltyTimer, // নতুন স্টেট
    helperAlertLevel,
    setHelperMsg,
    updateStopInfo,
    boardOnePassenger,
    advanceToNextStop,
    tickKachalPenalty, // নতুন অ্যাকশন
  } = useGameStore();

```

এরপর `useFrame`-এর একদম শুরুতে (১ নম্বর ধাপে) ক্যাচাল টাইমার এবং স্লো স্পিডের লজিকটি বসান:

```tsx
  useFrame((state, delta) => {
    if (!busRef.current) return;

    // ক্যাচাল চললে টাইমার কমানো হবে
    if (kachalPenaltyTimer > 0) {
      tickKachalPenalty(delta);
    }

    // ১. ক্যাচাল পেনাল্টি ও ওভারলোড ফিজিক্স (তর্ক চললে বাসের স্পিড ১৬ থেকে কমে ৬ হয়ে যাবে!)
    const overloadFactor = passengers > maxCapacity ? 0.65 : 1.0;
    const baseMaxSpeed = kachalPenaltyTimer > 0 ? 6 : 16 * overloadFactor;
    const targetSpeed = isBraking ? 0 : baseMaxSpeed;

    currentSpeed.current = THREE.MathUtils.lerp(
      currentSpeed.current,
      targetSpeed,
      delta * (isBraking ? 5 : 2.5)
    );

```

আর `useFrame`-এর ৭ নম্বর ধাপে (`if (isCurrentlyBoarding || rivalStoleThisStop.current) return;` লাইনের ঠিক নিচে) এই লাইনটি যোগ করুন যাতে ক্যাচালের ডায়লগ চলাকালীন অন্য সাধারণ ডায়লগ ওভাররাইট না করে:

```tsx
    if (kachalPenaltyTimer > 0) return;

```

#### খ. `App.tsx`-এ `<BargainModal/>` বসান

`App.tsx`-এর উপরে `BargainModal` ইম্পোর্ট করুন এবং রিটার্ন ভিউয়ের ভেতর যোগ করে দিন:

```tsx
// App.tsx এর উপরে ইম্পোর্ট করুন:
import { BargainModal } from './src/ui/BargainModal';

// App() কম্পোনেন্টের ভেতরে Helper Dialogue Banner এর ঠিক নিচে বসান:
<BargainModal />

```

চালাকি করে `App.tsx`-এর কীবোর্ড কন্ট্রোলেও শর্টকাট দিতে পারেন: পিসিতে খেলার সময় কীবোর্ডের `1` চাপলে `resolveKachal('A')` এবং `2` চাপলে `resolveKachal('B')` কাজ করবে!

পরের ধাপে কি আমরা **রিকশা বা লাল বাসের সাথে ধাক্কা লাগলে (Collision) ক্যামেরা শেক ও ট্রাফিক পুলিশের জরিমানা (Case/Fine)** করার মেকানিক্স যোগ করবো, নাকি রাস্তার দুই পাশে **মেট্রোরেলের পিলার ও ফানি দেয়াল পোস্টার** বসাবো?


চমৎকার! তাহলে চলুন গেমটিকে আরও রিয়েলিস্টিক এবং রোমাঞ্চকর করার জন্য **ক্যাশ-আউট ফাইন (ট্রাফিক সার্জেন্টের মামলা)** এবং **কোলেশন ফিজিক্স (গাড়ি বা রিকশায় ধাক্কা লাগলে জরিমানা)** যোগ করে ফেলি।

ঢাকার রাস্তায় চলবেন আর সার্জেন্টের হাত থেকে বাঁচবেন না, তা তো হতেই পারে না!

---

### ১. `soundManager.ts`-এ মামলার অডিও কী (Voice Keys) যোগ করুন

`src/utils/soundManager.ts` ফাইলে ট্রাফিক সার্জেন্টের মামলা এবং ধাক্কা লাগার অডিও কীগুলো যুক্ত করুন:

```typescript
// src/utils/soundManager.ts এর VoiceKey টাইপ এবং VOICE_FILES-এ এই ৩টি লাইন যোগ করুন:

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
  | 'police_fine'    // "ওস্তাদ সামনে সার্জেন্ট! কেস দিয়া দিছে, ৫০০ টাকা জরিমানা!"
  | 'rickshaw_hit';  // "ওই মিয়া! রিকশায় গুঁতা মারলেন কেন?! লুঙ্গি খুইলা ফেলব!"

// VOICE_FILES অবজেক্টের ভেতরে যোগ করুন:
  police_fine: require('../../assets/audio/police_fine.mp3'),
  rickshaw_hit: require('../../assets/audio/rickshaw_hit.mp3'),

```

---

### ২. `useGameStore.ts`-এ ফাইন এবং লাইফ/হেলথ স্টেট যোগ করুন

`src/store/useGameStore.ts` ফাইলে প্লেয়ারের **Health / Bus Damage** এবং ট্রাফিক সার্জেন্টের কেস খাওয়ার মেকানিক্স যুক্ত করুন:

```typescript
// useGameStore.ts এর interface GameState-এ এই প্রপার্টিগুলো যোগ করুন:
  busHealth: number; // ১০০ থেকে কমবে
  isPoliceCheckpoint: boolean;

// actions-এ নতুন ফাংশন যোগ করুন:
  hitObstacle: (penaltyTaka: number, damage: number, msg: string, audioKey: VoiceKey) => void;
  repairBus: () => void;

// create-এর ভেতরে ইনিশিয়াল ভ্যালু দিন:
  busHealth: 100,
  isPoliceCheckpoint: false,

// ফাংশনগুলোর লজিক:
  hitObstacle: (penaltyTaka, damage, msg, audioKey) =>
    set((state) => {
      soundManager.playHelperVoice(audioKey, 'danger');
      const nextHealth = Math.max(0, state.busHealth - damage);
      return {
        taka: Math.max(0, state.taka - penaltyTaka),
        busHealth: nextHealth,
        helperDialogue: msg,
        helperAlertLevel: 'danger',
      };
    }),

  repairBus: () => set({ busHealth: 100 }),

```

---

### ৩. `GameScene.tsx`-এ রিয়াল-টাইম কলিশন ডিটেকশন (Collision Detection) যোগ করুন

এখন `src/components/GameScene.tsx` ফাইলে গাড়ির দূরত্ব হিসাব করে ধাক্কা লাগলে (Collision) টাকা কেটে নেওয়া এবং হেল্পারের চিল্লাপাল্লার কোডটি যুক্ত করুন।

বাসের সামনে রিকশা বা লাল বাসের দূরত্ব যদি ১.৫ মিটারের কম হয়, তবে কোলিশন ট্রিগার হবে:

```tsx
// useGameStore থেকে hitObstacle নিয়ে নিন:
const {
  steering,
  isBraking,
  passengers,
  maxCapacity,
  stopIndex,
  waitingPassengers,
  kachalPenaltyTimer,
  helperAlertLevel,
  setHelperMsg,
  updateStopInfo,
  boardOnePassenger,
  advanceToNextStop,
  tickKachalPenalty,
  hitObstacle, // নতুন অ্যাকশন
} = useGameStore();

// useFrame লজিকের ভেতরে (ট্রাফিক চেক লুপের মাঝে) কোলিশন চেক বসান:
    obstaclesRef.current.forEach((obs, idx) => {
      const relativeSpeed = currentSpeed.current - obs.speed;
      obs.z += relativeSpeed * delta;

      // --- কোলিশন ডিটেকশন (Collision Check) ---
      const distZ = Math.abs(obs.z - busRef.current!.position.z);
      const distX = Math.abs(obs.x - busRef.current!.position.x);

      // যদি বাস খুব কাছাকাছি চলে আসে এবং ধাক্কা লাগে
      if (distZ < 2.2 && distX < 1.4 && obs.z < 2 && obs.z > -2) {
        if (obs.type === 'rickshaw') {
          hitObstacle(
            150, // ১৫০ টাকা জরিমানা
            15,  // ১৫% হেলথ কমবে
            'ওই মিয়া রিকশায় গুঁতা মারলেন কেন?! রিকশাওয়ালা তো চড়াও হইছে!',
            'rickshaw_hit'
          );
        } else {
          hitObstacle(
            300, // লাল বাসে লাগলে ৩০০ টাকা জরিমানা
            25,  // ২৫% হেলথ কমবে
            'ওস্তাদ লাল বাসের সাথে কাইন্দা দিলেন! সার্জেন্টে কেস দিয়া দিবো!',
            'police_fine'
          );
        }
        // ধাক্কা লাগার পর গাড়িটা একটু দূরে সরিয়ে দেওয়া যাতে ডাবল ট্রিগার না হয়
        obs.z -= 8;
      }
      // ----------------------------------------

```

---

### ৪. `App.tsx`-এ বাসের হেলথ বার (Health Bar) ও জরিমানা অ্যালার্ট যুক্ত করুন

`App.tsx`-এর টপ HUD অংশে বাসের লাইফ বা হেলথ বার (`busHealth`) দেখিয়ে দিন:

```tsx
// App() এর ভেতরে busHealth নিন:
const { taka, busHealth, passengers, maxCapacity, ... } = useGameStore();

// topHud এর নিচে বা হেল্পার ব্যানারের পাশে হেলথ বার বসাতে পারেন:
<View style={styles.healthContainer}>
  <Text style={styles.healthLabel}>বাসের ফিটনেস: {busHealth}%</Text>
  <View style={styles.healthBarBg}>
    <View style={[styles.healthBarFill, { width: `${busHealth}%`, backgroundColor: busHealth > 50 ? '#22c55e' : '#dc2626' }]} />
  </View>
</View>

```

আর স্টাইলশিটে যোগ করুন:

```typescript
  healthContainer: {
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 6,
  },
  healthLabel: {
    color: '#cbd5e1',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  healthBarBg: {
    width: 130,
    height: 8,
    backgroundColor: '#334155',
    borderRadius: 4,
    overflow: 'hidden',
  },
  healthBarFill: {
    height: '100%',
  },

```

---

---

ঢাকার আসল রাস্তার পরিবেশ আনতে রাস্তার মাঝখানে বিশাল **মেট্রোরেল পিলার**, রাস্তার পাশে গরম চা-সিগারেটের **টং দোকান**, এবং টিনের দেয়ালে সাঁটানো **মজার সব ভাইরাল পোস্টার** না থাকলে ফিলটাই জমে না!

Three.js-এর `instancedMesh` অথবা ডাইনামিক পজিশনিং লুপ ব্যবহার করে খুব সহজেই এগুলো রেন্ডার করা যায়, যাতে মোবাইলে গেমটি ল্যাগ না করে (60 FPS স্মুথ থাকে)।

নিচে `GameScene.tsx`-এ এই ৩টি চমৎকার দেশি এলিমেন্ট যুক্ত করার সম্পূর্ণ কোড দেওয়া হলো:

---

### ১. `GameScene.tsx`-এ মেট্রোরেল পিলার, টং দোকান ও পোস্টার যুক্ত করা

`src/components/GameScene.tsx` ফাইলে এই লজিকগুলো যুক্ত করে দিন। রাস্তা যত সামনে এগোবে, পিলার এবং টং দোকানগুলো লুপ হয়ে আবার পেছনে ফিরে আসবে (**Infinite Repeating World**):

```tsx
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore, DHAKA_STOPS } from '../store/useGameStore';
import { useLoadGLB } from '../utils/useLoadGLB';

const BUS_MODEL = require('../../assets/models/dhaka_bus.glb');
const HELPER_MODEL = require('../../assets/models/helper.glb');
const RICKSHAW_MODEL = require('../../assets/models/rickshaw.glb');

interface ObstacleData {
  id: number;
  type: 'rickshaw' | 'rival_bus';
  x: number;
  z: number;
  speed: number;
  color: string;
}

export const GameScene = () => {
  const busRef = useRef<THREE.Group>(null);
  const helperRef = useRef<THREE.Group>(null);
  const roadStripesRef = useRef<THREE.Group>(null);
  const stoppageGroupRef = useRef<THREE.Group>(null);
  const environmentGroupRef = useRef<THREE.Group>(null);

  const busScene = useLoadGLB(BUS_MODEL);
  const helperScene = useLoadGLB(HELPER_MODEL);
  const rickshawScene = useLoadGLB(RICKSHAW_MODEL);

  const playerBusClone = useMemo(
    () => (busScene ? busScene.clone(true) : null),
    [busScene]
  );

  const obstaclesRef = useRef<ObstacleData[]>([
    { id: 1, type: 'rickshaw', x: -2.2, z: -25, speed: 5, color: '#facc15' },
    { id: 2, type: 'rival_bus', x: 2.0, z: -35, speed: 11.5, color: '#ef4444' },
    { id: 3, type: 'rickshaw', x: 0, z: -60, speed: 4, color: '#22c55e' },
  ]);

  const obstacleClones = useMemo(() => {
    return obstaclesRef.current.map((obs) => {
      if (obs.type === 'rival_bus' && busScene) return busScene.clone(true);
      if (obs.type === 'rickshaw' && rickshawScene) return rickshawScene.clone(true);
      return null;
    });
  }, [busScene, rickshawScene]);

  const obstacleGroups = useRef<(THREE.Group | null)[]>([]);

  const {
    steering,
    isBraking,
    passengers,
    maxCapacity,
    stopIndex,
    waitingPassengers,
    kachalPenaltyTimer,
    helperAlertLevel,
    setHelperMsg,
    updateStopInfo,
    boardOnePassenger,
    advanceToNextStop,
    tickKachalPenalty,
    hitObstacle,
  } = useGameStore();

  const currentSpeed = useRef(12);

  // স্টপেজ এবং এনভায়রনমেন্ট Z-অ্যাক্সিস পজিশন
  const stoppageZ = useRef(-130);
  const waitingCountRef = useRef(6);
  const boardingTimer = useRef(0);
  const rivalStoleThisStop = useRef(false);
  const playerStoppedAtThisStop = useRef(false);

  const stripePositions = useMemo(() => [-5, -15, -25, -35, -45, -55], []);

  // মেট্রোরেল পিলার এবং টং দোকানের প্রি-ডিফাইন্ড পজিশন (-10 থেকে -150 পর্যন্ত)
  const landmarkPositions = useMemo(() => [-15, -45, -75, -105, -135], []);
  const pillarOffsets = useRef<number[]>([...landmarkPositions]);
  const tongOffsets = useRef<number[]>([-30, -90, -150]);

  useFrame((state, delta) => {
    if (!busRef.current) return;

    if (kachalPenaltyTimer > 0) {
      tickKachalPenalty(delta);
    }

    const overloadFactor = passengers > maxCapacity ? 0.65 : 1.0;
    const baseMaxSpeed = kachalPenaltyTimer > 0 ? 6 : 16 * overloadFactor;
    const targetSpeed = isBraking ? 0 : baseMaxSpeed;

    currentSpeed.current = THREE.MathUtils.lerp(
      currentSpeed.current,
      targetSpeed,
      delta * (isBraking ? 5 : 2.5)
    );

    const nextX = busRef.current.position.x + steering * 7 * delta;
    busRef.current.position.x = THREE.MathUtils.clamp(nextX, -3.5, 3.5);

    const overloadTilt = passengers > maxCapacity ? 0.06 : 0;
    const targetRoll = -steering * 0.12 + overloadTilt;
    const targetPitch = isBraking ? -0.09 : 0.02;
    busRef.current.rotation.z = THREE.MathUtils.lerp(busRef.current.rotation.z, targetRoll, delta * 8);
    busRef.current.rotation.x = THREE.MathUtils.lerp(busRef.current.rotation.x, targetPitch, delta * 8);

    if (helperRef.current) {
      const slapSpeed = helperAlertLevel === 'danger' ? 25 : 8;
      helperRef.current.rotation.y = Math.sin(state.clock.elapsedTime * slapSpeed) * 0.25;
    }

    // রাস্তার সাদা দাগ মুভমেন্ট
    if (roadStripesRef.current) {
      roadStripesRef.current.children.forEach((stripe) => {
        stripe.position.z += currentSpeed.current * delta;
        if (stripe.position.z > 10) stripe.position.z = -50;
      });
    }

    // মেট্রোরেল পিলারগুলো সামনে থেকে পেছনে লুপ করানো (Infinite Loop)
    pillarOffsets.current = pillarOffsets.current.map((z) => {
      let newZ = z + currentSpeed.current * delta;
      if (newZ > 12) newZ = -140; // স্ক্রিন পার হলে আবার পেছনে চলে যাবে
      return newZ;
    });

    tongOffsets.current = tongOffsets.current.map((z) => {
      let newZ = z + currentSpeed.current * delta;
      if (newZ > 12) newZ = -160;
      return newZ;
    });

    // বাস স্টপেজ মুভমেন্ট
    stoppageZ.current += currentSpeed.current * delta;
    if (stoppageGroupRef.current) {
      stoppageGroupRef.current.position.z = stoppageZ.current;
    }

    const distToStop = Math.abs(stoppageZ.current);
    const isInStopZone = stoppageZ.current > -7 && stoppageZ.current < 5;
    const isInLeftLane = busRef.current.position.x < -1.0;
    const isBusStopped = currentSpeed.current < 2.2;

    let isCurrentlyBoarding = false;

    if (isInStopZone && isInLeftLane && isBusStopped && waitingCountRef.current > 0) {
      isCurrentlyBoarding = true;
      playerStoppedAtThisStop.current = true;
      boardingTimer.current += delta;

      const currentStopName = DHAKA_STOPS[stopIndex];
      setHelperMsg(
        `এই ${currentStopName}! জলদি ওঠেন মামা, পেছনে পুরা ফাঁকা!`,
        'normal',
        'boarding_now'
      );

      if (boardingTimer.current >= 0.45) {
        boardingTimer.current = 0;
        waitingCountRef.current -= 1;
        boardOnePassenger();
      }
    }

    if (stoppageZ.current > 14) {
      if (!playerStoppedAtThisStop.current && waitingCountRef.current > 0 && !rivalStoleThisStop.current) {
        setHelperMsg(
          'ওস্তাদ স্টপেজ ফালায়া কই যান?! ব্রেক ফেল করছেন নাকি?!',
          'danger',
          'missed_stoppage'
        );
      }

      stoppageZ.current = -140;
      waitingCountRef.current = 5 + Math.floor(Math.random() * 5);
      rivalStoleThisStop.current = false;
      playerStoppedAtThisStop.current = false;
      advanceToNextStop();
    }

    updateStopInfo(-stoppageZ.current, waitingCountRef.current, isCurrentlyBoarding);

    // ট্রাফিক ও কোলিশন লজিক
    let closestThreat: ObstacleData | null = null;
    let minDistanceZ = 999;

    obstaclesRef.current.forEach((obs, idx) => {
      const relativeSpeed = currentSpeed.current - obs.speed;
      obs.z += relativeSpeed * delta;

      const distZ = Math.abs(obs.z - busRef.current!.position.z);
      const distX = Math.abs(obs.x - busRef.current!.position.x);

      if (distZ < 2.2 && distX < 1.4 && obs.z < 2 && obs.z > -2) {
        if (obs.type === 'rickshaw') {
          hitObstacle(150, 15, 'ওই মিয়া রিকশায় গুঁতা মারলেন কেন?! রিকশাওয়ালা চড়াও হইছে!', 'rickshaw_hit');
        } else {
          hitObstacle(300, 25, 'ওস্তাদ লাল বাসের সাথে কাইন্দা দিলেন! সার্জেন্টে কেস দিয়া দিবো!', 'police_fine');
        }
        obs.z -= 8;
      }

      if (
        obs.type === 'rival_bus' &&
        !rivalStoleThisStop.current &&
        stoppageZ.current > -25 &&
        stoppageZ.current < -2 &&
        obs.z < 0 &&
        Math.abs(obs.z - stoppageZ.current) < 6 &&
        waitingCountRef.current > 0
      ) {
        rivalStoleThisStop.current = true;
        waitingCountRef.current = Math.max(0, waitingCountRef.current - 4);
        setHelperMsg(
          'ধুরু ওস্তাদ! লাল বাসটা আগে গিয়া সব ক্ষ্যাপ মাইরা দিলো!',
          'danger',
          'rival_stole'
        );
      }

      if (obs.z > 12) {
        obs.z = -65 - Math.random() * 25;
        obs.x = (Math.floor(Math.random() * 3) - 1) * 2.3;
      } else if (obs.z < -90) {
        obs.z = -45;
      }

      const group = obstacleGroups.current[idx];
      if (group) {
        group.position.set(obs.x, 0, obs.z);
      }

      if (obs.z < 2 && obs.z > -22 && distZ < minDistanceZ) {
        minDistanceZ = distZ;
        closestThreat = obs;
      }
    });

    if (isCurrentlyBoarding || rivalStoleThisStop.current || kachalPenaltyTimer > 0) {
      return;
    }

    if (stoppageZ.current > -48 && stoppageZ.current < -6 && waitingCountRef.current > 0) {
      setHelperMsg(
        `ওস্তাদ সামনে ${DHAKA_STOPS[stopIndex]} স্টপেজ! বামে চাপায়া ব্রেক ধরেন!`,
        'warning',
        'stoppage_ahead'
      );
    } else if (closestThreat) {
      const threat = closestThreat as ObstacleData;
      const lateralDiff = threat.x - busRef.current.position.x;

      if (minDistanceZ < 6 && Math.abs(lateralDiff) < 1.6) {
        setHelperMsg('ঠাস! ঠাস! ওস্তাদ ব্রেক ধরেন! রিকশা মাইরা দিলেন তো!', 'danger', 'brake_danger');
      } else if (lateralDiff < -0.5) {
        setHelperMsg(
          threat.type === 'rickshaw' ? 'ওস্তাদ বামে রিকশা! ডাইনে চাপায়া টান দেন!' : 'ওস্তাদ বামে লাল বাস!',
          'warning',
          threat.type === 'rickshaw' ? 'bame_rickshaw' : 'bame_lal_bus'
        );
      } else if (lateralDiff > 0.5) {
        setHelperMsg('ওস্তাদ ডাইনে গাড়ি! বামে জায়গা আছে, চাকা যায়!', 'warning', 'daine_gari');
      } else {
        setHelperMsg('ওস্তাদ সামনে জ্যাম! ওভারটেক করেন!', 'warning', 'samne_jam');
      }
    } else if (distToStop > 25) {
      setHelperMsg('খালি গাড়ি! ভেতরে পুরা ফাঁকা! ওস্তাদ টান দেন!', 'normal', 'khali_gari');
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 20, 10]} intensity={1.4} />

      {/* রাস্তা ও ফুটপাত */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -35]}>
        <planeGeometry args={[10, 120]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[-5.5, 0.2, -35]}>
        <boxGeometry args={[1, 0.4, 120]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[5.5, 0.2, -35]}>
        <boxGeometry args={[1, 0.4, 120]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      {/* রাস্তার সাদা দাগ */}
      <group ref={roadStripesRef}>
        {stripePositions.map((zPos, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, zPos]}>
            <planeGeometry args={[0.25, 4]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 🚇 মেট্রোরেল পিলার (রাস্তার মাঝখানে ডিভাইডারের ওপর) */}
      {/* ========================================================= */}
      {pillarOffsets.current.map((zPos, index) => (
        <group key={`pillar-${index}`} position={[0, 0, zPos]}>
          {/* মূল কংক্রিট পিলার */}
          <mesh position={[0, 3.5, 0]}>
            <boxGeometry args={[0.8, 7, 0.8]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
          {/* উপরের ওভারহেড গার্ডার */}
          <mesh position={[0, 7.2, 0]}>
            <boxGeometry args={[3.2, 0.6, 2.5]} />
            <meshStandardMaterial color="#475569" />
          </mesh>
        </group>
      ))}

      {/* ========================================================= */}
      {/* ☕ চায়ের টং দোকান ও ফানি দেয়াল পোস্টার (ডান পাশের ফুটপাতে) */}
      {/* ========================================================= */}
      {tongOffsets.current.map((zPos, index) => (
        <group key={`tong-${index}`} position={[6.2, 0, zPos]}>
          {/* টং দোকানের টিনের চাল */}
          <mesh position={[0, 2.2, 0]}>
            <boxGeometry args={[2.2, 0.15, 2.5]} />
            <meshStandardMaterial color="#b91c1c" />
          </mesh>
          {/* দোকানের বেঞ্চ ও কেটলি */}
          <mesh position={[0, 0.6, 0]}>
            <boxGeometry args={[1.8, 1.2, 1.8]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>

          {/* পাশের দেয়ালে ফানি পোস্টার (যেমন: "মাত্র ৭ দিনে কবিরাজি চিকিৎসা") */}
          <mesh position={[-1.12, 1.5, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[1.2, 0.9]} />
            <meshStandardMaterial color="#fef08a" />
          </mesh>
        </group>
      ))}

      {/* বাস স্টপেজ শেড ও যাত্রী */}
      <group ref={stoppageGroupRef} position={[0, 0, -130]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.6, 0.03, 0]}>
          <planeGeometry args={[3.2, 10]} />
          <meshStandardMaterial color="#22c55e" transparent opacity={0.45} />
        </mesh>
        <mesh position={[-5.8, 1.4, 0]}>
          <boxGeometry args={[1.2, 2.4, 5]} />
          <meshStandardMaterial color="#0284c7" />
        </mesh>
        <mesh position={[-5.4, 2.7, 0]}>
          <boxGeometry args={[2.2, 0.25, 5.4]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
        {Array.from({ length: waitingPassengers }).map((_, idx) => (
          <mesh key={idx} position={[-4.6, 0.7, -2.5 + idx * 0.75]}>
            <capsuleGeometry args={[0.22, 0.7, 4, 8]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#f97316' : '#ec4899'} />
          </mesh>
        ))}
      </group>

      {/* প্লেয়ারের বাস ও হেল্পার */}
      <group ref={busRef} position={[0, 0, 0]}>
        {playerBusClone ? (
          <primitive object={playerBusClone} scale={[1, 1, 1]} rotation={[0, Math.PI, 0]} />
        ) : (
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[2.0, 2.0, 4.2]} />
            <meshStandardMaterial color="#16a34a" />
          </mesh>
        )}
        <group ref={helperRef} position={[-1.1, 0.3, 0.8]}>
          {helperScene ? (
            <primitive object={helperScene} scale={[0.8, 0.8, 0.8]} />
          ) : (
            <mesh position={[0, 0.5, 0]}>
              <boxGeometry args={[0.35, 1.1, 0.35]} />
              <meshStandardMaterial color="#38bdf8" />
            </mesh>
          )}
        </group>
      </group>

      {/* ট্রাফিক রিকশা ও লাল বাস */}
      {obstaclesRef.current.map((obs, idx) => {
        const clonedModel = obstacleClones[idx];
        return (
          <group key={obs.id} ref={(el) => (obstacleGroups.current[idx] = el)} position={[obs.x, 0, obs.z]}>
            {clonedModel ? (
              <primitive object={clonedModel} scale={obs.type === 'rival_bus' ? [1, 1, 1] : [0.9, 0.9, 0.9]} rotation={[0, Math.PI, 0]} />
            ) : (
              <mesh position={[0, 0.6, 0]}>
                <boxGeometry args={obs.type === 'rival_bus' ? [2.0, 2.0, 4.0] : [1.1, 1.2, 1.8]} />
                <meshStandardMaterial color={obs.color} />
              </mesh>
            )}
          </group>
        );
      })}
    </>
  );
};

```

---

এখন গেমটি রান করলেই মনে হবে তুমি সত্যি সত্যিই ঢাকার কোনো ব্যস্ত সড়কে (যেমন ফার্মগেট থেকে আগারগাঁও রুট) লোকাল বাস চালাচ্ছো! মাথার ওপর দিয়ে মেট্রোরেলের পিলার পার হবে, রাস্তার পাশে টং দোকান আর ফানি পোস্টার দেখা যাবে, আর হেল্পার তো কান ফাটানো গলায় চিল্লাতেই থাকবে!

---

একটি কমপ্লিট গেমের অভিজ্ঞতা দেওয়ার জন্য **Garage (গ্যারেজ)** এবং **Game Over (গেম ওভার)** স্ক্রিন অত্যন্ত জরুরি। গ্যারেজে প্লেয়ার জমানো টাকা দিয়ে বাসের হর্ন, ইঞ্জিন বা স্পিড আপগ্রেড করতে পারবে এবং বাসের পেছনে মজার সব স্লোগান ("মায়ের দোয়া", "আল্লাহ ভরসা", "বাপের রাস্তা") সিলেক্ট করতে পারবে। অন্যদিকে বাসের হেলথ শূন্য হয়ে গেলে বা জিরো টাকা হয়ে গেলে গেম ওভার স্ক্রিন আসবে।

নিচে React Native ও Zustand দিয়ে এই দুটি স্ক্রিন তৈরি করার সম্পূর্ণ কোড দেওয়া হলো:

---

### ১. `useGameStore.ts`-এ গেম স্টেট, আপগ্রেড ও গেম ওভার লজিক যোগ করুন

`src/store/useGameStore.ts` ফাইলে গেমের স্ক্রিন মোড (`gameScreen`), বাসের আপগ্রেড লেভেল এবং পেছনের স্লোগানের স্টেটগুলো যুক্ত করুন:

```typescript
// useGameStore.ts এর interface GameState-এ এই প্রপার্টি ও অ্যাকশনগুলো যোগ করুন:

  screen: 'menu' | 'garage' | 'playing' | 'gameover';
  busSkin: string; // বাসের পেছনের স্লোগান
  upgradeLevel: {
    engine: number;  // স্পিড বাড়াবে
    brakes: number;  // ব্রেক শক্তিশালী করবে
    horn: number;    // হর্নের আওয়াজ বা ফান বাড়াবে
  };
  setScreen: (screen: 'menu' | 'garage' | 'playing' | 'gameover') => void;
  setBusSkin: (skin: string) => void;
  upgradeItem: (type: 'engine' | 'brakes' | 'horn', cost: number) => void;
  restartGame: () => void;

// create-এর ভেতরে ইনিশিয়াল স্টেট দিন:
  screen: 'menu',
  busSkin: 'মায়ের দোয়া পরিবহন',
  upgradeLevel: { engine: 1, brakes: 1, horn: 1 },

// অ্যাকশনগুলোর লজিক:
  setScreen: (screen) => set({ screen }),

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
    set({
      screen: 'playing',
      taka: 50,
      busHealth: 100,
      passengers: 8,
      stopIndex: 0,
      activeKachal: null,
    }),

```

---

### ২. গ্যারেজ স্ক্রিন তৈরি করুন (`src/ui/GarageScreen.tsx`)

`src/ui/GarageScreen.tsx` নামের নতুন ফাইলে প্লেয়াররা তাদের বাস কাস্টমাইজ করতে পারবে এবং মজার স্লোগান সিলেক্ট করতে পারবে:

```tsx
import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useGameStore } from '../store/useGameStore';

const SLOGANS = [
  'মায়ের দোয়া পরিবহন',
  'আল্লাহ ভরসা স্পেশাল',
  'বাপের রাস্তা নাকি?',
  'রংবাজ কোম্পানি',
  'ক্ষ্যাপ মারা বাস',
];

export const GarageScreen = () => {
  const { taka, busSkin, upgradeLevel, setBusSkin, upgradeItem, setScreen } = useGameStore();

  const engineCost = upgradeLevel.engine * 200;
  const brakesCost = upgradeLevel.brakes * 150;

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

```

---

### ৩. গেম ওভার স্ক্রিন তৈরি করুন (`src/ui/GameOverScreen.tsx`)

বাসের হেলথ শেষ হয়ে গেলে এই স্ক্রিনটি আসবে এবং হেল্পার মজার গলায় দুঃখ প্রকাশ করবে:

```tsx
import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useGameStore } from '../store/useGameStore';

export const GameOverScreen = () => {
  const { taka, restartGame, setScreen } = useGameStore();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.emoji}>💥🚌💨</Text>
        <Text style={styles.title}>গাড়ি শেষ, ওস্তাদ কাইন্দা দিছে!</Text>
        <Text style={styles.subtitle}>
          সার্জেন্টের কেস আর রিকশার গুঁতায় বাসের বডি পুরা ড্যামেজ হয়ে গেছে। আজকের মতো ক্যাশ জমা হয়েছে:
        </Text>

        <View style={styles.takaBadge}>
          <Text style={styles.takaVal}>৳ {taka}</Text>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={restartGame}>
          <Text style={styles.btnText}>🔄 আবার রুট ধরুন</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={() => setScreen('garage')}>
          <Text style={styles.btnText}>🛠️ গ্যারেজে যান</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#1e293b',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#dc2626',
  },
  emoji: {
    fontSize: 45,
    marginBottom: 10,
  },
  title: {
    color: '#f8fafc',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  takaBadge: {
    backgroundColor: '#15803d',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 20,
  },
  takaVal: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  primaryBtn: {
    backgroundColor: '#16a34a',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  secondaryBtn: {
    backgroundColor: '#334155',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

```

---

### ৪. মূল `App.tsx`-এ স্ক্রিন রাউটিং যুক্ত করা

এখন `App.tsx`-এর ভেতরে বর্তমান স্ক্রিন অনুযায়ী (`menu`, `garage`, `playing`, `gameover`) কম্পোনেন্ট রেন্ডার করার লজিক বসিয়ে দিন:

```tsx
// App.tsx এর ভেতরে স্ক্রিন চেক করুন:
export default function App() {
  const { screen, busHealth, setScreen, restartGame } = useGameStore();

  // বাস হেলথ জিরো হয়ে গেলে অটোমেটিক গেম ওভার স্ক্রিন চলে আসবে
  useEffect(() => {
    if (busHealth <= 0 && screen === 'playing') {
      setScreen('gameover');
    }
  }, [busHealth, screen]);

  if (screen === 'garage') {
    return <GarageScreen />;
  }

  if (screen === 'gameover') {
    return <GameOverScreen />;
  }

  if (screen === 'menu') {
    return (
      <View style={styles.menuContainer}>
        <Text style={styles.menuTitle}>🚌 ওস্তাদ ডাইনে বামে!</Text>
        <Text style={styles.menuSub}>ঢাকার লোকাল বাস সিমুলেটর</Text>

        <TouchableOpacity style={styles.menuBtn} onPress={restartGame}>
          <Text style={styles.menuBtnText}>🎮 খেলা শুরু করুন</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuBtnSec} onPress={() => setScreen('garage')}>
          <Text style={styles.menuBtnSecText}>🛠️ গ্যারেজ ও মডিফিকেশন</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 3D Game Canvas & HUD */}
      <Canvas camera={{ position: [0, 4.5, 7.5], fov: 55 }}>
        <GameScene />
      </Canvas>
      {/* HUD, BargainModal & Controls */}
      ...
    </View>
  );
}

```

---

ঢাকার রাস্তার আসল অনুভূতি (*vibe*) আনার জন্য ব্যাকগ্রাউন্ডে সবসময় **ট্রাফিক ও হর্নের অ্যাম্বিয়েন্ট কোলাহল** এবং সাথে হালকা **লোকাল ফোক মিউজিক** লুপ করে বাজানো খুব জরুরি। `expo-av`-এর মাধ্যমে অডিও ফাইলগুলো ব্যাকগ্রাউন্ডে নিরবচ্ছিন্নভাবে লুপ করার সুনির্দিষ্ট উপায় নিচে দেওয়া হলো:

---

### ১. ব্যাকগ্রাউন্ড অডিও ফাইলগুলো প্রজেক্টে রাখুন

প্রজেক্টের `assets/audio/` ফোল্ডারে দুটি নতুন অডিও ফাইল যোগ করুন:

```text
ostad-daine-bame/
└── assets/
    └── audio/
        ├── traffic_ambient.mp3   # ঢাকার রাস্তার ব্যাকগ্রাউন্ড কোলাহল ও হর্ন
        └── folk_bgm.mp3          # লোকাল ফোক মিউজিক বিট (ব্যাকগ্রাউন্ড মিউজিক)
    ...

```

---

### ২. `soundManager.ts`-এ ব্যাকগ্রাউন্ড লুপ মেথড যুক্ত করুন

`src/utils/soundManager.ts` ফাইলে ব্যাকগ্রাউন্ড সাউন্ড লোড করা, লুপ (`isLooping: true`) সেট করা এবং ভলিউম কমানোর ফিচারটি যুক্ত করুন:

```typescript
// src/utils/soundManager.ts-এ নতুন টাইপ ও প্রপার্টি যোগ করুন:

export type BgmKey = 'traffic_ambient' | 'folk_bgm';

const BGM_FILES: Record<BgmKey, any> = {
  traffic_ambient: require('../../assets/audio/traffic_ambient.mp3'),
  folk_bgm: require('../../assets/audio/folk_bgm.mp3'),
};

class SoundManager {
  // আগের প্রপার্টিগুলোর সাথে এটি যোগ করুন:
  private bgmSounds: Partial<Record<BgmKey, Audio.Sound>> = {};

  // init() মেথডের ভেতরে BGM লোড করার লুপটি বসিয়ে দিন:
  async init() {
    if (this.isInitialized) return;

    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        staysActiveInBackground: false,
      });

      // ১. Voice & SFX লোড (আগের কোডগুলো...)
      
      // ২. ব্যাকগ্রাউন্ড মিউজিক ও অ্যাম্বিয়েন্ট সাউন্ড লোড ও লুপ করা
      for (const key of Object.keys(BGM_FILES) as BgmKey[]) {
        const { sound } = await Audio.Sound.createAsync(BGM_FILES[key], {
          isLooping: true, // অডিও শেষ হওয়ার সাথে সাথে আবার রিপিট হবে
          volume: 0.35,    // ব্যাকগ্রাউন্ড সাউন্ড যাতে হেল্পারের কণ্ঠের চেয়ে কম থাকে
        });
        this.bgmSounds[key] = sound;
      }

      this.isInitialized = true;
    } catch (error) {
      console.warn('Audio init error:', error);
    }
  }

  // ব্যাকগ্রাউন্ড সাউন্ড প্লে ও স্টপ করার ফাংশন
  async playBgm(key: BgmKey) {
    if (!this.isInitialized) return;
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

  // unloadAll() মেথডের ভেতরে bgmSounds ক্লিয়ার করার কোড দিন:
  async unloadAll() {
    // ... আগের কোড
    for (const sound of Object.values(this.bgmSounds)) {
      await sound?.unloadAsync();
    }
    this.isInitialized = false;
  }
}

```

---

### ৩. `App.tsx`-এ খেলা শুরু হওয়ার সাথে ব্যাকগ্রাউন্ড সাউন্ড চালু করা

প্লেয়ার যখন মেইন মেনু থেকে `игра` (Game) শুরু করবে, তখন `soundManager.playBgm()` কল করে ট্রাফিক কোলাহল ও ফোক মিউজিক একসাথে চালু করে দিতে হবে:

```tsx
// App.tsx-এর ভেতরে যখনই স্ক্রিন 'playing'-এ যাবে:
useEffect(() => {
  if (screen === 'playing') {
    soundManager.playBgm('traffic_ambient');
    soundManager.playBgm('folk_bgm');
  } else {
    soundManager.stopBgm('traffic_ambient');
    soundManager.stopBgm('folk_bgm');
  }
}, [screen]);

```

---

Expo React Native দিয়ে তৈরি করা এই 3D গেমটি অ্যান্ড্রয়েডের জন্য **APK (Android Package)** আকারে বিল্ড করা এবং **Web**-এ পাবলিশ করার কমপ্লিট গাইড নিচে দেওয়া হলো:

---

### ১. অ্যান্ড্রয়েডের জন্য APK বিল্ড করা (Android APK Build)

Expo-র ক্লাউড সার্ভিস **EAS (Expo Application Services)** ব্যবহার করে খুব সহজেই লোকাল পিসিতে কোনো অ্যান্ড্রয়েড স্টুডিও (Android Studio) ছাড়াই APK ফাইল বানিয়ে ফেলা যায়।

#### ধাপ ক: EAS CLI ইনস্টল ও লগইন করুন

টার্মিনালে কমান্ডগুলো রান করুন:

```bash
# ১. EAS CLI গ্লোবালি ইনস্টল করুন
npm install -g eas-cli

# ২. Expo অ্যাকাউন্টে লগইন করুন (অ্যাকাউন্ট না থাকলে টার্মিনালেই ফ্রি বানিয়ে নিতে পারবেন)
eas login

```

#### ধাপ খ: কনফিগারেশন ফাইল তৈরি করুন

প্রজেক্টের রুট ফোল্ডারে `eas.json` ফাইল তৈরি করতে নিচের কমান্ড দিন:

```bash
eas build:configure

```

কমান্ড রান করার পর ফাইলটি ডিস্ট্রিবিউশন প্রোফাইল অনুযায়ী এভাবে সাজিয়ে নিন:

```json
{
  "cli": {
    "version": ">= 12.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "android": {
        "distribution": "internal"
      }
    },
    "production": {
      "android": {
        "buildType": "apk"
      }
    }
  },
  "submit": {
    "production": {}
  }
}

```

*(লক্ষ্য করুন: `"buildType": "apk"` দেওয়া হয়েছে যাতে প্লে-স্টোরের .aab ফাইলের বদলে সরাসরি ডাউনলোডেবল `.apk` ফাইল পাওয়া যায়।)*

#### ধাপ গ: APK বিল্ড শুরু করুন

টার্মিনালে নিচের কমান্ডটি রান করুন:

```bash
eas build --platform android --profile production

```

* সার্ভার আপনার প্রজেক্ট ক্লাউডে আপলোড করে রিমোটলি বিল্ড করা শুরু করবে (১০-১৫ মিনিট সময় লাগতে পারে)।
* বিল্ড শেষ হলে টার্মিনালে একটি **Download Link** আসবে। সেই লিংকে ক্লিক করে সরাসরি `.apk` ফাইলটি নামিয়ে অ্যান্ড্রয়েড ফোনে ইনস্টল করে খেলতে পারবেন!

---

### ২. ওয়েব ব্রাউজারে পাবলিশ করা (Web Publishing via Vercel / Netlify)

আপনার এই গেমটি একটি ওয়েবসাইট হিসেবে ইন্টারনেটে লাইভ করার জন্য স্ট্যাটিক ফাইলে এক্সপোর্ট করে ফ্রিতে হোস্টিংয়ে আপলোড করতে হবে।

#### ধাপ ক: স্ট্যাটিক ওয়েব বান্ডেল তৈরি করুন

টার্মিনালে Expo-এর স্ট্যাটিক এক্সপোর্ট কমান্ড চালান:

```bash
npx expo export -p web

```

এই কমান্ডটি রান করার পর প্রজেক্টে `dist/` নামের একটি ফোল্ডার তৈরি হবে, যার ভেতর সমস্ত HTML, JS এবং 3D অ্যাসেট ফাইলগুলো প্রস্তুত থাকবে।

#### ধাপ খ: Vercel বা Netlify-তে ডিপলয় করুন (সবচেয়ে সহজ পদ্ধতি)

১. আপনার প্রজেক্টটি **GitHub**-এ একটি রিপোজিটরিতে (Repository) পুশ করে নিন।

২. [Vercel](https://vercel.com/) বা [Netlify](https://www.netlify.com/)-এ ফ্রি অ্যাকাউন্ট খুলে আপনার গেমের GitHub রিপোজিটরি কানেক্ট করুন।

৩. ডিপলয় সেটিংসের সময়:

* **Build Command:** `npx expo export -p web`
* **Publish Directory:** `dist`
৪. **Deploy** বাটনে ক্লিক করলেই ১ মিনিটের মধ্যে আপনার গেমের একটি লাইভ লিংক (যেমন: `ostad-daine-bame.vercel.app`) পেয়ে যাবেন। যেকোনো ব্রাউজার থেকেই এখন যে কেউ গেমটি খেলতে পারবে!

---

React Native Expo গেমে Google AdMob ইন্টিগ্রেট করার জন্য বর্তমান স্ট্যান্ডার্ড ও সবচেয়ে নির্ভরযোগ্য লাইব্রেরি হলো **`react-native-google-mobile-ads`** (তৈরি করেছে Invertase)।

> ⚠️ **গুরুত্বপূর্ণ নোট:** এই লাইব্রেরিতে নেটিভ কোড যুক্ত থাকে, তাই এটি সাধারণ **Expo Go** অ্যাপে কাজ করবে না। টেস্ট করার জন্য আপনাকে **Development Build** ব্যবহার করতে হবে।

আপনার গেমে **Banner Ad** এবং **Interstitial Ad** (গেম ওভার স্ক্রিনে দেখানোর জন্য) যুক্ত করার কমপ্লিট স্টেপ-বাই-স্টেপ গাইড নিচে দেওয়া হলো:

---

### Step 1: প্যাকেজ ইনস্টল করুন

টার্মিনালে নিচের কমান্ডগুলো চালিয়ে লাইব্রেরিটি ইনস্টল করুন:

```bash
npx expo install react-native-google-mobile-ads

```

---

### Step 2: `app.json`-এ কনফিগারেশন প্লাগইন যোগ করুন

আপনার AdMob অ্যাকাউন্ট থেকে পাওয়া **App ID** গুলো `app.json`-এর ভেতরে প্লাগইন হিসেবে যুক্ত করুন। (ততক্ষণ পর্যন্ত টেস্ট আইডি ব্যবহার করতে পারেন)।

```json
{
  "expo": {
    "plugins": [
      [
        "react-native-google-mobile-ads",
        {
          "androidAppId": "ca-app-pub-xxxxxxxxxxxxxxxx~xxxxxxxxxx",
          "iosAppId": "ca-app-pub-xxxxxxxxxxxxxxxx~xxxxxxxxxx"
        }
      ]
    ]
  }
}

```

---

### Step 3: গেম স্টার্ট হওয়ার সময় SDK ইনিশিয়ালাইজ করুন

আপনার `App.tsx` ফাইলের শুরুতে বা অ্যাপ লোড হওয়ার সময় একবার AdMob SDK ইনিশিয়ালাইজ করতে হবে।

```tsx
import React, { useEffect } from 'react';
import mobileAds from 'react-native-google-mobile-ads';

export default function App() {
  useEffect(() => {
    mobileAds()
      .initialize()
      .then(adapterStatuses => {
        console.log('AdMob SDK Initialized!', adapterStatuses);
      });
  }, []);

  // ... বাকী কোড
}

```

---

### Step 4: Banner Ad যুক্ত করুন (স্ক্রিনের নিচে দেখানোর জন্য)

গেমের নিচের অংশে ব্যানার অ্যাড দেখানোর জন্য `BannerAd` কম্পোনেন্ট ব্যবহার করতে হবে। ডেভেলপমেন্টের সময় Google-এর অফিসিয়াল টেস্ট আইডি (`TestIds.BANNER`) ব্যবহার করা বাধ্যতামূলক, নতুবা অ্যাকাউন্ট ব্যান হতে পারে।

```tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';

// লাইভ দেওয়ার সময় নিজের রিয়েল Ad Unit ID বসাবেন
const adUnitId = __DEV__ ? TestIds.BANNER : 'ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx';

export function GameBannerAd() {
  return (
    <View style={styles.bannerContainer}>
      <BannerAd
        unitId={adUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
        onAdLoaded={() => console.log('Banner loaded')}
        onAdFailedToLoad={(error) => console.error('Banner error: ', error)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
  },
});

```

*এই `<GameBannerAd/>` কম্পোনেন্টটি আপনার মূল গেম স্ক্রিনের নিচে বসিয়ে দিতে পারেন।*

---

### Step 5: Interstitial Ad যুক্ত করুন (গেম ওভার হলে দেখানোর জন্য)

প্লেয়ার যখন হেরে যাবে বা গেম ওভার স্ক্রিন আসবে, তখন ফুল-স্ক্রিন অ্যাড দেখানোর জন্য এই লজিকটি ব্যবহার করুন। ইন্টারস্টিশিয়াল অ্যাড আগে থেকেই ব্যাকগ্রাউন্ডে লোড করে রাখতে হয়।

একটি ইউটিলিটি ফাইল বানিয়ে নিতে পারেন অথবা সরাসরি `GameOverScreen.tsx`-এ এভাবে লিখতে পারেন:

```tsx
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { InterstitialAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';

const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : 'ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx';

const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
  requestNonPersonalizedAdsOnly: true,
});

export const GameOverScreen = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // অ্যাড লোড হওয়ার ইভেন্ট লিসেনার
    const unsubscribeLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
      setLoaded(true);
    });

    // অ্যাড বন্ধ হওয়ার পর গেম রিওপেন বা রিস্টার্ট করার লজিক
    const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
      setLoaded(false);
      interstitial.load(); // পরবর্তী গেম ওভারের জন্য আবার লোড করে রাখা
    });

    // প্রথমবার অ্যাড লোড করা শুরু করুন
    interstitial.load();

    return () => {
      unsubscribeLoaded();
      unsubscribeClosed();
    };
  }, []);

  // গেম ওভার হওয়ার পর এই ফাংশনটি কল করলে ফুল-স্ক্রিন অ্যাড ভেসে উঠবে
  const showAdAndRestart = () => {
    if (loaded) {
      interstitial.show();
    } else {
      // যদি অ্যাড লোড হতে সময় নেয়, সরাসরি রিস্টার্ট করে দিন
      console.log('Ad not ready yet');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💥 গেম ওভার!</Text>
      <TouchableOpacity style={styles.btn} onPress={showAdAndRestart}>
        <Text style={styles.btnText}>🔄 আবার খেলুন</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f172a' },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  btn: { backgroundColor: '#16a34a', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

```

---

### Step 6: Development Build তৈরি করে টেস্ট করা

যেহেতু এতে নেটিভ মডিউল যুক্ত হয়েছে, তাই টেস্ট করার জন্য লোকাল ডেভেলপমেন্ট বিল্ড বানিয়ে নিতে হবে:

```bash
# অ্যান্ড্রয়েডের জন্য ডেভেলপমেন্ট বিল্ড তৈরি ও রান করা
npx expo run:android

```

*(অথবা EAS Build দিয়ে ডেভেলপমেন্ট প্রফাইল বিল্ড করে ফোনে ইনস্টল করে নিতে পারেন).*

---

Expo React Native দিয়ে তৈরি করা এই 3D গেমটি অ্যান্ড্রয়েডের জন্য সরাসরি **APK (Android Package)** আকারে বিল্ড করা এবং **Web**-এ পাবলিশ করার কমপ্লিট গাইড নিচে দেওয়া হলো:

---

### ১. অ্যান্ড্রয়েডের জন্য APK বিল্ড করা (Android APK Build)

Expo-র ক্লাউড সার্ভিস **EAS (Expo Application Services)** ব্যবহার করে লোকাল পিসিতে কোনো জটিল অ্যান্ড্রয়েড স্টুডিও সেটআপ ছাড়াই সরাসরি APK ফাইল বানিয়ে ফেলা যায়।

#### ধাপ ক: EAS CLI ইনস্টল ও লগইন করুন

টার্মিনালে কমান্ডগুলো রান করুন:

```bash
# ১. EAS CLI গ্লোবালি ইনস্টল করুন
npm install -g eas-cli

# ২. Expo অ্যাকাউন্টে লগইন করুন (অ্যাকাউন্ট না থাকলে টার্মিনালেই ফ্রি বানিয়ে নিতে পারবেন)
eas login

```

#### ধাপ খ: কনফিগারেশন ফাইল তৈরি করুন

প্রজেক্টের রুট ফোল্ডারে `eas.json` ফাইল তৈরি করতে নিচের কমান্ড দিন:

```bash
eas build:configure

```

ফাইলটি তৈরি হওয়ার পর এর ভেতরে `"buildType": "apk"` প্রপার্টি সেট করে নিন, যাতে গুগল প্লে-স্টোরের `.aab` ফাইলের বদলে সরাসরি ডাউনলোডেবল `.apk` ফাইল পাওয়া যায়:

```json
{
  "cli": {
    "version": ">= 12.0.0"
  },
  "build": {
    "production": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}

```

#### ধাপ গ: APK বিল্ড শুরু করুন

টার্মিনালে নিচের কমান্ডটি রান করুন:

```bash
eas build --platform android --profile production

```

* সার্ভার আপনার প্রজেক্ট ক্লাউডে আপলোড করে রিমোটলি বিল্ড করা শুরু করবে (১০-১৫ মিনিট সময় লাগতে পারে)।
* বিল্ড শেষ হলে টার্মিনালে একটি **Download Link** আসবে। সেই লিংকে ক্লিক করে সরাসরি `.apk` ফাইলটি নামিয়ে অ্যান্ড্রয়েড ফোনে ইনস্টল করে গেমটি খেলতে পারবেন!

---

### ২. ওয়েব ব্রাউজারে পাবলিশ করা (Web Publishing via Vercel / Netlify)

আপনার এই গেমটি একটি ওয়েবসাইট হিসেবে ইন্টারনেটে লাইভ করার জন্য স্ট্যাটিক ফাইলে এক্সপোর্ট করে ফ্রিতে হোস্টিংয়ে আপলোড করতে হবে।

#### ধাপ ক: স্ট্যাটিক ওয়েব বান্ডেল তৈরি করুন

টার্মিনালে Expo-এর স্ট্যাটিক এক্সপোর্ট কমান্ড চালান:

```bash
npx expo export -p web

```

এই কমান্ডটি রান করার পর প্রজেক্টে `dist/` নামের একটি ফোল্ডার তৈরি হবে, যার ভেতর সমস্ত HTML, JS এবং 3D অ্যাসেট ফাইলগুলো প্রস্তুত থাকবে।

#### ধাপ খ: Vercel বা Netlify-তে ডিপলয় করুন

১. আপনার প্রজেক্টটি **GitHub**-এ একটি রিপোজিটরিতে পুশ করে নিন।

২. [Vercel](https://vercel.com/) বা [Netlify](https://www.netlify.com/)-এ ফ্রি অ্যাকাউন্ট খুলে আপনার গেমের GitHub রিপোজিটরি কানেক্ট করুন।

৩. ডিপলয় সেটিংসের সময়:

* **Build Command:** `npx expo export -p web`
* **Publish Directory:** `dist`
৪. **Deploy** বাটনে ক্লিক করলেই ১ মিনিটের মধ্যে আপনার গেমের একটি লাইভ লিংক (যেমন: `ostad-daine-bame.vercel.app`) পেয়ে যাবেন। যেকোনো ব্রাউজার থেকেই এখন যে কেউ গেমটি খেলতে পারবে!

---

লোকাল মোবাইল ডিভাইসে (বিশেষ করে লো-এন্ড অ্যান্ড্রয়েড ফোনে) React Native এবং Three.js দিয়ে তৈরি 3D গেমের FPS ৬০-এ ধরে রাখতে এবং মেমোরি লিক রোধ করতে কিছু সুনির্দিষ্ট নিয়ম মেনে কোড অপ্টিমাইজ করতে হয়।

মোবাইল ব্রাউজার এবং Expo GL-এ স্মুথ পারফরম্যান্স পাওয়ার জন্য **৫টি গোল্ডেন অপ্টিমাইজেশন টেকনিক** নিচে দেওয়া হলো:

---

### ১. মডেল এবং জিওমেট্রি রিসোর্স রিইউজ (Geometry & Material Instancing)

গেমে যখন একাধিক রিকশা বা পিলার স্পন করা হয়, তখন প্রতিটির জন্য নতুন করে মেমোরি অ্যালট করলে গেম ল্যাগ করবে। সর্বদা প্রি-লোডেড মডেল বা জিওমেট্রি **Clone** করে ব্যবহার করতে হবে:

* `geometry.clone()` অথবা `scene.clone(true)` ব্যবহার করুন।
* একটি সিঙ্গেল মেটেরিয়াল (`THREE.MeshStandardMaterial`) একাধিক অবজেক্টের মধ্যে শেয়ার করুন। বারবার নতুন মেটেরিয়াল তৈরি করা থেকে বিরত থাকুন।

### ২. ড্র কল (Draw Calls) কমানোর জন্য মেস মার্জিং (Geometry Merging)

প্রতিটি অবজেক্ট রেন্ডার করার জন্য জিপিইউ-কে আলাদা ড্র কল করতে হয়। ড্র কল যত বেশি হবে, FPS তত কমবে।

* রাস্তার দুই পাশের দোকান, পিলার বা ব্যাকগ্রাউন্ড এলিমেন্টগুলোর আলাদা বহু কম্পোনেন্ট না রেখে কম পলিগনের (Low-Poly) মডেল ব্যবহার করুন।
* অপ্রয়োজনীয় জটিল শ্যাডো (Real-time Shadows) বন্ধ রেখে স্ট্যাটিক বা বেকড লাইটিং (`ambientLight` এবং `directionalLight`) ব্যবহার করুন।

### ৩. রেন্ডার লুপ অপ্টিমাইজেশন (`useFrame` ও Delta Time)

`useFrame` হুকের ভেতরে সরাসরি হেভি ক্যালকুলেশন বা স্টেট আপডেট করা যাবে না।

* স্টেট আপডেটের ক্ষেত্রে রিয়্যাক্টের `setState` প্রতি ফ্রেমে কল না করে সরাসরি `ref.current` দিয়ে পজিশন বা রোটেশন আপডেট করুন:
```typescript
// ভালো পদ্ধতি (Direct Ref Mutation):
useFrame((_, delta) => {
  if (busRef.current) {
    busRef.current.position.z += speed * delta;
  }
});

```


* মেমোরি গার্বেজ কালেকশন (GC Spikes) এড়াতে `useFrame`-এর ভেতরে নতুন অবজেক্ট (`new THREE.Vector3()`) তৈরি করা থেকে বিরত থাকুন। বাইরে একটি ভেরিয়েবল ডিক্লেয়ার করে সেটি বারবার রিইউজ করুন।

### ৪. টেক্সচার কম্প্রেশন ও সাইজ ছোট রাখা (Texture Resolution)

মোবাইল ডিভাইসে ৪কে (4K) বা বড় আকারের টেক্সচার ইমেজ র‍্যাম ফুল করে দেয়।

* সমস্ত `.png` বা `.jpg` টেক্সচার ইমেজ **`1024x1024`** অথবা **`512x512`** রেজোলিউশনের মধ্যে রাখুন।
* `.glb` মডেল লোড করার সময় **Draco Compression** ব্যবহার করুন, যাতে ফাইলের সাইজ ৭০-৮০% কমে যায় এবং খুব দ্রুত মেমোরিতে লোড হয়।

### ৫. প্রপার মেমোরি ক্লিনআপ (Unloading & Cleanup)

স্ক্রিন পরিবর্তন করার সময় (`menu` বা `gameover` স্ক্রিনে যাওয়ার সময়) Three.js এর মেমোরি ক্লিয়ার না করলে র‍্যামে প্রেশার পড়ে।

* কম্পোনেন্ট আনমাউন্ট হওয়ার সময় সমস্ত জিওমেট্রি, মেটেরিয়াল এবং টেক্সচার ডিসপোজ (`dispose()`) করে দিন:
```typescript
// ক্লিনআপ ফাংশন উদাহরণ:
useEffect(() => {
  return () => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((mat) => mat.dispose());
        } else {
          child.material.dispose();
        }
      }
    });
  };
}, []);

```



---

আপনার গেমটিতে একাধিক রুট (যেমন: **মিরপুর ১০ ➔ ফার্মগেট** বনাম **যাত্রাবাড়ী ➔ আব্দুল্লাহপুর**) যোগ করার মাধ্যমে গেমপ্লে আরও বেশি বৈচিত্র্যময় করে তোলা যায়। একেক রুটে রাস্তার ট্রাফিক, জ্যাম, পিলারের ডিজাইন এবং স্টপেজের নাম আলাদা হতে পারে।

React Native ও Zustand স্টেট ম্যানেজমেন্ট ব্যবহার করে রুট সিলেকশন সিস্টেম যুক্ত করার কমপ্লিট গাইড নিচে দেওয়া হলো:

---

### ১. `useGameStore.ts`-এ রুট ও ম্যাপ স্টেট যুক্ত করুন

`src/store/useGameStore.ts` ফাইলে বর্তমান রুট (`selectedRoute`) এবং প্রতিটি রুটের আলাদা স্টপেজ লিস্ট যুক্ত করুন:

```typescript
// useGameStore.ts এ নতুন টাইপ ও স্টেট যোগ করুন:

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
    stops: ['কাজীপাড়া', 'শেওড়াপাড়া', 'আগারগাঁও', 'বিজয় সরণি', 'ফার্মগেট'],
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

// State interface-এ যোগ করুন:
  currentRoute: RouteConfig;
  setRoute: (routeId: string) => void;

// create-এর ভেতরে ইনিশিয়াল ভ্যালু ও অ্যাকশন দিন:
  currentRoute: GAME_ROUTES.mirpur_farmgate,

  setRoute: (routeId) =>
    set({
      currentRoute: GAME_ROUTES[routeId] || GAME_ROUTES.mirpur_farmgate,
      stopIndex: 0,
    }),

```

---

### ২. ম্যাপ সিলেকশন স্ক্রিন তৈরি করুন (`src/ui/RouteSelectScreen.tsx`)

`src/ui/RouteSelectScreen.tsx` নামে একটি নতুন ফাইল তৈরি করুন, যেখান থেকে প্লেয়ার গেম শুরু করার আগে রুট সিলেক্ট করতে পারবে:

```tsx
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

```

---

### ৩. `GameScene.tsx` ও `App.tsx`-এ ডায়নামিক রুট ইন্টিগ্রেট করা

#### ক. `GameScene.tsx`-এ রুট অনুযায়ী স্টপেজ লোড করা

`GameScene.tsx`-এর ভেতরে স্থির `DHAKA_STOPS` এর বদলে `currentRoute.stops` ব্যবহার করুন:

```tsx
// useGameStore থেকে currentRoute নিন:
const { currentRoute, ... } = useGameStore();

// স্টপেজ নেম দেখানোর সময়:
const currentStopName = currentRoute.stops[stopIndex];

```

#### খ. `App.tsx`-এ রুট সিলেকশন স্ক্রিন রাউটিং যোগ করুন

`App.tsx`-এ নতুন `map_select` স্ক্রিন মোড যুক্ত করুন:

```tsx
// App.tsx-এর স্ক্রিন রেন্ডারিং লজিকে:
if (screen === 'map_select') {
  return <RouteSelectScreen />;
}

// আর মূল মেনুর 'খেলুন' বা 'রুট পরিবর্তন' বাটনে:
<TouchableOpacity style={styles.menuBtn} onPress={() => setScreen('map_select')}>
  <Text style={styles.menuBtnText}>🗺️ রুট সিলেক্ট করে খেলুন</Text>
</TouchableOpacity>

```

---