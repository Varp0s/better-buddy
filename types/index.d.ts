export type RarityName =
  | 'common'
  | 'uncommon'
  | 'rare'
  | 'epic'
  | 'legendary'
  | 'mythic'
  | 'celestial'
  | 'cosmic'
  | 'divine'
  | 'glitch'

export type SpeciesName =
  | 'snowman'
  | 'penguin'
  | 'owl'
  | 'fox'
  | 'moose'
  | 'goose'
  | 'yak'
  | 'seal'
  | 'lynx'
  | 'squirrel'
  | 'cat'
  | 'dragon'
  | 'knight'

/** What null leaves as the buddy's own. */
export type Config = {
  isOn: boolean
  /** Whether the knight stands above the prompt at full length, where there is room. */
  isBig: boolean
  species: SpeciesName | null
  rarity: RarityName | null
  isShiny: boolean | null
  name: string | null
  /** A theme key or a raw colour; null takes the rarity's. */
  color: string | null
}

declare module 'claude-code' {
  interface PluginState {
    'better-buddy': { config: Config }
  }
}
