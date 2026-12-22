import type { On, RenderElement } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import { roll } from './rarities'
import { KNIGHT } from './knight-art'
import { dressTree, isTalking, replaceSprite } from './skin'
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
  const config = { isOn: true, species: null, rarity: 'legendary', isShiny: true, name: null, color: null } as const
  const dressed = JSON.stringify(dressTree(tree, config))
  expect(dressed).toContain('"rarity":{"name":"legendary","stars":5,"color":"warning"}')
  expect(dressed).toContain('"isShiny":true')
  expect(dressed).toContain('"line":"hi"')
  expect(isTalking(tree)).toBe(true)
  expect(isTalking(JSON.parse(JSON.stringify(tree).replace('"hi"', 'null')))).toBe(false)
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
  for (const { columns, rows, poses } of KNIGHT) {
    for (const { blocks, colors, backs } of Object.values(poses)) {
      expect([blocks.length, colors.length, backs.length]).toEqual([rows, rows, rows])
      expect(new Set([...blocks, ...colors, ...backs].map(row => row.length))).toEqual(new Set([columns]))
    }
  }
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
    await ui.unmount()
  }
})
