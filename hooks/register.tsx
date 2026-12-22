import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Config, RarityName } from '../types'
import { chanceOf, RARITIES, RARITY_NAMES, roll, SHINY_EFFECT } from './rarities'
import { BUDDY, buddyIn, dressTree } from './skin'

const DEFAULTS: Config = {
  isOn: true,
  rarity: 'legendary',
  isShiny: true,
  name: null,
  color: null,
}
const CARD = 'better-buddy'
const MOST_NAME = 24
const SNOWMAN = { columns: 11, rows: 7 }
const HELP = `/pet                 pick a rarity, shiny, on or off
/pet list            every rarity, its stars and its chance
/pet roll            try your luck
/pet rarity <name>   or: /pet rarity auto
/pet shiny on|off|auto
/pet name <name>     or: /pet name auto
/pet color <name or #rrggbb>, or: /pet color auto
/pet on|off
/pet reset`

const config = atom({ plugin: 'better-buddy', key: 'config' } as const, DEFAULTS)

async function save($: EngineInterface, change: Partial<Config>): Promise<void> {
  const next = { ...(await read($, config)), ...change }
  await $.store.set('config', next)
  await update($, config, () => next)
}

async function run($: EngineInterface, args: string): Promise<string> {
  const [, verb = '', rest = ''] = /^(\S*)\s*(.*)$/s.exec(args.trim()) ?? []
  const isAuto = rest === 'auto'
  switch (verb) {
    case '':
      await $.ui.open({ id: CARD, title: 'Better buddy' })
      return 'Card opened. /pet help lists everything you can change.'
    case 'on':
    case 'off':
      await save($, { isOn: verb === 'on' })
      return verb === 'on' ? 'Better buddy is on.' : 'Better buddy is off.'
    case 'list':
      return RARITY_NAMES.map(
        name =>
          `${name.padEnd(10)} ${'★'.repeat(RARITIES[name].stars).padEnd(10)} ${chanceOf(name)}`,
      ).join('\n')
    case 'roll': {
      const rarity = roll(Math.random())
      await save($, { rarity })
      return `${'★'.repeat(RARITIES[rarity].stars)} ${rarity}! (${chanceOf(rarity)})`
    }
    case 'name':
      if (!rest || rest.length > MOST_NAME) return `A name takes 1 to ${MOST_NAME} characters.`
      await save($, { name: isAuto ? null : rest })
      return isAuto ? 'It has its own name again.' : `Hello, ${rest}.`
    case 'rarity':
      if (!isAuto && !Object.hasOwn(RARITIES, rest)) {
        return `Pick one of: ${RARITY_NAMES.join(', ')}, auto`
      }
      await save($, { rarity: isAuto ? null : (rest as RarityName) })
      return isAuto ? 'It has its own rarity again.' : `It looks ${rest} now.`
    case 'color':
      if (!/^(#[0-9a-f]{6}|[a-z]+)$/i.test(rest)) return 'Give a colour name, #rrggbb or auto.'
      await save($, { color: isAuto ? null : rest })
      return 'Colour set.'
    case 'shiny':
      if (!['on', 'off', 'auto'].includes(rest)) return '/pet shiny on|off|auto'
      await save($, { isShiny: isAuto ? null : rest === 'on' })
      return 'Done.'
    case 'reset':
      await save($, DEFAULTS)
      return 'Back to the defaults.'
    default:
      return HELP
  }
}

/** The glint a pet has: its rarity's own, else a shiny one's. */
function effectOf({ rarity, color }: Config, isShiny: boolean) {
  const own = rarity && RARITIES[rarity]
  if (own?.effect) return { frames: own.effect, color: color ?? own.color }
  return isShiny ? { frames: SHINY_EFFECT, color: 'warning' } : undefined
}

export const register: Register = on => {
  let isFace = false

  on('session.start', async ($, e, next) => {
    const saved = (await $.store.get('config')) as Partial<Config> | undefined
    await update($, config, () => ({ ...DEFAULTS, ...saved }))
    await $.command.register({ name: 'pet', description: 'Customize how your buddy looks' })
    return next(e)
  })

  on('command.run', { command: 'pet' }, async ($, e) => ({ text: await run($, e.args) }))

  // The built-in buddy: what it says and does stays its own, only its looks change.
  on('ui.render', { component: 'BesidePrompt', plugin: BUDDY }, async ($, e, next) => {
    const tree = await next(e)
    const pet = await read($, config)
    if (!pet.isOn || (e.surface !== 'terminal' && e.surface !== 'desktop')) return tree
    const buddy = buddyIn(tree, 'sprite')
    const dressed = dressTree(tree, pet)
    // The buddy adds the shiny glint itself where it is shiny by birth.
    const effect = effectOf(pet, pet.isShiny === true && !buddy?.isShiny)
    if (!buddy || !effect) return dressed
    const { Box, Client } = $.ui.resolve(e)

    return (
      <Box>
        {dressed}
        <Box position="absolute" bottom={4} left={0} width={1} height={1}>
          {/* Its key differs from the snowman's: all the cells are drawn as one tree. */}
          <Client key="buddy-effect" module="./effect.tsx" props={effect} width={1} height={1} />
        </Box>
      </Box>
    )
  })

  // Short of room, the buddy is a face above the prompt.
  on('ui.render', { component: 'AbovePrompt', plugin: BUDDY }, async ($, e, next) => {
    const tree = await next(e)
    const wasFace = isFace
    isFace = buddyIn(tree, 'face') !== undefined
    if (isFace !== wasFace) $.ui.invalidate('ui.render')
    const pet = await read($, config)
    return pet.isOn ? dressTree(tree, pet) : tree
  })

  // Without the built-in buddy (out of season, or turned off) a snowman stands in.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    if (e.surface !== 'terminal' && e.surface !== 'desktop') return next(e)
    const pet = await read($, config)
    const name = pet.name ?? 'Snowy'
    const columns = Math.max(SNOWMAN.columns, name.length)
    if (!pet.isOn || e.props.maxColumns < columns) return next(e)
    const color = pet.color ?? RARITIES[pet.rarity ?? 'common'].color
    const effect = effectOf(pet, pet.isShiny === true)
    const { Box, Client } = $.ui.resolve(e)
    // It floats up from its cell, which is cut where it is taller than the prompt.
    return (
      <Box width={columns} height={1}>
        <Box position="absolute" bottom={0} left={0} width={columns} height={SNOWMAN.rows}>
          <Client
            key="snowman"
            module="./snowman.tsx"
            props={{ name, color }}
            width={columns}
            height={SNOWMAN.rows}
          />
        </Box>
        {effect && (
          <Box position="absolute" bottom={5} left={0} width={1} height={1}>
            <Client key="effect" module="./effect.tsx" props={effect} width={1} height={1} />
          </Box>
        )}
      </Box>
    )
  })

  on('ui.render', { component: 'BesidePromptList' }, ($, e, next) => {
    const { plugins } = e.props
    return next(
      isFace || plugins.includes(BUDDY)
        ? { ...e, props: { ...e.props, plugins: plugins.filter(name => name !== 'better-buddy') } }
        : e,
    )
  })

  on('ui.render', { component: 'Pane', requestId: CARD }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const pet = await read($, config)

    return (
      <Box flexDirection="column" gap={1}>
        <Text dimColor>Only the looks change: /buddy still shows the buddy you hatched.</Text>
        <Box flexDirection="column">
          {RARITY_NAMES.map(rarity => (
            <Box gap={1}>
              <Button key={rarity} label={rarity.padEnd(9)} onPress={() => save($, { rarity })} />
              <Text color={RARITIES[rarity].color}>
                {`${'★'.repeat(RARITIES[rarity].stars)} ${chanceOf(rarity)}`}
                {pet.rarity === rarity ? ' ✓' : ''}
              </Text>
            </Box>
          ))}
          <Box gap={1}>
            <Button key="own" label="its own" onPress={() => save($, { rarity: null })} />
            <Text>{pet.rarity === null ? '✓' : ''}</Text>
          </Box>
        </Box>
        <Box gap={1}>
          <Button
            key="shiny"
            label={pet.isShiny ? 'Shiny: on' : 'Shiny: off'}
            onPress={() => save($, { isShiny: !pet.isShiny })}
          />
          <Button
            key="roll"
            label="Roll"
            onPress={() => save($, { rarity: roll(Math.random()) })}
          />
          <Button
            key="on"
            label={pet.isOn ? 'Turn off' : 'Turn on'}
            onPress={() => save($, { isOn: !pet.isOn })}
          />
        </Box>
        <Text dimColor>/pet roll tries your luck. /pet help lists the rest.</Text>
      </Box>
    )
  })
}
