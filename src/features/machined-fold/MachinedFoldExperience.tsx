import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import { Button } from '@/components/ui/Button'
import { heroContent } from '@/content/home'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { supportsWebGL } from '@/lib/webgl'
import './machined-fold.css'

type SceneMode = 'still' | 'loading' | 'interactive' | 'unsupported' | 'failed'
const interactiveMedia = '(min-width: 768px) and (pointer: fine)'

function allowsInteractiveViewport() {
  return typeof window.matchMedia === 'function' && window.matchMedia(interactiveMedia).matches
}

function subscribeToViewport(notify: () => void) {
  if (typeof window.matchMedia !== 'function') return () => {}
  const media = window.matchMedia(interactiveMedia)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

function staticViewport() {
  return false
}

const defaultPoster = '/assets/images/machined-fold-origin'
const mobilePoster = '/assets/images/machined-fold-mobile'
const tabletPoster = '/assets/images/machined-fold-wide'
const imageSources = [
  { media: '(max-width: 767px)', avifSrc: mobilePoster + '.avif', webpSrc: mobilePoster + '.webp' },
  { media: '(max-width: 1023px)', avifSrc: tabletPoster + '.avif', webpSrc: tabletPoster + '.webp' },
]

export function MachinedFoldExperience() {
  const [mode, setMode] = useState<SceneMode>('still')
  const finePointer = useSyncExternalStore(subscribeToViewport, allowsInteractiveViewport, staticViewport)
  const reducedMotion = usePrefersReducedMotion()
  const eligible = finePointer && !reducedMotion
  const sceneHost = useRef<HTMLDivElement>(null)
  const enableControl = useRef<HTMLButtonElement>(null)
  const [requested, setRequested] = useState(false)
  const active = requested && eligible
  const visibleMode = eligible ? mode : 'still'

  useEffect(() => {
    if (!active || !sceneHost.current) return
    const host = sceneHost.current
    let cancelled = false
    let dispose: (() => void) | undefined

    const fail = () => {
      if (cancelled) return
      setMode('failed')
      setRequested(false)
    }

    void import('./scene').then(({ mountMachinedFold }) => {
      if (cancelled) return
      dispose = mountMachinedFold(host, {
        onReady: () => {
          if (!cancelled) setMode('interactive')
        },
        onError: fail,
      })
    }).catch(fail)

    return () => {
      cancelled = true
      dispose?.()
    }
  }, [active])

  useEffect(() => {
    if (eligible) return
    const reset = () => {
      setRequested(false)
      setMode('still')
    }
    // The active scene is already masked and unmounted when eligibility changes.
    // Reset the stored intent on the next frame so a later preference change stays still.
    const frame = window.requestAnimationFrame(reset)
    return () => window.cancelAnimationFrame(frame)
  }, [eligible])

  function explore() {
    if (!eligible || requested || mode === 'unsupported') return
    if (!supportsWebGL()) {
      setMode('unsupported')
      return
    }
    setMode('loading')
    setRequested(true)
  }

  function showStill() {
    if (!active) return
    setRequested(false)
    setMode('still')
    enableControl.current?.focus()
  }

  const isLive = active && visibleMode === 'interactive'
  const hasError = visibleMode === 'failed' || visibleMode === 'unsupported'
  const controls = [
    {
      label: heroContent.artControls.enable3d,
      ref: enableControl,
      pressed: isLive,
      blocked: active || visibleMode === 'unsupported',
      action: explore,
    },
    {
      label: heroContent.artControls.showStill,
      pressed: !isLive,
      blocked: !active,
      action: showStill,
    },
  ]

  return (
    <figure className="machined-fold" data-mode={visibleMode}>
      <div className="machined-fold__viewport">
        <ResponsiveImage
          src={defaultPoster + '.webp'}
          avifSrc={defaultPoster + '.avif'}
          webpSrc={defaultPoster + '.webp'}
          sources={imageSources}
          width={1024}
          height={1024}
          loading="eager"
          fetchPriority="high"
          alt="Machined Fold, a brushed silver strip shaped by two smooth bends"
          className="machined-fold__poster"
          imgClassName="machined-fold__image"
        />
        {active && <div ref={sceneHost} className="machined-fold__scene" data-machined-fold-scene aria-hidden="true" />}
      </div>
      <figcaption className="machined-fold__bar">
        <span className="machined-fold__status" role="status">
          {visibleMode === 'loading' && 'Loading 3D…'}
          {isLive && 'Machined Fold · 3D'}
          {hasError && 'The interactive view is unavailable. The still image is shown.'}
          {visibleMode === 'still' && 'Machined Fold · Still'}
        </span>
        {eligible && (
          <div className="machined-fold__controls" aria-label="Machined Fold artwork mode" role="group">
            {controls.map(control => (
              <Button
                key={control.label}
                ref={control.ref}
                variant="secondary"
                size="compact"
                aria-pressed={control.pressed}
                aria-disabled={control.blocked || undefined}
                onClick={control.action}
              >
                {control.label}
              </Button>
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  )
}
