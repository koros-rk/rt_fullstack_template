export type SlugifyOptions = {
  replacement?: string
  remove?: RegExp
  lower?: boolean
  strict?: boolean
  locale?: string
  trim?: boolean
}

export const SLUGIFY_OPTIONS: SlugifyOptions = {
  replacement: '-',
  lower: true,
  strict: true,
  trim: true,
}
