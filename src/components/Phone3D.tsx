import '@google/model-viewer'
import { useEffect, useRef } from 'react'

interface Phone3DProps {
  src: string
  poster?: string
  alt?: string
  height?: string | number
  interactive?: boolean
  initialOrbit?: string
  colorTint?: string
}

type ModelViewerElement = HTMLElement & {
  cameraOrbit: string
  cameraTarget: string
}

export default function Phone3D({
  src,
  poster,
  alt,
  height = '320px',
  interactive = true,
  initialOrbit = '0deg 75deg auto',
  colorTint,
}: Phone3DProps) {
  const resolvedHeight = typeof height === 'number' ? `${height}px` : height
  const viewerRef = useRef<ModelViewerElement>(null)

  useEffect(() => {
    if (!interactive) return

    const viewer = viewerRef.current
    if (!viewer) return

    const resetCamera = () => {
      viewer.cameraOrbit = initialOrbit
      viewer.cameraTarget = 'auto auto auto'
    }

    viewer.addEventListener('pointerup', resetCamera)
    viewer.addEventListener('pointercancel', resetCamera)
    viewer.addEventListener('mouseup', resetCamera)
    viewer.addEventListener('touchend', resetCamera)

    return () => {
      viewer.removeEventListener('pointerup', resetCamera)
      viewer.removeEventListener('pointercancel', resetCamera)
      viewer.removeEventListener('mouseup', resetCamera)
      viewer.removeEventListener('touchend', resetCamera)
    }
  }, [initialOrbit, interactive])

  return (
    <div style={{ position: 'relative', width: '100%', height: resolvedHeight }}>
      <model-viewer
        ref={viewerRef}
        src={src}
        poster={poster}
        alt={alt}
        camera-controls={interactive ? true : undefined}
        camera-orbit={initialOrbit}
        camera-target="auto auto auto"
        interaction-prompt={interactive ? undefined : 'none'}
        shadow-intensity="1"
        style={{
          width: '100%',
          height: '100%',
          background: 'transparent',
          pointerEvents: interactive ? undefined : 'none',
          filter: colorTint ? 'saturate(1.15)' : undefined,
        }}
      />
      {colorTint && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: colorTint,
            mixBlendMode: 'color',
            opacity: 0.22,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  )
}
