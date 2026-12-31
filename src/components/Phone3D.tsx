import '@google/model-viewer'
import { useEffect, useRef } from 'react'
import type { ModelViewerElement as GoogleModelViewerElement } from '@google/model-viewer'

interface Phone3DProps {
  src: string
  poster?: string
  alt?: string
  height?: string | number
  interactive?: boolean
  initialOrbit?: string
  colorTint?: string
  colorableMaterialNames?: readonly string[]
}

type ModelViewerElement = GoogleModelViewerElement

export default function Phone3D({
  src,
  poster,
  alt,
  height = '320px',
  interactive = true,
  initialOrbit = '0deg 75deg auto',
  colorTint,
  colorableMaterialNames,
}: Phone3DProps) {
  const resolvedHeight = typeof height === 'number' ? `${height}px` : height
  const viewerRef = useRef<ModelViewerElement>(null)
  const originalColorFactors = useRef(new Map<object, [number, number, number, number]>())

  useEffect(() => {
    if (!colorableMaterialNames?.length) return

    const viewer = viewerRef.current
    if (!viewer) return

    const materialNames = new Set(colorableMaterialNames)
    const updateMaterialColors = () => {
      for (const material of viewer.model?.materials ?? []) {
        if (!materialNames.has(material.name)) continue

        let originalColor = originalColorFactors.current.get(material)
        if (!originalColor) {
          const factor = material.pbrMetallicRoughness.baseColorFactor
          originalColor = [factor[0], factor[1], factor[2], factor[3]]
          originalColorFactors.current.set(material, originalColor)
        }

        material.pbrMetallicRoughness.setBaseColorFactor(colorTint ?? originalColor)
      }
    }

    viewer.addEventListener('load', updateMaterialColors)
    updateMaterialColors()
    return () => viewer.removeEventListener('load', updateMaterialColors)
  }, [colorableMaterialNames, colorTint])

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

  const usesMaterialColor = Boolean(colorableMaterialNames?.length)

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
          filter: colorTint && !usesMaterialColor ? 'saturate(1.15)' : undefined,
        }}
      />
      {colorTint && !usesMaterialColor && (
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
