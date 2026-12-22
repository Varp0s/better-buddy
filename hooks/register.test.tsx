import type { On, RenderElement } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import { roll } from './rarities'
import { dressTree } from './skin'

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
      (await ui.findAll({ type: 'Text', in: 'snowman' })).map(text => text.text).join('\n')
    const click = () => ui.pointer({ type: 'down', x: 5, y: 2, button: 'left', in: 'snowman' })

    await ui.advance(100)
    expect(await drawing()).toContain('( o o )')
    await click()
    expect(await drawing()).toContain('( ^ ^ )')
    expect(await drawing()).toContain('♥')
    await click()
    await click()
    await click()
    expect(await drawing()).toContain('( @ @ )')
    await ui.advance(2500)
    expect(await drawing()).toContain('( o o )')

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
  const buddy = { name: 'Gob', isShiny: false, rarity: { name: 'common', stars: 1, color: 'inactive' } }
  const part = (kind: string, more = {}) => ({
    type: 'Client',
    props: { key: kind, module: 'x.ts', props: { kind, buddy, ...more } },
  })
  const tree = {
    type: 'Box',
    props: { width: 13 },
    children: [{ type: 'Box', props: {}, children: [part('sprite')] }, part('bubble', { line: 'hi' })],
  } as unknown as RenderElement
  const config = { isOn: true, rarity: 'legendary', isShiny: true, name: null, color: null } as const
  const dressed = JSON.stringify(dressTree(tree, config))
  expect(dressed).toContain('"rarity":{"name":"legendary","stars":5,"color":"warning"}')
  expect(dressed).toContain('"isShiny":true')
  expect(dressed).toContain('"line":"hi"')
  expect(dressed).not.toContain('common')
  expect(dressTree(tree, { ...config, rarity: null, isShiny: null })).toEqual(tree)
})
