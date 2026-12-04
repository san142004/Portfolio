/**
 * Check WebGL 2 at the point of activation. The scene owns its own context.
 */
export function supportsWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2')
    if (!context) return false
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

export const MACHINED_FOLD_BUDGETS = {
  staticStillMaxBytes: 140 * 1024,
  deferredSceneMaxBytes: 200 * 1024,
} as const
