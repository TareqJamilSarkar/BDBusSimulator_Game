const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// 3D Model (.glb, .gltf) এবং অডিও ফাইল সাপোর্ট যোগ করা
config.resolver.assetExts.push('glb', 'gltf', 'png', 'jpg', 'mp3', 'wav');

module.exports = config;

