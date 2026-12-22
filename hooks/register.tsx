import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, RenderPropsOf, RenderViewport } from 'claude-code'

import type { Config, RarityName, SpeciesName } from '../types'
import { chanceOf, RARITIES, RARITY_NAMES, roll, SHINY_EFFECT } from './rarities'
import { KNIGHT } from './knight-art'
import { BUDDY, type Buddy, buddyIn, dressTree, replaceSprite, widthOf } from './skin'
import { SPECIES, SPECIES_NAMES } from './species'

const DEFAULTS: Config = {
  isOn: true,
  isBig: true,
  species: null,
  rarity: 'legendary',
  isShiny: true,
  name: null,
  color: null,
}
const CARD = 'better-buddy'
const MOST_NAME = 24
const CARD_COLUMNS = 48
const CARD_ROWS = 48
/** What the card's frame takes of its width, and the rows its buttons need under a tall picture. */
const CARD_FRAME = 4
const CARD_BUTTONS = 16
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
/pet size big|small  the knight: at full length, or its face alone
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
    case 'size':
      if (rest !== 'big' && rest !== 'small') return '/pet size big|small'
      await save($, { isBig: rest === 'big' })
      return 'Done. Only the knight has two sizes, and the big one needs a wide window.'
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

/** The knight beside the prompt, the smallest: as tall as the room under a band and a short footer. */
const SMALL = KNIGHT.fine.length - 1
const BESIDE = KNIGHT.fine[SMALL] ?? { columns: 0, rows: 0 }
/** The one at full length: its feet are beside the prompt, and what is higher than that is in the band above. */
const STANDING_SIZE = SMALL - 1
const STANDING = KNIGHT.fine[STANDING_SIZE] ?? BESIDE
/** The band ends this far before the right edge, so the feet do too. */
const BAND_MARGIN = 5
const FEET_COLUMNS = STANDING.columns + BAND_MARGIN
/** The columns that the knight leaves to the other rows of the band. */
const LEAST_BAND = 60

function sizeOf(size: number) {
  const { columns, rows } = KNIGHT.fine[size] ?? BESIDE
  return { columns, rows }
}

/** The largest knight that leaves the card's buttons in sight, else the small one. */
function largestKnight(bodyColumns: number, bodyRows: number) {
  const fits = KNIGHT.fine.findIndex(
    ({ columns, rows }) => columns + CARD_FRAME <= bodyColumns && rows + CARD_BUTTONS <= bodyRows,
  )
  const size = fits < 0 ? SMALL : fits
  return { size, ...sizeOf(size) }
}

/** Whether the terminal draws eight pixels a character, without gaps. */
async function drawsFine($: EngineInterface): Promise<boolean> {
  const [windows, kitty, program] = await Promise.all([
    $.env.get('WT_SESSION'),
    $.env.get('KITTY_WINDOW_ID'),
    $.env.get('TERM_PROGRAM'),
  ])
  return Boolean(windows || kitty) || program === 'ghostty'
}

export const register: Register = on => {
  let isFace = false
  let isStanding = false
  /** What the cells beside the prompt may take. */
  let besideColumns = 0
  /** The clicks on any knight. */
  let pats = 0
  let isFine = false
  const detailOn = (surface: string) => (surface === 'terminal' && isFine ? 'fine' : 'plain')
  /** The buddy as it hatched, once it has been drawn. */
  let hatched: Buddy | undefined

  on('session.start', async ($, e, next) => {
    const saved = (await $.store.get('config')) as Partial<Config> | undefined
    const pet = { ...DEFAULTS, ...saved }
    // Another version of the mod may have saved a pick that this one lacks.
    if (pet.rarity && !Object.hasOwn(RARITIES, pet.rarity)) pet.rarity = null
    if (pet.species && !Object.hasOwn(SPECIES, pet.species)) pet.species = null
    await update($, config, () => pet)
    isFine = await drawsFine($)
    await $.command.register({ name: 'pet', description: 'Customize how your buddy looks' })
    return next(e)
  })

  on('ui.message', ($, e, next) => {
    if (e.data === 'pat') {
      pats += 1
      $.ui.invalidate('ui.render')
    }
    return next(e)
  })

  on('command.run', { command: 'pet' }, async ($, e) => ({ text: await run($, e.args) }))

  // The built-in buddy: what it says and does stays its own, only its looks change.
  on('ui.render', { component: 'BesidePrompt', plugin: BUDDY }, async ($, e, next) => {
    const tree = await next(e)
    if (besideColumns !== e.props.maxColumns) {
      besideColumns = e.props.maxColumns
      $.ui.invalidate('ui.render')
    }
    const pet = await read($, config)
    hatched = buddyIn(tree, 'sprite') ?? hatched
    if (!pet.isOn || (e.surface !== 'terminal' && e.surface !== 'desktop')) return tree
    const buddy = buddyIn(tree, 'sprite')
    const dressed = dressTree(tree, pet)
    if (buddy && isStanding) {
      const { Box, Client } = $.ui.resolve(e)
      const knight = replaceSprite(
        dressed,
        <Box position="absolute" bottom={0} left={0} width={STANDING.columns} height={STANDING.rows}>
          <Client
            key="buddy-feet"
            module="./knight.tsx"
            props={{ size: STANDING_SIZE, detail: detailOn(e.surface), pats }}
            width={STANDING.columns}
            height={STANDING.rows}
          />
        </Box>,
        FEET_COLUMNS,
      )
      if (knight) return knight
    }
    if (buddy && pet.species === 'knight' && e.props.maxColumns >= BESIDE.columns) {
      const { Box, Client } = $.ui.resolve(e)
      const { columns, rows } = BESIDE
      const effect = effectOf(pet, pet.isShiny ?? buddy.isShiny === true)
      const knight = replaceSprite(
        dressed,
        <Box position="absolute" bottom={0} left={0} width={columns} height={rows}>
          <Client
            key="buddy-knight"
            module="./knight.tsx"
            props={{ size: SMALL, detail: detailOn(e.surface), pats }}
            width={columns}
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
      if (knight) return knight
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

  /**
   * The rows of the standing knight that are in the band, or undefined where it has no room. The band and all below it
   * may take half of the terminal, and `maxRows` is what is left of that: the rest is what the feet stand beside.
   */
  const rowsInBand = (
    { maxRows, bodyColumns, isCollapsed, hasSurvey }: RenderPropsOf['AbovePrompt' | 'AbovePromptList'],
    viewport: RenderViewport | undefined,
    pet: Config,
  ) => {
    if (!viewport || !pet.isOn || !pet.isBig || pet.species !== 'knight') return undefined
    if (isFace || isCollapsed || hasSurvey || besideColumns < FEET_COLUMNS) return undefined
    if (bodyColumns < STANDING.columns + LEAST_BAND) return undefined
    const rows = Math.max(0, STANDING.rows - (Math.floor(viewport.rows / 2) - maxRows))
    return rows <= Math.min(maxRows, STANDING.rows - 1) ? rows : undefined
  }

  // The other plugins lay their rows out in what the knight leaves. One above this mod does not hear it.
  on('ui.render', { component: 'AbovePrompt', plugin: '*' }, async ($, e, next) => {
    const pet = await read($, config)
    if (e.surface !== 'terminal' || !rowsInBand(e.props, e.viewport, pet)) return next(e)
    const bodyColumns = e.props.bodyColumns - STANDING.columns
    return next({ ...e, props: { ...e.props, bodyColumns } })
  })

  on('ui.render', { component: 'AbovePromptList' }, async ($, e, next) => {
    const list = await next(e)
    const pet = await read($, config)
    const { columns } = STANDING
    const rows = e.surface === 'terminal' ? rowsInBand(e.props, e.viewport, pet) : undefined
    const wasStanding = isStanding
    // A row that did not hear of the knight would be cut.
    isStanding =
      rows !== undefined &&
      e.props.rows.every(row => widthOf(row.tree) <= e.props.bodyColumns - (rows && columns))
    if (isStanding !== wasStanding) $.ui.invalidate('ui.render')
    if (!isStanding || !rows || e.surface !== 'terminal') return list
    const { Box, Client } = $.ui.resolve(e)
    const effect = effectOf(pet, pet.isShiny ?? hatched?.isShiny === true)
    return (
      <Box alignItems="flex-end">
        {list}
        <Box width={columns} height={rows} flexShrink={0}>
          <Client
            key="standing-knight"
            module="./knight.tsx"
            props={{ size: STANDING_SIZE, detail: detailOn(e.surface), pats, rows }}
            width={columns}
            height={rows}
          />
          {effect && rows > 1 && (
            <Box position="absolute" top={1} right={1} width={1} height={1}>
              <Client key="standing-effect" module="./effect.tsx" props={effect} width={1} height={1} />
            </Box>
          )}
        </Box>
      </Box>
    )
  })

  // Without the built-in buddy (out of season, or turned off) a pet stands in.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    if (e.surface !== 'terminal' && e.surface !== 'desktop') return next(e)
    const pet = await read($, config)
    const name = pet.name ?? 'Snowy'
    const columns = Math.max(PET.columns, name.length)
    if (besideColumns !== e.props.maxColumns) {
      besideColumns = e.props.maxColumns
      $.ui.invalidate('ui.render')
    }
    if (!pet.isOn || e.props.maxColumns < columns) return next(e)
    const color = pet.color ?? RARITIES[pet.rarity ?? 'common'].color
    const effect = effectOf(pet, pet.isShiny === true)
    const { Box, Client } = $.ui.resolve(e)
    if (pet.species === 'knight' && e.props.maxColumns >= BESIDE.columns) {
      const { columns, rows } = isStanding ? STANDING : BESIDE
      const size = isStanding ? STANDING_SIZE : SMALL
      return (
        <Box width={isStanding ? FEET_COLUMNS : columns} height={1}>
          <Box position="absolute" bottom={0} left={0} width={columns} height={rows}>
            <Client
              key="knight"
              module="./knight.tsx"
              props={{ size, detail: detailOn(e.surface), pats }}
              width={columns}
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

    const { bodyColumns, scroll } = e.props
    const knight =
      species !== 'knight'
        ? undefined
        : pet.isBig
          ? largestKnight(bodyColumns, scroll.bodyRows)
          : { size: SMALL, ...sizeOf(SMALL) }
    const isTall = knight !== undefined && knight.size !== SMALL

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
      if (knight) {
        const { columns, rows, size } = knight
        return (
          <Box mono width={columns} height={rows} flexShrink={0}>
            <Client
              key="preview-knight"
              module="./knight.tsx"
              props={{ size, detail: detailOn(e.surface), pats }}
              width={columns}
              height={rows}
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
        <Box
          gap={isTall ? 0 : 2}
          borderStyle="round"
          borderColor={color}
          paddingX={1}
          flexDirection={isTall ? 'column' : 'row'}
          alignItems={isTall ? 'center' : 'stretch'}
        >
          {preview()}
          <Box
            flexDirection={isTall ? 'row' : 'column'}
            columnGap={1}
            flexWrap={isTall ? 'wrap' : 'nowrap'}
            justifyContent="center"
          >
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
        <Box columnGap={1} flexWrap="wrap">
          {species === 'knight' && (
            <Button
              key="size"
              label={`Size: ${pet.isBig ? 'big' : 'small'}`}
              onPress={() => save($, { isBig: !pet.isBig })}
            />
          )}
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
        <Text dimColor>Only the looks change. /pet help lists the rest.</Text>
      </Box>
    )
  })
}
