import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import type { LoadedContracts } from '../lib/loadContracts';
import { useVillaStore } from '../store/useVillaStore';
import { disposeObjectTree, type SceneNodeRegistry } from './sceneRegistry';

interface SceneLoaderProps {
  contracts: LoadedContracts;
  registry: SceneNodeRegistry;
  onShellReady: () => void;
  onAllChunksReady: () => void;
  onLoadError: (err: string) => void;
}

function registerAndTuneGltf(gltf: GLTF, registry: SceneNodeRegistry, chunkName: string): void {
  registry.rootGroups.set(chunkName, gltf.scene);

  for (const clip of gltf.animations) {
    registry.animations.set(clip.name, clip);
  }

  for (const cam of gltf.cameras) {
    if (cam instanceof THREE.PerspectiveCamera) {
      registry.cameras.set(cam.name, cam);
    }
  }

  gltf.scene.traverse((obj) => {
    const name = obj.name;
    if (name.startsWith('CAM_') && obj instanceof THREE.PerspectiveCamera) {
      registry.cameras.set(name, obj);
    } else if (name.startsWith('TARGET_')) {
      registry.targets.set(name, obj);
    } else if (name.startsWith('HOTSPOT_')) {
      registry.hotspots.set(name, obj);
    } else if (name.startsWith('MESH_Sofa_')) {
      registry.sofaParts.set(name, obj);
    }

    if (!(obj instanceof THREE.Mesh)) return;

    if (name.startsWith('INT_')) {
      obj.visible = false;
      obj.castShadow = false;
      obj.receiveShadow = false;
      registry.proxies.set(name, obj);
      return;
    }

    if (name === 'MESH_Pool_WaterPlane') {
      registry.poolWaterMesh = obj;
    }

    const isDistantEnv = name.startsWith('MESH_Env_Mountain') || name === 'MESH_Env_GardenTerrain';
    obj.castShadow =
      !isDistantEnv &&
      !name.includes('Glazing') &&
      !name.includes('WaterPlane') &&
      !name.includes('CoveStrips');
    obj.receiveShadow = !name.includes('CoveStrips') && !name.startsWith('MESH_Env_Mountain');

    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const rawMat of mats) {
      if (!(rawMat instanceof THREE.MeshStandardMaterial)) continue;
      if (rawMat.name === 'MAT_Emissive_WarmLED_3000K') {
        rawMat.toneMapped = false;
        rawMat.emissiveIntensity = 2.4;
        if (!registry.emissiveMaterials.includes(rawMat)) {
          registry.emissiveMaterials.push(rawMat);
        }
      } else if (rawMat.name === 'MAT_Foliage_TropicalPalm') {
        rawMat.alphaTest = 0.5;
        rawMat.transparent = false;
        rawMat.depthWrite = true;
        rawMat.side = THREE.DoubleSide;
      } else if (rawMat.name === 'MAT_Glass_ArchitecturalClear') {
        rawMat.transparent = true;
        rawMat.opacity = 0.28;
        rawMat.roughness = 0.02;
        rawMat.metalness = 0.16;
        rawMat.envMapIntensity = 2.0;
        rawMat.depthWrite = false;
        rawMat.side = THREE.DoubleSide;
      } else if (rawMat.name === 'MAT_Marble_TerraceGloss') {
        rawMat.envMapIntensity = 1.5;
      }
      rawMat.needsUpdate = true;
    }
  });
}

export function SceneLoader({
  contracts,
  registry,
  onShellReady,
  onAllChunksReady,
  onLoadError,
}: SceneLoaderProps) {
  const { gl, scene, camera } = useThree();
  const groupRef = useRef<THREE.Group | null>(null);
  const setLoadingProgress = useVillaStore((s) => s.setLoadingProgress);
  const markChunkLoaded = useVillaStore((s) => s.markChunkLoaded);

  useEffect(() => {
    let cancelled = false;
    const mountGroup = new THREE.Group();
    mountGroup.name = 'RUNTIME_Villa_Chunks';
    groupRef.current = mountGroup;
    scene.add(mountGroup);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/decoders/draco/');
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    const chunks = contracts.projectConfig.assetDeliveryStrategy.chunks;
    const shellChunk = chunks[0] ?? 'villa_exterior_shell.glb';
    const interiorChunks = chunks.slice(1);

    const loadOne = (chunkFile: string, weightStart: number, weightSpan: number): Promise<GLTF> =>
      new Promise((resolve, reject) => {
        const url = `${contracts.assetBaseUrl}/${chunkFile}`;
        loader.load(
          url,
          (gltf) => {
            setLoadingProgress(weightStart + weightSpan, `Loaded ${chunkFile}`);
            resolve(gltf);
          },
          (evt) => {
            if (evt.total > 0) {
              const frac = Math.min(1, evt.loaded / evt.total);
              setLoadingProgress(
                Math.round(weightStart + frac * weightSpan),
                `Loading ${chunkFile.replace('.glb', '').replaceAll('_', ' ')}...`,
              );
            }
          },
          (err) => reject(err instanceof Error ? err : new Error(String(err))),
        );
      });

    (async () => {
      try {
        setLoadingProgress(5, 'Loading exterior architectural shell...');
        const shellGltf = await loadOne(shellChunk, 5, 50);
        if (cancelled) {
          disposeObjectTree(shellGltf.scene);
          return;
        }
        registerAndTuneGltf(shellGltf, registry, shellChunk);
        mountGroup.add(shellGltf.scene);
        gl.compile(scene, camera);
        markChunkLoaded(shellChunk);
        onShellReady();

        // Stream interior chunks sequentially in background
        const span = interiorChunks.length > 0 ? 45 / interiorChunks.length : 45;
        for (let i = 0; i < interiorChunks.length; i++) {
          const cf = interiorChunks[i];
          if (!cf || cancelled) break;
          const gltf = await loadOne(cf, 55 + i * span, span);
          if (cancelled) {
            disposeObjectTree(gltf.scene);
            return;
          }
          registerAndTuneGltf(gltf, registry, cf);
          mountGroup.add(gltf.scene);
          markChunkLoaded(cf);
        }
        if (!cancelled) {
          setLoadingProgress(100, 'Ready');
          onAllChunksReady();
        }
      } catch (err) {
        if (!cancelled) {
          onLoadError(err instanceof Error ? err.message : String(err));
        }
      }
    })();

    return () => {
      cancelled = true;
      scene.remove(mountGroup);
      disposeObjectTree(mountGroup);
      dracoLoader.dispose();
    };
  }, [camera, contracts, gl, markChunkLoaded, onAllChunksReady, onLoadError, onShellReady, registry, scene, setLoadingProgress]);

  return null;
}
