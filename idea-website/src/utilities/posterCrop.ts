export type PosterCrop = { x: number; y: number; zoom: number }

export const centeredPosterCrop: PosterCrop = { x: 50, y: 50, zoom: 1 }

export function readPosterCrop(value: unknown): PosterCrop | null {
  if (!value || typeof value !== 'object') return null

  const { x, y, zoom } = value as Partial<PosterCrop>
  if (
    typeof x !== 'number' || !Number.isFinite(x) || x < 0 || x > 100 ||
    typeof y !== 'number' || !Number.isFinite(y) || y < 0 || y > 100 ||
    typeof zoom !== 'number' || !Number.isFinite(zoom) || zoom < 1 || zoom > 3
  ) return null

  return { x, y, zoom }
}

export function posterCropStyle({ x, y, zoom }: PosterCrop) {
  const position = `${x}% ${y}%`

  return {
    objectPosition: position,
    transformOrigin: position,
    transform: `scale(${zoom})`,
  }
}
