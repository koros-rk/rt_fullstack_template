export type Slugify = {
  replacement?: string
  remove?: RegExp
  lower?: boolean
  strict?: boolean
  locale?: string
  trim?: boolean
}

export const SLUGIFY: Slugify = {
  replacement: '-',
  lower: true,
  strict: true,
  trim: true,
}
