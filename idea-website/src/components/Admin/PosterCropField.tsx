'use client'

import { useField, useFormFields } from '@payloadcms/ui'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import type { Media } from '@/payload-types'
import { centeredPosterCrop, posterCropStyle, readPosterCrop } from '@/utilities/posterCrop'

export function PosterCropField({
  path,
  readOnly,
  imageField = 'image',
}: {
  path: string
  readOnly?: boolean
  imageField?: 'image' | 'landscapeImage'
}) {
  const { value, setValue } = useField({ path })
  const imageId = useFormFields(([fields]) => fields[imageField]?.value)
  const [preview, setPreview] = useState<{ id: string; url: string }>()
  const crop = readPosterCrop(value)
  const url = preview?.id === imageId ? preview?.url : undefined
  const isAlternate = imageField === 'landscapeImage'

  useEffect(() => {
    if (typeof imageId !== 'string') return
    const request = new AbortController()

    fetch(`/api/media/${encodeURIComponent(imageId)}?depth=0`, { signal: request.signal })
      .then((response) => response.ok ? (response.json() as Promise<Media>) : null)
      .then((image) => {
        const source = image?.sizes?.medium?.url || image?.url
        if (source) setPreview({ id: imageId, url: source })
      })
      .catch(() => {})

    return () => request.abort()
  }, [imageId])

  return (
    <fieldset className="idea-poster-crop" disabled={readOnly}>
      <legend>{isAlternate ? 'Crop the separate image' : 'Crop the main poster'}</legend>
      {!isAlternate && (
        <p>A separate landscape upload takes priority. The full poster stays on the event page.</p>
      )}
      {!url ? (
        <p>{isAlternate ? 'Add a separate image to preview its crop.' : 'Add an event poster to preview a crop.'}</p>
      ) : (
        <>
          <label>
            <input
              type="checkbox"
              checked={Boolean(crop)}
              onChange={(event) => setValue(event.target.checked ? centeredPosterCrop : null)}
            />
            {isAlternate ? 'Adjust the 16:9 crop' : 'Use a landscape crop'}
          </label>
          {crop && (
            <>
              <div className="idea-poster-crop__preview">
                <Image alt="Landscape crop preview" fill src={url} style={posterCropStyle(crop)} unoptimized />
              </div>
              <div className="idea-poster-crop__controls">
                <label>
                  Left to right
                  <input type="range" min="0" max="100" value={crop.x}
                    onChange={(event) => setValue({ ...crop, x: Number(event.target.value) })} />
                </label>
                <label>
                  Top to bottom
                  <input type="range" min="0" max="100" value={crop.y}
                    onChange={(event) => setValue({ ...crop, y: Number(event.target.value) })} />
                </label>
                <label>
                  Zoom
                  <input type="range" min="1" max="3" step="0.05" value={crop.zoom}
                    onChange={(event) => setValue({ ...crop, zoom: Number(event.target.value) })} />
                </label>
              </div>
            </>
          )}
        </>
      )}
    </fieldset>
  )
}
