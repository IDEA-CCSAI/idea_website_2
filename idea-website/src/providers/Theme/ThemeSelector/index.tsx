'use client'

import { useEffect, useRef } from 'react'

import { getImplicitPreference, themeLocalStorageKey } from '../shared'
import { themeIsValid } from '../types'

export function ThemeSelector() {
  const select = useRef<HTMLSelectElement>(null)

  useEffect(() => {
    const preference = window.localStorage.getItem(themeLocalStorageKey)
    if (select.current) select.current.value = themeIsValid(preference) ? preference : 'auto'
  }, [])

  function changeTheme(value: string) {
    if (themeIsValid(value)) {
      window.localStorage.setItem(themeLocalStorageKey, value)
    } else {
      window.localStorage.removeItem(themeLocalStorageKey)
    }

    document.documentElement.dataset.theme = themeIsValid(value) ? value : getImplicitPreference()
  }

  return (
    <select
      aria-label="Select a theme"
      className="rounded bg-[#1b1e24] p-1 font-mono text-sm text-[#eef1f6]"
      defaultValue="auto"
      onChange={(event) => changeTheme(event.target.value)}
      ref={select}
    >
      <option value="auto">Auto</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  )
}
