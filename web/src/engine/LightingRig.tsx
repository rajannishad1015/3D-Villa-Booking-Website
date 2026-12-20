import { useEffect, useMemo } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { GpuTier, LightingPreset, SceneConfiguration } from '../types/contracts';
import type { SceneNodeRegistry } from './sceneRegistry';

interface LightingRigProps {
  preset: LightingPreset;
  gpuTier: GpuTier;
  sceneConfig: SceneConfiguration;
  registry: SceneNodeRegistry;
}

function createSkyGradientTexture(preset: LightingPreset): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    if (preset === 'twilight') {
      grad.addColorStop(0.0, '#0D1B38');
      grad.addColorStop(0.32, '#1E345E');
      grad.addColorStop(0.50, '#785A70');
      grad.addColorStop(0.56, '#D08B6B');
      grad.addColorStop(0.64, '#1B2840');
      grad.addColorStop(1.0, '#0B0E14');
    } else {
      grad.addColorStop(0.0, '#2C6CB5');
      grad.addColorStop(0.38, '#7EB4E2');
      grad.addColorStop(0.54, '#DCE9F5');
      grad.addColorStop(0.64, '#8FA1B2');
      grad.addColorStop(1.0, '#3C4652');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.needsUpdate = true;
  return tex;
}

export function LightingRig({ preset, gpuTier, sceneConfig, registry }: LightingRigProps) {
  const { gl, scene } = useThree();
  const activeCfg = sceneConfig.lightingPresets[preset];
  const tierKey = gpuTier === 'FALLBACK_STATIC' ? 'LOW' : gpuTier;
  const shadowSize = sceneConfig.gpuTiers[tierKey].shadowMapSize;
  const castShadow = shadowSize > 0;

  const skyTex = useMemo(() => createSkyGradientTexture(preset), [preset]);

  useEffect(() => {
    scene.background = skyTex;
    scene.fog = new THREE.Fog(
      preset === 'twilight' ? '#33314A' : '#BBD4EA',
      preset === 'twilight' ? 95 : 115,
      preset === 'twilight' ? 360 : 390,
    );
    scene.environmentIntensity = activeCfg.environmentIntensity;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = sceneConfig.renderer.toneMappingExposure[preset];
    return () => {
      scene.fog = null;
      skyTex.dispose();
    };
  }, [activeCfg.environmentIntensity, gl, preset, scene, sceneConfig.renderer.toneMappingExposure, skyTex]);

  useEffect(() => {
    for (const mat of registry.emissiveMaterials) {
      mat.toneMapped = false;
      mat.emissiveIntensity = activeCfg.coveLedEmissiveStrength;
      mat.needsUpdate = true;
    }
  }, [activeCfg.coveLedEmissiveStrength, registry]);

  const isTwilight = preset === 'twilight';
  const warmBounce = isTwilight ? 1.85 : 0.08;

  return (
    <group name="RIG_Lighting">
      <Environment key={preset} resolution={256} frames={1}>
        {isTwilight ? (
          <>
            <Lightformer form="ring" intensity={1.45} color="#5D7EC0" position={[0, 14, 0]} rotation={[Math.PI / 2, 0, 0]} scale={28} />
            <Lightformer form="rect" intensity={2.0} color="#E69B72" position={[-12, 3, -24]} scale={[42, 8, 1]} />
            <Lightformer form="rect" intensity={1.5} color="#FFBE73" position={[0, 2.5, 4]} scale={[18, 4, 1]} />
            <Lightformer form="rect" intensity={0.65} color="#1A263D" position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[40, 40, 1]} />
          </>
        ) : (
          <>
            <Lightformer form="ring" intensity={2.8} color="#CBE0F5" position={[0, 18, 0]} rotation={[Math.PI / 2, 0, 0]} scale={32} />
            <Lightformer form="circle" intensity={3.8} color="#FFF4DE" position={[-18, 16, 18]} scale={9} />
            <Lightformer form="rect" intensity={1.4} color="#FFFFFF" position={[16, 8, -12]} scale={[24, 12, 1]} />
            <Lightformer form="rect" intensity={1.1} color="#DDD6CA" position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[40, 40, 1]} />
          </>
        )}
      </Environment>

      {/* Primary Key Light (Moon / Sun) */}
      <directionalLight
        position={isTwilight ? [-18, 22, 16] : [-22, 26, 20]}
        color={activeCfg.keyLightColor}
        intensity={activeCfg.keyLightIntensity * (isTwilight ? 1.55 : 1.35)}
        castShadow={castShadow}
        shadow-mapSize={[Math.max(shadowSize, 512), Math.max(shadowSize, 512)]}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-near={2}
        shadow-camera-far={70}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />

      <hemisphereLight
        args={[
          isTwilight ? '#6E8CC2' : '#E3F0FF',
          isTwilight ? '#362922' : '#857E74',
          isTwilight ? 0.50 : 0.92,
        ]}
      />

      {/* Balanced non-shadow-casting warm architectural fill matching twilight coves (pier light softened to eliminate hot spot) */}
      <pointLight position={[-3.4, 3.2, 9.6]} color="#FFBE73" intensity={warmBounce * 2.2} distance={16} decay={2} />
      <pointLight position={[2.6, 2.8, 3.1]} color="#FFBC70" intensity={warmBounce * 10.0} distance={18} decay={2} />
      <pointLight position={[-8.2, 2.8, 2.2]} color="#FFBC70" intensity={warmBounce * 8.5} distance={16} decay={2} />
      <pointLight position={[5.2, 6.2, 2.0]} color="#FFC078" intensity={warmBounce * 9.5} distance={16} decay={2} />
      <pointLight position={[3.0, 9.6, -1.8]} color="#FFBE73" intensity={warmBounce * 8.5} distance={16} decay={2} />
      <pointLight position={[8.7, 3.1, 3.4]} color="#FFBC70" intensity={warmBounce * 7.5} distance={14} decay={2} />
      <pointLight position={[-9.6, 1.3, 9.5]} color="#FFC278" intensity={warmBounce * 4.5} distance={10} decay={2} />
    </group>
  );
}
