import { EffectComposer, Bloom, SMAA, Vignette } from '@react-three/postprocessing';
import type { GpuTier, LightingPreset, SceneConfiguration } from '../types/contracts';

interface PostProcessingRigProps {
  gpuTier: GpuTier;
  preset: LightingPreset;
  sceneConfig: SceneConfiguration;
}

export function PostProcessingRig({ gpuTier, preset, sceneConfig }: PostProcessingRigProps) {
  const bloomCfg = sceneConfig.postProcessing.selectiveBloom;
  const smaaCfg = sceneConfig.postProcessing.smaa;

  const enableBloom = bloomCfg.enabledOnTiers.includes(gpuTier);
  if (!enableBloom) return null;

  const enableSmaa = smaaCfg.enabledOnTiers.includes(gpuTier);
  const intensity = sceneConfig.lightingPresets[preset].emissiveBloomIntensity;

  return (
    <EffectComposer multisampling={enableSmaa ? 0 : 4}>
      <Bloom
        mipmapBlur={bloomCfg.mipmapBlur}
        luminanceThreshold={bloomCfg.luminanceThreshold}
        luminanceSmoothing={bloomCfg.luminanceSmoothing}
        intensity={intensity}
      />
      <Vignette offset={0.28} darkness={preset === 'twilight' ? 0.42 : 0.22} />
      {enableSmaa ? <SMAA /> : <></>}
    </EffectComposer>
  );
}
