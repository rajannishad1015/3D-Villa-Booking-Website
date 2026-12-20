import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useVillaStore } from '../store/useVillaStore';
import type { SceneNodeRegistry } from './sceneRegistry';

interface InteractionManagerProps {
  registry: SceneNodeRegistry;
  ready: boolean;
}

export function InteractionManager({ registry, ready }: InteractionManagerProps) {
  const { scene, camera, gl } = useThree();
  const animationStates = useVillaStore((s) => s.animationStates);
  const sofaExplodeProgress = useVillaStore((s) => s.sofaExplodeProgress);
  const loadedChunks = useVillaStore((s) => s.loadedChunks);
  const setAnimationState = useVillaStore((s) => s.setAnimationState);
  const setActiveZone = useVillaStore((s) => s.setActiveZone);
  const setComponentShowcaseOpen = useVillaStore((s) => s.setComponentShowcaseOpen);

  const chunkCount = Object.keys(loadedChunks).length;
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionsRef = useRef<Map<string, THREE.AnimationAction>>(new Map());
  const sofaDurationRef = useRef<number>(2.2);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const ndc = useMemo(() => new THREE.Vector2(), []);

  useEffect(() => {
    if (!ready) return;
    const mixer = mixerRef.current ?? new THREE.AnimationMixer(scene);
    mixerRef.current = mixer;
    const actions = actionsRef.current;

    // Incrementally bind clips as background GLB chunks arrive (so ANIM_Sofa_ExplodeView registers cleanly!)
    for (const [name, clip] of registry.animations.entries()) {
      if (actions.has(name)) continue;
      const action = mixer.clipAction(clip);
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = true;
      action.enabled = true;
      action.setEffectiveWeight(1);
      action.play();
      action.paused = true;
      if (name === 'ANIM_Sofa_ExplodeView') {
        sofaDurationRef.current = clip.duration || 2.2;
        action.time = useVillaStore.getState().sofaExplodeProgress * sofaDurationRef.current;
      } else {
        action.time = 0;
      }
      actions.set(name, action);
    }
    mixer.update(0);
  }, [chunkCount, ready, registry, scene]);

  useEffect(() => {
    const actions = actionsRef.current;
    return () => {
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
        mixerRef.current.uncacheRoot(scene);
        mixerRef.current = null;
      }
      actions.clear();
    };
  }, [scene]);

  // Toggle Garage Door & Sliding Glass Door
  useEffect(() => {
    for (const clipName of ['ANIM_GarageDoor_Open', 'ANIM_SlidingGlass_Open'] as const) {
      const action = actionsRef.current.get(clipName);
      if (!action) continue;
      const state = animationStates[clipName];
      if (state === 'OPEN') {
        action.enabled = true;
        action.setEffectiveWeight(1);
        action.paused = false;
        action.timeScale = 1;
        if (action.time >= action.getClip().duration) action.time = 0;
        action.play();
      } else if (state === 'CLOSED') {
        action.enabled = true;
        action.setEffectiveWeight(1);
        action.paused = false;
        action.timeScale = -1;
        if (action.time <= 0) action.time = action.getClip().duration;
        action.play();
      }
    }
  }, [animationStates, chunkCount]);

  // Scrub Exploded Sofa animation directly (0..1)
  useEffect(() => {
    const action = actionsRef.current.get('ANIM_Sofa_ExplodeView');
    if (!action || !mixerRef.current) return;
    action.enabled = true;
    action.setEffectiveWeight(1);
    action.paused = true;
    action.time = Math.max(0, Math.min(1, sofaExplodeProgress)) * sofaDurationRef.current;
    mixerRef.current.update(0);
  }, [sofaExplodeProgress, chunkCount]);

  // Click raycasting ONLY against lightweight invisible INT_* hit proxies
  useEffect(() => {
    if (!ready) return;
    const dom = gl.domElement;

    const onDown = (e: PointerEvent) => {
      pointerDownPos.current = { x: e.clientX, y: e.clientY };
    };
    const onUp = (e: PointerEvent) => {
      if (!pointerDownPos.current) return;
      const dx = e.clientX - pointerDownPos.current.x;
      const dy = e.clientY - pointerDownPos.current.y;
      pointerDownPos.current = null;
      if (Math.hypot(dx, dy) > 6) return;

      const rect = dom.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);

      const targets = Array.from(registry.proxies.values());
      const hits = raycaster.intersectObjects(targets, false);
      const hitName = hits[0]?.object.name;
      if (!hitName) return;

      if (hitName === 'INT_Garage_MainDoor') {
        const cur = useVillaStore.getState().animationStates.ANIM_GarageDoor_Open;
        setAnimationState('ANIM_GarageDoor_Open', cur === 'OPEN' ? 'CLOSED' : 'OPEN');
      } else if (hitName === 'INT_Living_SlidingGlass') {
        const cur = useVillaStore.getState().animationStates.ANIM_SlidingGlass_Open;
        setAnimationState('ANIM_SlidingGlass_Open', cur === 'OPEN' ? 'CLOSED' : 'OPEN');
      } else if (hitName === 'INT_Living_SofaMain') {
        setActiveZone('ZONE_LIVING_ROOM', 'GROUND');
        setComponentShowcaseOpen(true);
      }
    };

    dom.addEventListener('pointerdown', onDown);
    dom.addEventListener('pointerup', onUp);
    return () => {
      dom.removeEventListener('pointerdown', onDown);
      dom.removeEventListener('pointerup', onUp);
    };
  }, [camera, gl.domElement, ndc, raycaster, ready, registry.proxies, setActiveZone, setAnimationState, setComponentShowcaseOpen]);

  useFrame((_, delta) => {
    const mixer = mixerRef.current;
    if (!mixer) return;
    const sofaAction = actionsRef.current.get('ANIM_Sofa_ExplodeView');
    if (sofaAction) {
      sofaAction.paused = true;
      sofaAction.time =
        Math.max(0, Math.min(1, useVillaStore.getState().sofaExplodeProgress)) *
        sofaDurationRef.current;
    }
    mixer.update(Math.min(delta, 0.05));
  });

  return null;
}
