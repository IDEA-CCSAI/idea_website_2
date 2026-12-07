'use client'

import { toast, useFormProcessing } from '@payloadcms/ui'
import { useEffect } from 'react'

export function AdminSaveFeedback() {
  const isSaving = useFormProcessing()

  useEffect(() => {
    if (!isSaving) return

    let toastId: ReturnType<typeof toast.loading> | undefined
    const timer = window.setTimeout(() => {
      toastId = toast.loading('Saving changes…')
    }, 600)

    return () => {
      window.clearTimeout(timer)
      if (toastId !== undefined) toast.dismiss(toastId)
    }
  }, [isSaving])

  return null
}
