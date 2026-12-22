import type { On, RenderElement } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import { roll } from './rarities'
import { KNIGHT, type Row } from './knight-art'
import { dressTree, replaceSprite } from './skin'
import { SPECIES, SPECIES_NAMES } from './species'

const CELL = { component: 'BesidePrompt' } as const
const PROPS = { maxColumns: 40, floatRows: 20, floatColumns: 100, isWorking: false, view: {} }

test('rolls by weight', () => {
  expect(roll(0)).toBe('common')
  expect(roll(0.7)).toBe('uncommon')
  expect(roll(0.9999999)).toBe('glitch')
})

const start = async ($: Engine, on: On) => {
  mock.store(on)
  on('command.register', () => ({ value: { command: 'pet' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  return (args: string) =>
    $.command.run({
      command: 'pet',
      args,
      origin: { kind: 'composer' },
      presentation: { isFullscreen: true, columns: 120 },
    })
}

test('alone, the pet draws, reacts to clicks, takes changes and turns off', async ($, on) => {
  const pet = await start($, on)
  for (const surface of ['terminal', 'desktop'] as const) {
    await pet('reset')
    const ui = await $.ui.mount({ ...CELL, plugin: 'better-buddy', surface, props: PROPS })
    const drawing = async () =>
      (await ui.findAll({ type: 'Text', in: 'pet' })).map(text => text.text).join('\n')
    const click = () => ui.pointer({ type: 'down', x: 5, y: 2, button: 'left', in: 'pet' })

    await ui.advance(100)
    expect(await drawing()).toContain('( oo )')
    await click()
    expect(await drawing()).toContain('( ^^ )')
    expect(await drawing()).toContain('♥')
    await click()
    await click()
    await click()
    expect(await drawing()).toContain('( @@ )')
    await ui.advance(2500)
    expect(await drawing()).toContain('( oo )')

    await pet('name Pamuk')
    expect(await drawing()).toContain('Pamuk')
    await pet('rarity glitch')
    const effect = await ui.find({ key: 'effect' })
    expect(JSON.stringify(effect?.props)).toContain('▚')
    await pet('off')
    expect(await ui.find({ type: 'Client' })).toBe(undefined)
    await ui.unmount()
  }
})

test('dresses the built-in buddy and leaves its words alone', () => {
  const buddy = { name: 'Gob', isShiny: false, rarity: { name: 'common', stars: 1, color: 'inactive' }, species: { name: 'snowman', frames: [['old']] } }
  const part = (kind: string, more = {}) => ({
    type: 'Client',
    props: { key: kind, module: 'x.ts', props: { kind, buddy, ...more } },
  })
  const tree = {
    type: 'Box',
    props: { width: 13 },
    children: [{ type: 'Box', props: {}, children: [part('sprite')] }, part('bubble', { line: 'hi' })],
  } as unknown as RenderElement
  const config = { isOn: true, isBig: true, species: null, rarity: 'legendary', isShiny: true, name: null, color: null } as const
  const dressed = JSON.stringify(dressTree(tree, config))
  expect(dressed).toContain('"rarity":{"name":"legendary","stars":5,"color":"warning"}')
  expect(dressed).toContain('"isShiny":true')
  expect(dressed).toContain('"line":"hi"')
  expect(dressed).not.toContain('common')
  expect(dressTree(tree, { ...config, rarity: null, isShiny: null })).toEqual(tree)
  expect(JSON.stringify(dressTree(tree, { ...config, species: 'owl' }))).not.toContain('old')

  // What an update to Claude Code may bring: a buddy of another shape is left as it is.
  const unknown = JSON.parse(JSON.stringify(tree).replaceAll('"frames"', '"art"'))
  expect(dressTree(unknown, { ...config, species: 'owl' })).toEqual(unknown)
})

test('the knight takes the place of the sprite and its bubble stays', () => {
  const buddy = { name: 'Gobby', rarity: { color: 'inactive' }, species: { name: 'x', frames: [['x']] } }
  const part = (kind: string) => ({ type: 'Client', props: { key: kind, props: { kind, buddy } } })
  const box = (props: object, ...children: unknown[]) => ({ type: 'Box', props, children })
  const cell = box(
    { width: 13, height: 5 },
    box({ position: 'absolute', bottom: 0 }, part('sprite')),
    box({ position: 'absolute', anchor: 'above', right: 1 }, part('bubble')),
  ) as unknown as RenderElement
  const pet = { type: 'Text', props: {}, children: ['pet'] } as unknown as RenderElement
  expect(replaceSprite(cell, pet, 24)).toEqual(
    box(
      { width: 24, height: 5 },
      pet,
      box({ position: 'absolute', anchor: 'above', right: 1 }, part('bubble')),
    ),
  )
  expect(replaceSprite(pet, pet, 24)).toBe(undefined)
  for (const { columns, rows, still, changes } of [...KNIGHT.fine, ...KNIGHT.plain]) {
    expect(still.length).toBe(rows)
    for (const row of [still, ...Object.values(changes).map(Object.values<Row>)].flat()) {
      expect(row.map(part => [...part].length)).toEqual([columns, columns, columns])
    }
  }
})

test('the big knight stands beside the prompt and in the band above it', async ($, on) => {
  const pet = await start($, on)
  await pet('species knight')
  const band = {
    rows: [],
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 18,
    bodyColumns: 120,
    scroll: { offset: 0, bodyRows: 18 },
    view: {},
  }
  const at = {
    plugin: 'better-buddy',
    surface: 'terminal',
    viewport: { columns: 125, rows: 50, isFullscreen: true },
  } as const
  const beside = () => $.ui.mount({ ...at, ...CELL, props: PROPS })
  const above = (props: object) =>
    $.ui.mount({ ...at, component: 'AbovePromptList', props: { ...band, ...props } } as never)
  /** The rows of the knight in the band and beside the prompt. */
  const rowsAt = async (props: object) => {
    await (await beside()).unmount()
    const [top, feet] = [await above(props), await beside()]
    const height = async (ui: typeof feet, key: string) => (await ui.find({ key }))?.props.height ?? 0
    const rows = [await height(top as never, 'standing-knight'), await height(feet, 'knight')]
    await top.unmount()
    await feet.unmount()
    return rows
  }
  // Seven rows are below the band, then eleven, then more than the knight is tall.
  expect(await rowsAt({})).toEqual([7, 14])
  expect(await rowsAt({ maxRows: 14 })).toEqual([3, 14])
  expect(await rowsAt({ maxRows: 9 })).toEqual([0, 14])
  expect(await rowsAt({ bodyColumns: 70 })).toEqual([0, 7])
  const wide = { plugin: 'other', tree: { type: 'Box', props: { width: 120 }, children: [] } }
  expect(await rowsAt({ rows: [wide] })).toEqual([0, 7])
  await pet('size small')
  expect(await rowsAt({})).toEqual([0, 7])

  const ui = await beside()
  await ui.advance(100)
  const hearts = async () => (await ui.findAll({ type: 'Text', in: 'knight', text: /♥/ })).length
  expect(await hearts()).toBe(0)
  await ui.pointer({ type: 'down', x: 5, y: 2, button: 'left', in: 'knight' })
  await ui.advance(100)
  expect(await hearts()).toBeGreaterThan(0)
})

test('every pet has frames of one size', () => {
  for (const name of SPECIES_NAMES) {
    for (const frame of SPECIES[name].frames) {
      expect(frame.length).toBe(5)
      expect(frame.map(row => row.replaceAll('{E}', 'o').length)).toEqual([12, 12, 12, 12, 12])
    }
  }
})

test('the card previews what is picked', async ($, on) => {
  await start($, on)
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({
      plugin: 'better-buddy',
      component: 'Pane',
      requestId: 'better-buddy',
      surface,
      props: {
        title: 'Better buddy',
        isFocused: true,
        bodyColumns: 48,
        placement: 'dock',
        scroll: { offset: 0, bodyRows: 40 },
        view: {},
      },
    })
    await ui.press({ key: 'species-penguin' })
    await ui.press({ key: 'rarity-mythic' })
    await ui.advance(100)
    const drawn = (await ui.findAll({ type: 'Text', in: 'preview' })).map(text => text.text)
    expect(drawn.join('\n')).toContain('\\ <> /')
    expect(await ui.find({ type: 'Text', text: 'mythic penguin' })).not.toBe(undefined)
    await ui.press({ key: 'species-knight' })
    await ui.advance(100)
    expect((await ui.findAll({ type: 'Text', in: 'preview-knight' })).length).toBeGreaterThan(25)
    await ui.unmount()
  }
})
