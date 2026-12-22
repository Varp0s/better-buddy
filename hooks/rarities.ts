import type { RarityName } from '../types'

export type Rarity = {
  stars: number
  weight: number
  color: string
  /** One character a frame, drawn beside the buddy's head. */
  effect?: string
}

/** The first five are the built-in buddy's own; the rest are this mod's. */
export const RARITIES: Record<RarityName, Rarity> = {
  common: { stars: 1, weight: 60, color: 'inactive' },
  uncommon: { stars: 2, weight: 25, color: 'success' },
  rare: { stars: 3, weight: 10, color: 'permission' },
  epic: { stars: 4, weight: 4, color: 'autoAccept' },
  legendary: { stars: 5, weight: 1, color: 'warning' },
  mythic: { stars: 6, weight: 0.5, color: '#e5484d', effect: "'^*^'" },
  celestial: { stars: 7, weight: 0.25, color: '#12a5c4', effect: '·+✧+·' },
  cosmic: { stars: 8, weight: 0.1, color: '#5b5bf0', effect: '.oO@Oo.' },
  divine: { stars: 9, weight: 0.05, color: '#e93d82', effect: '·♡♥♡·' },
  glitch: { stars: 10, weight: 0.01, color: '#46b800', effect: '▖▞▚▜█▛▗' },
}
export const RARITY_NAMES = Object.keys(RARITIES) as RarityName[]
export const SHINY_EFFECT = '·✦✦·'

const TOTAL = RARITY_NAMES.reduce((sum, name) => sum + RARITIES[name].weight, 0)

/** The rarity that `luck`, from 0 up to 1, lands on by weight. */
export function roll(luck: number): RarityName {
  let left = luck * TOTAL
  return RARITY_NAMES.find(name => (left -= RARITIES[name].weight) < 0) ?? 'common'
}

export function chanceOf(name: RarityName): string {
  return `${Number(((RARITIES[name].weight / TOTAL) * 100).toPrecision(2))}%`
}
