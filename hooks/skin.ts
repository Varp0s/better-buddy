import type { RenderElement } from 'claude-code'

import type { Config } from '../types'
import { RARITIES } from './rarities'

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

/** The buddy as the config dresses it. Whatever the config leaves alone stays. */
export function dress(buddy: unknown, config: Config): unknown {
  if (!isNode(buddy)) return buddy
  const { rarity: own, ...rest } = buddy as { rarity?: Record<string, unknown> }
  const picked = config.rarity && {
    name: config.rarity,
    stars: RARITIES[config.rarity].stars,
    color: RARITIES[config.rarity].color,
  }
  return {
    ...rest,
    rarity: { ...own, ...picked, ...(config.color && { color: config.color }) },
    ...(config.name && { name: config.name }),
    ...(config.isShiny !== null && { isShiny: config.isShiny }),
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

export function dressTree(tree: RenderElement, config: Config): RenderElement {
  return mapTree(tree, node => {
    const part = partOf(node)
    return part
      ? { ...node, props: { ...node.props, props: { ...part, buddy: dress(part.buddy, config) } } }
      : node
  }) as RenderElement
}

/** The buddy that the tree draws as `kind`, if it does. */
export function buddyIn(
  tree: RenderElement,
  kind: 'sprite' | 'face',
): { isShiny?: boolean } | undefined {
  let buddy: { isShiny?: boolean } | undefined
  mapTree(tree, node => {
    const part = partOf(node)
    if (part?.kind === kind) buddy = part.buddy as { isShiny?: boolean }
    return node
  })
  return buddy
}
