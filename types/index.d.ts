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

/** What null leaves as the buddy's own. */
export type Config = {
  isOn: boolean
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
