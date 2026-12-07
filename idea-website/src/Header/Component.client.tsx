'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'

export const HeaderClient: React.FC = () => {
  const { headerTheme } = useHeaderTheme()

  return (
    <header
      className="sticky top-0 z-30 border-b-2 border-[var(--ink)] bg-[var(--paper)]/90 backdrop-blur-sm"
      data-theme={headerTheme ?? undefined}
    >
      <div className="container py-4 flex flex-wrap gap-x-8 gap-y-3 justify-between items-center">
        <Link aria-label="IDEA home" className="flex items-center gap-3 group" href="/">
          <Logo className="h-7 text-[var(--ink)] transition-transform group-hover:-rotate-3" />
          <span className="label hidden sm:inline">Innovative Developers &amp; Engineers</span>
        </Link>
        <HeaderNav />
      </div>
    </header>
  )
}
