export type Theme = 'dark' | 'light'

export function themeIsValid(value: string | null): value is Theme {
  return value === 'dark' || value === 'light'
}
