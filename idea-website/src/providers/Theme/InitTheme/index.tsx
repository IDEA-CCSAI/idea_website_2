import React from 'react'

import { defaultTheme, themeLocalStorageKey } from '../shared'

export const InitTheme: React.FC = () => {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
  (function () {
    document.documentElement.classList.add('js')
    var preference = window.localStorage.getItem('${themeLocalStorageKey}')
    var themeToSet = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : '${defaultTheme}'
    if (preference === 'light' || preference === 'dark') themeToSet = preference
    document.documentElement.setAttribute('data-theme', themeToSet)
  })();
  `,
      }}
      id="theme-script"
    />
  )
}
