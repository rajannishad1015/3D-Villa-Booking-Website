import { useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { LoadedContracts } from '../../lib/loadContracts';
import { useVillaStore } from '../../store/useVillaStore';
import { LightingRig } from '../../engine/LightingRig';
import { PoolReflector } from '../../engine/PoolReflector';
import { PostProcessingRig } from '../../engine/PostProcessingRig';
import { SceneLoader } from '../../engine/SceneLoader';
import { CameraRig } from '../../engine/CameraRig';
import { InteractionManager } from '../../engine/InteractionManager';
import { detectGpuTier } from '../../engine/gpuTierDetector';
import type { SceneNodeRegistry } from '../../engine/sceneRegistry';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import { StaticFallback } from './StaticFallback';

interface ViewportCanvasProps {
  contracts: LoadedContracts;
  registry: SceneNodeRegistry;
  resetToken: number;
  onAllChunksReady?: () => void;
}

export function ViewportCanvas({ contracts, registry, resetToken, onAllChunksReady }: ViewportCanvasProps) {
  const gpuTier = useVillaStore((s) => s.gpuTier);
  const gpuTierOverride = useVillaStore((s) => s.gpuTierOverride);
  const setGpuTier = useVillaStore((s) => s.setGpuTier);
  const lightingPreset = useVillaStore((s) => s.lightingPreset);
  const activeZoneId = useVillaStore((s) => s.activeZoneId);
  const setShellReady = useVillaStore((s) => s.setShellReady);
  const isShellReady = useVillaStore((s) => s.isShellReady);
  const webglError = useVillaStore((s) => s.webglError);
  const setWebglError = useVillaStore((s) => s.setWebglError);

  const [tabHidden, setTabHidden] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const detected = detectGpuTier(gpuTierOverride);
    setGpuTier(detected);
  }, [gpuTierOverride, setGpuTier]);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const handleShellReady = useCallback(() => setShellReady(true), [setShellReady]);
  const handleAllChunksReady = useCallback(() => onAllChunksReady?.(), [onAllChunksReady]);
  const handleLoadError = useCallback((err: string) => setWebglError(err), [setWebglError]);

  if (gpuTier === 'FALLBACK_STATIC' || webglError) {
    return (
      <StaticFallback
        assetBaseUrl={contracts.assetBaseUrl}
        reason={webglError ?? 'WebGL2 acceleration unavailable on this device.'}
        onRetry={() => {
          setWebglError(null);
          setContextLost(false);
          setRetryKey((k) => k + 1);
        }}
      />
    );
  }

  const tierCfg = contracts.sceneConfig.gpuTiers[gpuTier];
  const dprMax = tierCfg.maxPixelRatio;

  return (
    <div
      className="fixed inset-0 h-[100dvh] w-screen"
      style={{ background: 'var(--color-surfaces-canvas-backdrop)', zIndex: 'var(--z-canvas3-d)' }}
    >
      <WebGLErrorBoundary
        fallback={(msg) => (
          <StaticFallback
            assetBaseUrl={contracts.assetBaseUrl}
            reason={msg}
            onRetry={() => setRetryKey((k) => k + 1)}
          />
        )}
      >
        <Canvas
          key={retryKey}
          role="img"
          aria-label="Interactive 3D Twilight Luxury Modern Villa. Use the zone navigation bar or floor plan controls to explore rooms."
          shadows={tierCfg.shadowMapSize > 0 ? 'soft' : false}
          dpr={[1, dprMax]}
          frameloop={tabHidden ? 'never' : 'always'}
          camera={{ fov: 39.6, near: 0.1, far: 600, position: [-12.8, 2.55, 23.4] }}
          gl={{
            antialias: !tierCfg.postProcessingEnabled,
            powerPreference: contracts.sceneConfig.renderer.powerPreference,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: contracts.sceneConfig.renderer.toneMappingExposure[lightingPreset],
            outputColorSpace: THREE.SRGBColorSpace,
          }}
          onCreated={({ gl }) => {
            const dom = gl.domElement;
            const onLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const onRestored = () => {
              setContextLost(false);
            };
            dom.addEventListener('webglcontextlost', onLost, false);
            dom.addEventListener('webglcontextrestored', onRestored, false);
          }}
        >
          <LightingRig
            preset={lightingPreset}
            gpuTier={gpuTier}
            sceneConfig={contracts.sceneConfig}
            registry={registry}
          />
          <SceneLoader
            contracts={contracts}
            registry={registry}
            onShellReady={handleShellReady}
            onAllChunksReady={handleAllChunksReady}
            onLoadError={handleLoadError}
          />
          <PoolReflector
            gpuTier={gpuTier}
            preset={lightingPreset}
            sceneConfig={contracts.sceneConfig}
            registry={registry}
            ready={isShellReady}
          />
          <CameraRig
            activeZoneId={activeZoneId}
            objectMapping={contracts.objectMapping}
            sceneConfig={contracts.sceneConfig}
            registry={registry}
            ready={isShellReady}
            resetToken={resetToken}
          />
          <InteractionManager registry={registry} ready={isShellReady} />
          <PostProcessingRig
            gpuTier={gpuTier}
            preset={lightingPreset}
            sceneConfig={contracts.sceneConfig}
          />
        </Canvas>
      </WebGLErrorBoundary>

      {contextLost ? (
        <div
          className="hud-glass-elevated fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full px-5 py-2 text-xs"
          style={{ zIndex: 'var(--z-critical-error-modal)', color: 'var(--color-text-primary)' }}
        >
          Restoring 3D graphics context...
        </div>
      ) : null}
    </div>
  );
}
