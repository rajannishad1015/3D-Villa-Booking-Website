import * as THREE from 'three';

export interface SceneNodeRegistry {
  rootGroups: Map<string, THREE.Object3D>;
  cameras: Map<string, THREE.PerspectiveCamera>;
  targets: Map<string, THREE.Object3D>;
  hotspots: Map<string, THREE.Object3D>;
  proxies: Map<string, THREE.Mesh>;
  sofaParts: Map<string, THREE.Object3D>;
  animations: Map<string, THREE.AnimationClip>;
  emissiveMaterials: THREE.MeshStandardMaterial[];
  poolWaterMesh: THREE.Mesh | null;
}

export function createEmptyRegistry(): SceneNodeRegistry {
  return {
    rootGroups: new Map(),
    cameras: new Map(),
    targets: new Map(),
    hotspots: new Map(),
    proxies: new Map(),
    sofaParts: new Map(),
    animations: new Map(),
    emissiveMaterials: [],
    poolWaterMesh: null,
  };
}

export function disposeObjectTree(root: THREE.Object3D): void {
  const disposedGeoms = new Set<THREE.BufferGeometry>();
  const disposedMats = new Set<THREE.Material>();
  const disposedTex = new Set<THREE.Texture>();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry && !disposedGeoms.has(mesh.geometry)) {
      disposedGeoms.add(mesh.geometry);
      mesh.geometry.dispose();
    }
    const rawMats = mesh.material;
    if (!rawMats) return;
    const matList = Array.isArray(rawMats) ? rawMats : [rawMats];
    for (const mat of matList) {
      if (disposedMats.has(mat)) continue;
      disposedMats.add(mat);
      const std = mat as THREE.MeshStandardMaterial;
      for (const tex of [
        std.map,
        std.normalMap,
        std.roughnessMap,
        std.metalnessMap,
        std.aoMap,
        std.emissiveMap,
        std.alphaMap,
      ]) {
        if (tex && !disposedTex.has(tex)) {
          disposedTex.add(tex);
          tex.dispose();
        }
      }
      mat.dispose();
    }
  });
}
