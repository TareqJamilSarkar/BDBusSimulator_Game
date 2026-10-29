import * as THREE from 'three';
import { Platform } from 'react-native';

const textureCache = new Map<string, THREE.Texture>();

export interface SignTextureOptions {
  width?: number;
  height?: number;
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  borderWidth?: number;
  subText?: string;
  subTextColor?: string;
  fontSize?: number;
  subFontSize?: number;
  accentStripeColor?: string;
}

/**
 * Generates a cached CanvasTexture with crisp Bengali/English text for 3D signs
 * (Metro Station boards, Bus Station signs, Bus rear slogan plates, Shop banners).
 */
export function getSignTexture(
  text: string,
  options: SignTextureOptions = {}
): THREE.Texture | null {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return null;
  }

  const {
    width = 512,
    height = 160,
    bgColor = '#064e3b',
    textColor = '#ffffff',
    borderColor = '#e2e8f0',
    borderWidth = 8,
    subText = '',
    subTextColor = '#fde047',
    fontSize = 54,
    subFontSize = 26,
    accentStripeColor,
  } = options;

  const cacheKey = `sign:${text}|${subText}|${bgColor}|${textColor}|${borderColor}|${width}x${height}`;
  const existing = textureCache.get(cacheKey);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);

  // Optional decorative stripe
  if (accentStripeColor) {
    ctx.fillStyle = accentStripeColor;
    ctx.fillRect(0, height - 24, width, 24);
  }

  // Outer & Inner Border (like Dhaka Metro & Traffic signs)
  if (borderWidth > 0) {
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(
      borderWidth / 2 + 4,
      borderWidth / 2 + 4,
      width - borderWidth - 8,
      height - borderWidth - 8
    );
  }

  // Main Text
  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `bold ${fontSize}px "Hind Siliguri", "Noto Sans Bengali", "Kohinoor Bangla", sans-serif`;

  const mainY = subText ? height * 0.4 : height * 0.52;
  ctx.fillText(text, width / 2, mainY, width - 36);

  // Subtext
  if (subText) {
    ctx.fillStyle = subTextColor;
    ctx.font = `bold ${subFontSize}px "Hind Siliguri", "Noto Sans Bengali", "Kohinoor Bangla", sans-serif`;
    ctx.fillText(subText, width / 2, height * 0.76, width - 36);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates a realistic patched & cracked Dhaka asphalt road texture.
 */
export function getAsphaltTexture(): THREE.Texture | null {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return null;
  }

  const cacheKey = 'road:dhaka_asphalt_v1';
  const existing = textureCache.get(cacheKey);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Base worn grey asphalt
  ctx.fillStyle = '#64748b';
  ctx.fillRect(0, 0, 512, 512);

  // Grain speckles
  for (let i = 0; i < 3500; i++) {
    const x = (i * 97) % 512;
    const y = (i * 193 + (i % 7) * 31) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(51, 65, 85, 0.35)' : 'rgba(148, 163, 184, 0.25)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Dark tar repair patches (like in the reference screenshots)
  ctx.fillStyle = 'rgba(51, 65, 85, 0.65)';
  ctx.fillRect(45, 70, 95, 65);
  ctx.fillRect(310, 180, 110, 80);
  ctx.fillRect(140, 340, 120, 70);
  ctx.fillRect(360, 410, 85, 60);

  // Subtle road cracks
  ctx.strokeStyle = 'rgba(30, 41, 59, 0.6)';
  ctx.lineWidth = 1.5;
  const crackSeeds = [
    [60, 90],
    [220, 150],
    [350, 260],
    [110, 390],
    [400, 450],
    [260, 60],
  ];
  crackSeeds.forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 18, sy + 12);
    ctx.lineTo(sx + 8, sy + 28);
    ctx.lineTo(sx + 26, sy + 36);
    ctx.stroke();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 18);
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates a reddish-brown tiled Dhaka footpath texture.
 */
export function getFootpathTexture(): THREE.Texture | null {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return null;
  }

  const cacheKey = 'road:dhaka_footpath_v1';
  const existing = textureCache.get(cacheKey);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#9a5b42';
  ctx.fillRect(0, 0, 256, 256);

  const rows = 8;
  const cols = 4;
  const w = 256 / cols;
  const h = 256 / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const offset = (r % 2) * (w / 2);
      const x = (c * w + offset) % 256;
      const y = r * h;
      ctx.fillStyle = (r + c) % 2 === 0 ? '#a86448' : '#8c4f38';
      ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      ctx.strokeStyle = '#47281c';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 40);
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates a colorful Metro Pillar mural / poster texture.
 */
export function getPillarPosterTexture(index: number): THREE.Texture | null {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return null;
  }

  const cacheKey = `pillar_poster:${index}`;
  const existing = textureCache.get(cacheKey);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Sky / mural background
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#bae6fd');
  grad.addColorStop(0.55, '#fef08a');
  grad.addColorStop(1, '#0284c7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  // Red sun
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(170, 120, 32, 0, Math.PI * 2);
  ctx.fill();

  // Green trees / river bank
  ctx.fillStyle = '#15803d';
  ctx.fillRect(0, 250, 256, 45);

  // Sailboat
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(128, 175);
  ctx.lineTo(175, 295);
  ctx.lineTo(95, 295);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.moveTo(75, 300);
  ctx.lineTo(185, 300);
  ctx.lineTo(160, 330);
  ctx.lineTo(95, 330);
  ctx.closePath();
  ctx.fill();

  // Bottom slogan banner
  const slogans = [
    ['পরিচ্ছন্ন শহর', 'সবুজ ঢাকা'],
    ['হর্ন বাজানো', 'নিষেধ'],
    ['মাত্র ৭ দিনে', 'কোডিং শিখুন'],
    ['গাছ লাগান', 'পরিবেশ বাঁচান'],
  ];
  const [line1, line2] = slogans[index % slogans.length];

  ctx.fillStyle = '#064e3b';
  ctx.fillRect(12, 380, 232, 110);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 380, 232, 110);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 28px "Hind Siliguri", "Noto Sans Bengali", sans-serif';
  ctx.fillText(line1, 128, 422);
  ctx.fillStyle = '#fde047';
  ctx.fillText(line2, 128, 464);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

