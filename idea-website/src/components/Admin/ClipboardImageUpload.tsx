'use client'

import { toast, Upload, UploadField, useDocumentInfo } from '@payloadcms/ui'
import type { UploadFieldClientProps } from 'payload'
import { useRef, type ClipboardEvent, type ReactNode } from 'react'

function ClipboardImageUpload({ children }: { children: ReactNode }) {
  const area = useRef<HTMLDivElement>(null)

  function addImage(file: File) {
    const dropzone = area.current?.querySelector('.dropzone')
    if (!dropzone) return

    // Send the image through Payload's normal paste handler and upload preview.
    const clipboardData = new DataTransfer()
    clipboardData.items.add(file)
    dropzone.dispatchEvent(new ClipboardEvent('paste', { clipboardData, cancelable: true }))
  }

  function pasteImage(event: ClipboardEvent<HTMLButtonElement>) {
    const image = Array.from(event.clipboardData.files).find((file) => file.type.startsWith('image/'))
    if (!image) return
    event.preventDefault()
    addImage(image)
  }

  async function readClipboard() {
    try {
      const items = await navigator.clipboard.read()
      for (const item of items) {
        const type = item.types.find((format) => format.startsWith('image/'))
        if (!type) continue
        const image = await item.getType(type)
        const extension = type.split('/')[1].split('+')[0].replace('jpeg', 'jpg')
        addImage(new File([image], `clipboard-${Date.now()}.${extension}`, { type }))
        return
      }
      toast.error('Copy an image to your clipboard first.')
    } catch {
      toast.error('Click Paste image, then press Ctrl+V or ⌘V.')
    }
  }

  return (
    <div className="idea-clipboard-upload" ref={area}>
      {children}
      <div className="idea-clipboard-upload__actions">
        <button type="button" onClick={readClipboard} onPaste={pasteImage}>
          Paste image
        </button>
        <span>or press Ctrl+V / ⌘V with this button focused</span>
      </div>
    </div>
  )
}

export function ImageUploadField(props: UploadFieldClientProps) {
  return (
    <ClipboardImageUpload>
      <UploadField {...props} />
    </ClipboardImageUpload>
  )
}

export function MediaUpload() {
  const { collectionSlug, docConfig, initialState } = useDocumentInfo()
  if (!collectionSlug || !docConfig || !('upload' in docConfig) || !docConfig.upload) return null

  return (
    <ClipboardImageUpload>
      <Upload
        collectionSlug={collectionSlug}
        initialState={initialState}
        uploadConfig={docConfig.upload}
      />
    </ClipboardImageUpload>
  )
}
