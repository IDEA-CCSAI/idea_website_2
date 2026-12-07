'use client'

import type { Theme } from '@/providers/Theme/types'

import { usePathname } from 'next/navigation'
import React, { createContext, useCallback, use, useState } from 'react'

export interface ContextType {
  headerTheme?: Theme | null
  setHeaderTheme: (theme: Theme | null) => void
}

const initialContext: ContextType = {
  headerTheme: undefined,
  setHeaderTheme: () => null,
}

const HeaderThemeContext = createContext(initialContext)

export const HeaderThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()
  const [override, setOverride] = useState<{ pathname: string; theme: Theme | null }>()
  const headerTheme = override?.pathname === pathname ? override.theme : undefined

  const setHeaderTheme = useCallback(
    (theme: Theme | null) => {
      setOverride({ pathname, theme })
    },
    [pathname],
  )

  return <HeaderThemeContext value={{ headerTheme, setHeaderTheme }}>{children}</HeaderThemeContext>
}

export const useHeaderTheme = (): ContextType => use(HeaderThemeContext)
