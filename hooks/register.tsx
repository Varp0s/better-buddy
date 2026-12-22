import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Config, RarityName, SpeciesName } from '../types'
import { chanceOf, RARITIES, RARITY_NAMES, roll, SHINY_EFFECT } from './rarities'
import { KNIGHT } from './knight-art'
import { BUDDY, type Buddy, buddyIn, dressTree, isTalking, replaceSprite } from './skin'
import { SPECIES, SPECIES_NAMES } from './species'

const DEFAULTS: Config = {
  isOn: true,
  species: null,
  rarity: 'legendary',
  isShiny: true,
  name: null,
  color: null,
}
const CARD = 'better-buddy'
const MOST_NAME = 24
const CARD_COLUMNS = 48
const CARD_ROWS = 28
/** A column for the glint, then the pet; its hearts, five rows of it, and its name. */
const PET = { columns: 14, rows: 7 }
const HELP = `/pet                 see it, and pick a pet, a rarity, shiny, on or off
/pet species <name>  or: /pet species auto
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
      await $.ui.open({
        id: CARD,
        title: 'Better buddy',
        focus: true,
        closeOnEscape: true,
        columns: CARD_COLUMNS,
        rows: CARD_ROWS,
      })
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
    case 'species':
      if (!isAuto && !Object.hasOwn(SPECIES, rest)) {
        return `Pick one of: ${SPECIES_NAMES.join(', ')}, auto`
      }
      await save($, { species: isAuto ? null : (rest as SpeciesName) })
      return isAuto ? 'It is the one you hatched again.' : `It is a ${SPECIES[rest as SpeciesName].name} now.`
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

/** The prompt, its two rules and the line under it: a pet beside them has at least these rows more. */
const PROMPT_ROWS = 4

/** The largest drawing of the knight that fits; under a band, which would cut a taller one, the smallest. */
function knightFor(maxColumns: number, floatRows: number, hasBand: boolean) {
  const size = KNIGHT.findIndex(
    ({ columns, rows }, index) =>
      columns <= maxColumns &&
      (index === KNIGHT.length - 1 || (!hasBand && rows + 1 <= floatRows + PROMPT_ROWS)),
  )
  const art = KNIGHT[size]
  // The smallest goes without its name: a band and a short footer leave it seven rows.
  return art && { size, columns: art.columns, rows: art.rows + (size === KNIGHT.length - 1 ? 0 : 1) }
}

export const register: Register = on => {
  let isFace = false
  /** Whether another plugin has a row above the prompt. */
  let hasBand = false
  /** The buddy as it hatched, once it has been drawn. */
  let hatched: Buddy | undefined

  on('session.start', async ($, e, next) => {
    const saved = (await $.store.get('config')) as Partial<Config> | undefined
    const pet = { ...DEFAULTS, ...saved }
    // Another version of the mod may have saved a pick that this one lacks.
    if (pet.rarity && !Object.hasOwn(RARITIES, pet.rarity)) pet.rarity = null
    if (pet.species && !Object.hasOwn(SPECIES, pet.species)) pet.species = null
    await update($, config, () => pet)
    await $.command.register({ name: 'pet', description: 'Customize how your buddy looks' })
    return next(e)
  })

  on('command.run', { command: 'pet' }, async ($, e) => ({ text: await run($, e.args) }))

  // The built-in buddy: what it says and does stays its own, only its looks change.
  on('ui.render', { component: 'BesidePrompt', plugin: BUDDY }, async ($, e, next) => {
    const tree = await next(e)
    const pet = await read($, config)
    hatched = buddyIn(tree, 'sprite') ?? hatched
    if (!pet.isOn || (e.surface !== 'terminal' && e.surface !== 'desktop')) return tree
    const buddy = buddyIn(tree, 'sprite')
    const dressed = dressTree(tree, pet)
    const knight =
      buddy && pet.species === 'knight' && knightFor(e.props.maxColumns, e.props.floatRows, hasBand)
    if (knight) {
      const { Box, Client } = $.ui.resolve(e)
      const { columns } = knight
      // The bubble stands right above the prompt, where a taller knight's head would be.
      const { size, rows, ...drawn } = isTalking(tree)
        ? (knightFor(e.props.maxColumns, e.props.floatRows, true) ?? knight)
        : knight
      const name = pet.name ?? buddy.name ?? ''
      const color = pet.color ?? RARITIES[pet.rarity ?? 'common'].color
      const effect = effectOf(pet, pet.isShiny ?? buddy.isShiny === true)
      const big = replaceSprite(
        dressed,
        <Box position="absolute" bottom={0} right={0} width={drawn.columns} height={rows}>
          <Client
            key="buddy-knight"
            module="./knight.tsx"
            props={{ name, color, size }}
            width={drawn.columns}
            height={rows}
          />
          {effect && (
            <Box position="absolute" top={0} right={0} width={1} height={1}>
              <Client key="buddy-effect" module="./effect.tsx" props={effect} width={1} height={1} />
            </Box>
          )}
        </Box>,
        columns,
      )
      if (big) return big
    }
    // The buddy adds the shiny glint itself where it is shiny by birth.
    const effect = effectOf(pet, pet.isShiny === true && !buddy?.isShiny)
    if (!buddy || !effect) return dressed
    const { Box, Client } = $.ui.resolve(e)

    return (
      <Box>
        {dressed}
        <Box position="absolute" bottom={4} left={0} width={1} height={1}>
          {/* Its key differs from the stand-in's: all the cells are drawn as one tree. */}
          <Client key="buddy-effect" module="./effect.tsx" props={effect} width={1} height={1} />
        </Box>
      </Box>
    )
  })

  // Short of room, the buddy is a face above the prompt.
  on('ui.render', { component: 'AbovePrompt', plugin: BUDDY }, async ($, e, next) => {
    const tree = await next(e)
    const wasFace = isFace
    const buddy = buddyIn(tree, 'face')
    hatched = buddy ?? hatched
    isFace = buddy !== undefined
    if (isFace !== wasFace) $.ui.invalidate('ui.render')
    const pet = await read($, config)
    return pet.isOn ? dressTree(tree, pet) : tree
  })

  on('ui.render', { component: 'AbovePromptList' }, ($, e, next) => {
    const had = hasBand
    hasBand = e.props.rows.some(row => row.plugin !== BUDDY)
    if (hasBand !== had) $.ui.invalidate('ui.render')
    return next(e)
  })

  // Without the built-in buddy (out of season, or turned off) a pet stands in.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    if (e.surface !== 'terminal' && e.surface !== 'desktop') return next(e)
    const pet = await read($, config)
    const name = pet.name ?? 'Snowy'
    const columns = Math.max(PET.columns, name.length)
    if (!pet.isOn || e.props.maxColumns < columns) return next(e)
    const color = pet.color ?? RARITIES[pet.rarity ?? 'common'].color
    const effect = effectOf(pet, pet.isShiny === true)
    const { Box, Client } = $.ui.resolve(e)
    const knight = pet.species === 'knight' && knightFor(e.props.maxColumns, e.props.floatRows, hasBand)
    if (knight) {
      const { size, rows } = knight
      return (
        <Box width={knight.columns} height={1}>
          <Box position="absolute" bottom={0} left={0} width={knight.columns} height={rows}>
            <Client
              key="knight"
              module="./knight.tsx"
              props={{ name, color, size }}
              width={knight.columns}
              height={rows}
            />
          </Box>
        </Box>
      )
    }
    // It floats up from its cell, which is cut where it is taller than the prompt.
    return (
      <Box width={columns} height={1}>
        <Box position="absolute" bottom={0} left={0} width={columns} height={PET.rows}>
          <Client
            key="pet"
            module="./pet.tsx"
            props={{ name, color, eye: 'o', frames: SPECIES[pet.species ?? 'snowman'].frames }}
            width={columns}
            height={PET.rows}
          />
        </Box>
        {effect && (
          <Box position="absolute" bottom={4} left={0} width={1} height={1}>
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
    const pet = await read($, config)
    const { species } = pet
    const rarity = pet.rarity ? RARITIES[pet.rarity] : undefined
    const color = pet.color ?? rarity?.color ?? hatched?.rarity.color ?? 'inactive'
    const shape = species ? SPECIES[species] : (hatched?.species ?? SPECIES.snowman)
    const name = pet.name ?? hatched?.name ?? 'Snowy'
    const eye = hatched?.eye ?? 'o'
    const effect = effectOf(pet, pet.isShiny ?? hatched?.isShiny === true)
    const kind = `${pet.isShiny ? 'shiny ' : ''}${pet.rarity ?? 'its own rarity'} ${shape.name}`
    const { Box, Button, Text } = $.ui.resolve(e)
    const width = Math.max(PET.columns, name.length)

    const preview = () => {
      if (e.surface !== 'terminal' && e.surface !== 'desktop') {
        return (
          <Box mono flexDirection="column">
            {(shape.frames[0] ?? []).map(row => (
              <Text color={color}>{row.replaceAll('{E}', eye)}</Text>
            ))}
          </Box>
        )
      }
      const { Client } = $.ui.resolve(e)
      const [art] = KNIGHT
      if (species === 'knight' && art) {
        return (
          <Box mono width={art.columns} height={art.rows + 1} flexShrink={0}>
            <Client
              key="preview-knight"
              module="./knight.tsx"
              props={{ name, color, size: 0 }}
              width={art.columns}
              height={art.rows + 1}
            />
          </Box>
        )
      }
      return (
        <Box mono width={width} height={PET.rows}>
          <Client
            key="preview"
            module="./pet.tsx"
            props={{ name, color, eye, frames: shape.frames }}
            width={width}
            height={PET.rows}
          />
          {effect && (
            <Box position="absolute" top={2} left={0} width={1} height={1}>
              <Client key="preview-effect" module="./effect.tsx" props={effect} width={1} height={1} />
            </Box>
          )}
        </Box>
      )
    }

    return (
      <Box flexDirection="column" gap={1}>
        <Box gap={2} borderStyle="round" borderColor={color} paddingX={1}>
          {preview()}
          <Box flexDirection="column" justifyContent="center">
            <Text color={color}>{rarity ? '★'.repeat(rarity.stars) : ' '}</Text>
            <Text bold>{name}</Text>
            <Text color={color}>{kind}</Text>
            {!pet.isOn && <Text dimColor>turned off</Text>}
          </Box>
        </Box>
        <Box columnGap={1} flexWrap="wrap">
          <Button
            key="species-own"
            label={species === null ? '✓ yours' : 'yours'}
            onPress={() => save($, { species: null })}
          />
          {SPECIES_NAMES.map(one => (
            <Button
              key={`species-${one}`}
              label={one === species ? `✓ ${one}` : one}
              onPress={() => save($, { species: one })}
            />
          ))}
        </Box>
        <Box flexDirection="column">
          {RARITY_NAMES.map(one => (
            <Box gap={1}>
              <Button
                key={`rarity-${one}`}
                label={one.padEnd(9)}
                onPress={() => save($, { rarity: one })}
              />
              <Text color={RARITIES[one].color}>
                {`${'★'.repeat(RARITIES[one].stars)} ${chanceOf(one)}`}
                {pet.rarity === one ? ' ✓' : ''}
              </Text>
            </Box>
          ))}
          <Box gap={1}>
            <Button key="rarity-own" label="its own  " onPress={() => save($, { rarity: null })} />
            <Text>{pet.rarity === null ? '✓' : ''}</Text>
          </Box>
        </Box>
        <Box columnGap={1} flexWrap="wrap">
          <Button
            key="shiny"
            label={pet.isShiny ? 'Shiny: on' : 'Shiny: off'}
            onPress={() => save($, { isShiny: !pet.isShiny })}
          />
          <Button key="roll" label="Roll" onPress={() => save($, { rarity: roll(Math.random()) })} />
          <Button
            key="on"
            label={pet.isOn ? 'Turn off' : 'Turn on'}
            onPress={() => save($, { isOn: !pet.isOn })}
          />
        </Box>
        <Text dimColor>Only the looks change. /pet help lists the rest.</Text>
      </Box>
    )
  })
}
