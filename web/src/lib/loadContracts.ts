import { useEffect, useState } from 'react';
import type {
  AssetManifest,
  ObjectMapping,
  ProjectConfig,
  SceneConfiguration,
} from '../types/contracts';

export interface LoadedContracts {
  projectConfig: ProjectConfig;
  objectMapping: ObjectMapping;
  sceneConfig: SceneConfiguration;
  assetManifest: AssetManifest;
  assetBaseUrl: string;
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export function useLoadedContracts(): {
  contracts: LoadedContracts | null;
  error: string | null;
} {
  const [contracts, setContracts] = useState<LoadedContracts | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [projectConfig, objectMapping, sceneConfig] = await Promise.all([
          fetchJson<ProjectConfig>('/contracts/project-config.json'),
          fetchJson<ObjectMapping>('/contracts/object-mapping.json'),
          fetchJson<SceneConfiguration>('/contracts/scene-configuration.json'),
        ]);
        const assetBaseUrl = `/assets/v${projectConfig.activeAssetVersion}`;
        const assetManifest = await fetchJson<AssetManifest>(`${assetBaseUrl}/asset-manifest.json`);
        if (active) {
          setContracts({
            projectConfig,
            objectMapping,
            sceneConfig,
            assetManifest,
            assetBaseUrl,
          });
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : String(err));
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { contracts, error };
}
