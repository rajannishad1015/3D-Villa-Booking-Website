import { useEffect, useMemo, useRef } from 'react';
import { MeshReflectorMaterial } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { GpuTier, LightingPreset, SceneConfiguration } from '../types/contracts';
import type { SceneNodeRegistry } from './sceneRegistry';
import { prefersReducedMotion } from './gpuTierDetector';

interface PoolReflectorProps {
  gpuTier: GpuTier;
  preset: LightingPreset;
  sceneConfig: SceneConfiguration;
  registry: SceneNodeRegistry;
  ready: boolean;
}

function createRippleNormalTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const img = ctx.createImageData(size, size);
    const d = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = (x / size) * Math.PI * 2;
        const v = (y / size) * Math.PI * 2;
        const dx = Math.cos(u * 3 + Math.sin(v * 2) * 0.6) * 0.25 + Math.cos(u * 7 - v * 3) * 0.1;
        const dy = Math.sin(v * 4 + Math.cos(u * 2) * 0.6) * 0.25 + Math.sin(u * 5 + v * 6) * 0.1;
        const idx = (y * size + x) * 4;
        d[idx] = Math.round((dx * 0.5 + 0.5) * 255);
        d[idx + 1] = Math.round((dy * 0.5 + 0.5) * 255);
        d[idx + 2] = 255;
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 3);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

export function PoolReflector({ gpuTier, preset, sceneConfig, registry, ready }: PoolReflectorProps) {
  const tierKey = gpuTier === 'FALLBACK_STATIC' ? 'LOW' : gpuTier;
  const reflRes = sceneConfig.gpuTiers[tierKey].planarReflectionResolution;
  const rippleTex = useMemo(() => createRippleNormalTexture(), []);
  const reducedMotion = useMemo(() => prefersReducedMotion(), []);
  const normalScaleVec = useMemo(() => new THREE.Vector2(0.08, 0.08), []);

  const boundsRef = useRef<{ center: [number, number, number]; size: [number, number] } | null>(null);
  if (ready && registry.poolWaterMesh && !boundsRef.current) {
    registry.poolWaterMesh.updateWorldMatrix(true, false);
    const box = new THREE.Box3().setFromObject(registry.poolWaterMesh);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    boundsRef.current = {
      center: [center.x, center.y + 0.004, center.z],
      size: [Math.max(size.x, 1), Math.max(size.z, 1)],
    };
  }

  useEffect(() => {
    if (ready && registry.poolWaterMesh) {
      registry.poolWaterMesh.visible = false;
    }
    return () => {
      rippleTex.dispose();
    };
  }, [ready, registry, rippleTex]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const step = Math.min(delta, 0.05) * 0.015;
    rippleTex.offset.x = (rippleTex.offset.x + step) % 1;
    rippleTex.offset.y = (rippleTex.offset.y + step * 0.6) % 1;
  });

  if (!ready || !boundsRef.current) return null;

  const { center, size } = boundsRef.current;
  const waterTint = preset === 'twilight' ? '#123A52' : '#256F94';

  return (
    <mesh
      name="FX_Pool_PlanarReflector"
      position={center}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow={false}
    >
      <planeGeometry args={[size[0], size[1]]} />
      {reflRes > 0 ? (
        <MeshReflectorMaterial
          resolution={reflRes}
          blur={[180, 60]}
          mixBlur={0.35}
          mixStrength={preset === 'twilight' ? 1.55 : 1.0}
          mirror={preset === 'twilight' ? 0.72 : 0.58}
          color={waterTint}
          roughness={0.05}
          metalness={0.18}
          normalMap={rippleTex}
          normalScale={normalScaleVec}
        />
      ) : (
        <meshStandardMaterial
          color={waterTint}
          roughness={0.04}
          metalness={0.45}
          normalMap={rippleTex}
          normalScale={normalScaleVec}
          transparent
          opacity={0.86}
        />
      )}
    </mesh>
  );
}
