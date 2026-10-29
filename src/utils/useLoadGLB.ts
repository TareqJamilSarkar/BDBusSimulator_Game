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

