import { useEffect, useMemo, useRef, type ComponentRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ObjectMapping, SceneConfiguration } from '../types/contracts';
import type { SceneNodeRegistry } from './sceneRegistry';
import { prefersReducedMotion } from './gpuTierDetector';
import { useVillaStore } from '../store/useVillaStore';

type OrbitControlsImpl = ComponentRef<typeof OrbitControls>;

interface CameraRigProps {
  activeZoneId: string;
  objectMapping: ObjectMapping;
  sceneConfig: SceneConfiguration;
  registry: SceneNodeRegistry;
  ready: boolean;
  resetToken: number;
}

export function CameraRig({ activeZoneId, objectMapping, sceneConfig, registry, ready, resetToken }: CameraRigProps) {
  const { camera, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const flightRef = useRef<{
    active: boolean;
    elapsed: number;
    duration: number;
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startTarget: THREE.Vector3;
    endTarget: THREE.Vector3;
    startFov: number;
    endFov: number;
  }>({
    active: false,
    elapsed: 0,
    duration: 1.6,
    startPos: new THREE.Vector3(),
    endPos: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
    startFov: 40,
    endFov: 40,
  });
  const initializedRef = useRef(false);
  const reducedMotion = useMemo(() => prefersReducedMotion(), []);
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpTgt = useMemo(() => new THREE.Vector3(), []);

  const sofaExplodeActive = useVillaStore((s) => s.sofaExplodeProgress > 0.02);
  const activeZone = useMemo(
    () =>
      objectMapping.zones.find((z) => z.zoneId === activeZoneId) ??
      objectMapping.zones[0],
    [activeZoneId, objectMapping.zones],
  );

  useEffect(() => {
    if (!ready || !activeZone) return;
    const useSofaCam = activeZoneId === 'ZONE_LIVING_ROOM' && sofaExplodeActive;
    const camName = useSofaCam ? 'CAM_Detail_Sofa' : activeZone.cameraNode;
    const tgtName = useSofaCam ? 'TARGET_Detail_Sofa' : activeZone.targetNode;
    const camNode = registry.cameras.get(camName) ?? registry.cameras.get(activeZone.cameraNode);
    const tgtNode = registry.targets.get(tgtName) ?? registry.targets.get(activeZone.targetNode);
    if (!camNode || !tgtNode) return;

    camNode.updateWorldMatrix(true, false);
    tgtNode.updateWorldMatrix(true, false);
    camNode.getWorldPosition(tmpPos);
    tgtNode.getWorldPosition(tmpTgt);

    const isPortrait = size.height > size.width;
    const fovBoost = isPortrait ? sceneConfig.cameraRig.mobileFovBoostDeg : 0;
    const targetFov = camNode.fov + fovBoost;
    const persp = camera as THREE.PerspectiveCamera;

    if (!initializedRef.current || reducedMotion) {
      initializedRef.current = true;
      camera.position.copy(tmpPos);
      if (controlsRef.current) {
        controlsRef.current.target.copy(tmpTgt);
        controlsRef.current.update();
      } else {
        camera.lookAt(tmpTgt);
      }
      persp.fov = targetFov;
      persp.updateProjectionMatrix();
      flightRef.current.active = false;
      return;
    }

    const fl = flightRef.current;
    fl.active = true;
    fl.elapsed = 0;
    fl.duration = sceneConfig.cameraRig.flightDurationMs / 1000;
    fl.startPos.copy(camera.position);
    fl.endPos.copy(tmpPos);
    fl.startTarget.copy(controlsRef.current?.target ?? tmpTgt);
    fl.endTarget.copy(tmpTgt);
    fl.startFov = persp.fov;
    fl.endFov = targetFov;
  }, [activeZone, activeZoneId, camera, ready, reducedMotion, registry, resetToken, sceneConfig.cameraRig, size.height, size.width, sofaExplodeActive, tmpPos, tmpTgt]);

  useFrame((_, delta) => {
    const fl = flightRef.current;
    if (!fl.active || !controlsRef.current) return;
    fl.elapsed += Math.min(delta, 0.05);
    const rawT = Math.min(1, fl.elapsed / Math.max(fl.duration, 0.05));
    // Smooth cubic ease-in-out
    const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

    camera.position.lerpVectors(fl.startPos, fl.endPos, t);
    controlsRef.current.target.lerpVectors(fl.startTarget, fl.endTarget, t);
    controlsRef.current.update();

    const persp = camera as THREE.PerspectiveCamera;
    persp.fov = THREE.MathUtils.lerp(fl.startFov, fl.endFov, t);
    persp.updateProjectionMatrix();

    if (rawT >= 1) {
      fl.active = false;
    }
  });

  const limits = activeZone?.orbitLimits;
  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={sceneConfig.cameraRig.dampingFactor}
      enablePan={false}
      minPolarAngle={THREE.MathUtils.degToRad(limits?.minPolarDeg ?? 35)}
      maxPolarAngle={THREE.MathUtils.degToRad(limits?.maxPolarDeg ?? 88)}
      minAzimuthAngle={limits ? THREE.MathUtils.degToRad(limits.minAzimuthDeg) : -Infinity}
      maxAzimuthAngle={limits ? THREE.MathUtils.degToRad(limits.maxAzimuthDeg) : Infinity}
      minDistance={limits?.minDistanceM ?? 4}
      maxDistance={limits?.maxDistanceM ?? 40}
      onStart={() => {
        flightRef.current.active = false;
      }}
    />
  );
}
