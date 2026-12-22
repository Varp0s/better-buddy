import type { RenderElement } from 'claude-code'

import type { Config } from '../types'
import { RARITIES } from './rarities'
import { SPECIES } from './species'

export const BUDDY = 'cc-plugin-buddy'

type Node = { type?: unknown; props?: Record<string, unknown>; children?: unknown }

function isNode(value: unknown): value is Node {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** The data of a part the built-in buddy draws, undefined for any other element. */
function partOf(node: unknown): Record<string, unknown> | undefined {
  if (!isNode(node) || node.type !== 'Client') return undefined
  const data = node.props?.props
  return isNode(data) && 'kind' in data && 'buddy' in data
    ? (data as Record<string, unknown>)
    : undefined
}

/** What this mod reads of the built-in buddy. */
export type Buddy = {
  name?: string
  isShiny?: boolean
  eye?: string
  rarity: { color: string }
  species: { name: string; frames: string[][] }
}

/** Whether a Claude Code update left the buddy in the shape this mod knows. */
export function isBuddy(value: unknown): value is Buddy {
  if (!isNode(value)) return false
  const { rarity, species } = value as { rarity?: unknown; species?: unknown }
  return (
    isNode(rarity) &&
    typeof (rarity as { color?: unknown }).color === 'string' &&
    isNode(species) &&
    Array.isArray((species as { frames?: unknown }).frames)
  )
}

/** The buddy as the config dresses it. Whatever the config leaves alone stays. */
export function dress(buddy: Buddy, config: Config): Buddy {
  const picked = config.rarity && {
    name: config.rarity,
    stars: RARITIES[config.rarity].stars,
    color: RARITIES[config.rarity].color,
  }
  return {
    ...buddy,
    rarity: { ...buddy.rarity, ...picked, ...(config.color && { color: config.color }) },
    ...(config.species && { species: SPECIES[config.species] }),
    ...(config.name && { name: config.name }),
    ...(config.isShiny !== null && { isShiny: config.isShiny }),
  }
}

/** An animation that draws a body of its own would show the old pet: those frames keep the still one. */
function withoutBodies(playing: unknown): unknown {
  const frames = isNode(playing) && (playing as { frames?: unknown }).frames
  if (!Array.isArray(frames)) return playing
  return {
    ...(playing as object),
    frames: frames.map(frame => (Array.isArray(frame?.body) ? { ...frame, body: 0 } : frame)),
  }
}

/** Rebuilds a tree, each element given to `change` before its children. */
function mapTree(node: unknown, change: (node: Node) => unknown): unknown {
  if (Array.isArray(node)) return node.map(child => mapTree(child, change))
  if (!isNode(node)) return node
  const changed = change(node)
  if (changed !== node || !isNode(changed)) return changed
  return node.children === undefined
    ? node
    : { ...node, children: mapTree(node.children, change) }
}

/** The tree with its buddy dressed, or as it came where the buddy is not one this mod knows. */
export function dressTree(tree: RenderElement, config: Config): RenderElement {
  return mapTree(tree, node => {
    const part = partOf(node)
    if (!part || !isBuddy(part.buddy)) return node
    const data = {
      ...part,
      buddy: dress(part.buddy, config),
      ...(config.species && part.playing !== undefined && { playing: withoutBodies(part.playing) }),
    }
    return { ...node, props: { ...node.props, props: data } }
  }) as RenderElement
}

/**
 * The buddy's cell with `pet` in place of its sprite, or undefined where the cell is not built as this mod knows it.
 */
export function replaceSprite(
  tree: RenderElement,
  pet: RenderElement,
  columns: number,
): RenderElement | undefined {
  const root = tree as Node
  if (typeof root.props?.width !== 'number') return undefined
  let isReplaced = false
  const children = mapTree(root.children, node => {
    if (partOf(node)?.kind === 'sprite') {
      isReplaced = true
      return pet
    }
    // The sprite's own Box is cut to the sprite's place: the pet brings its own.
    if (node.props?.position === 'absolute' && buddyIn(node as RenderElement, 'sprite')) {
      isReplaced = true
      return pet
    }
    return node
  })
  return isReplaced
    ? ({ ...root, props: { ...root.props, width: columns }, children } as RenderElement)
    : undefined
}

/** Whether the tree has a bubble with words in it. */
export function isTalking(tree: RenderElement): boolean {
  let isFound = false
  mapTree(tree, node => {
    const part = partOf(node)
    if (part?.kind === 'bubble' && part.line) isFound = true
    return node
  })
  return isFound
}

/** The buddy that the tree draws as `kind`, if it does. */
export function buddyIn(tree: RenderElement, kind: 'sprite' | 'face'): Buddy | undefined {
  let buddy: Buddy | undefined
  mapTree(tree, node => {
    const part = partOf(node)
    if (part?.kind === kind && isBuddy(part.buddy)) buddy = part.buddy
    return node
  })
  return buddy
}
