/**
 * Each product has a stable color identity throughout a journey, derived from
 * its section in the IA. The currently-active product gets a brighter emphasis
 * (deeper background + ring) rather than a different color.
 */

import { productById, type ProductSection } from '../data/products'

export interface ChipColor {
  border: string
  bg: string
  iconTile: string
  iconText: string
  text: string
  /** Used when the product is currently the active step in playback. */
  borderActive: string
  bgActive: string
  iconTileActive: string
  ringActive: string
}

const sectionChip: Record<ProductSection, ChipColor> = {
  top: {
    border: 'border-sec-top/35',
    bg: 'bg-sec-top/10',
    iconTile: 'bg-sec-top/18',
    iconText: 'text-sec-top-soft',
    text: 'text-db-text/90',
    borderActive: 'border-sec-top/60',
    bgActive: 'bg-sec-top/20',
    iconTileActive: 'bg-sec-top/30',
    ringActive: 'ring-1 ring-sec-top/45',
  },
  sql: {
    border: 'border-sec-sql/35',
    bg: 'bg-sec-sql/10',
    iconTile: 'bg-sec-sql/18',
    iconText: 'text-sec-sql-soft',
    text: 'text-db-text/90',
    borderActive: 'border-sec-sql/60',
    bgActive: 'bg-sec-sql/22',
    iconTileActive: 'bg-sec-sql/32',
    ringActive: 'ring-1 ring-sec-sql/45',
  },
  'data-engineering': {
    border: 'border-sec-de/35',
    bg: 'bg-sec-de/10',
    iconTile: 'bg-sec-de/18',
    iconText: 'text-sec-de-soft',
    text: 'text-db-text/90',
    borderActive: 'border-sec-de/60',
    bgActive: 'bg-sec-de/22',
    iconTileActive: 'bg-sec-de/32',
    ringActive: 'ring-1 ring-sec-de/45',
  },
  'ai-ml': {
    border: 'border-sec-ai/35',
    bg: 'bg-sec-ai/10',
    iconTile: 'bg-sec-ai/18',
    iconText: 'text-sec-ai-soft',
    text: 'text-db-text/90',
    borderActive: 'border-sec-ai/60',
    bgActive: 'bg-sec-ai/22',
    iconTileActive: 'bg-sec-ai/32',
    ringActive: 'ring-1 ring-sec-ai/45',
  },
}

const fallback: ChipColor = sectionChip.top

export function getChipColor(productId: string): ChipColor {
  const product = productById[productId]
  if (!product) return fallback
  return sectionChip[product.section] ?? fallback
}
