import type { GpuTier } from '../types/contracts';

export function detectGpuTier(override?: GpuTier | null): GpuTier {
  if (override) return override;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return 'LOW';
  }

  const params = new URLSearchParams(window.location.search);
  const queryTier = params.get('gpu');
  if (
    queryTier === 'HIGH' ||
    queryTier === 'MEDIUM' ||
    queryTier === 'LOW' ||
    queryTier === 'FALLBACK_STATIC'
  ) {
    return queryTier;
  }

  const canvas = document.createElement('canvas');
  let gl: WebGL2RenderingContext | null = null;
  try {
    gl = canvas.getContext('webgl2', { powerPreference: 'high-performance' });
  } catch {
    return 'FALLBACK_STATIC';
  }

  if (!gl) {
    return 'FALLBACK_STATIC';
  }

  const maxTexSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) ?? 0);
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const rendererStr = dbg
    ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? '').toLowerCase()
    : '';

  const isSoftware =
    rendererStr.includes('swiftshader') ||
    rendererStr.includes('llvmpipe') ||
    rendererStr.includes('software rasterizer');
  const allowSoftwareForQa = params.get('allowSoftware') === '1';

  if (isSoftware && !allowSoftwareForQa) {
    return 'FALLBACK_STATIC';
  }

  const isMobile = /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent);
  const deviceMem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;

  // Release probe context promptly
  const loseExt = gl.getExtension('WEBGL_lose_context');
  loseExt?.loseContext();

  if (isSoftware && allowSoftwareForQa) {
    return 'LOW';
  }
  if (maxTexSize < 4096 || deviceMem <= 4) {
    return 'LOW';
  }
  if (isMobile || rendererStr.includes('intel') || rendererStr.includes('uhd')) {
    return 'MEDIUM';
  }
  return maxTexSize >= 8192 ? 'HIGH' : 'MEDIUM';
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
