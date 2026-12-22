import type { ClientModule } from 'claude-code'

import { COLORS, KNIGHT, type Pose, type Row } from './knight-art'

/**
 * `size` is an index into the arts of `detail`, `pats` counts the clicks on any knight, and `rows` cuts the drawing to
 * its first ones.
 */
export type KnightProps = {
  size: number
  detail: keyof typeof KNIGHT
  pats: number
  rows?: number
}
type State = { elapsed: number; happy: number; dizzy: number; clicks: number; pats: number }

const TICK_MS = 100
const HAPPY_MS = 1800
const DIZZY_MS = 2400
/** This many clicks before it calms down make it dizzy. */
const DIZZY_CLICKS = 4
const BLINK_EVERY_MS = 5200
/** The cape waves for the end of each of these, a step at a time. */
const WAVE_EVERY_MS = 4800
const WAVE_STEP_MS = 300
const WAVE: Pose[] = ['waveUp', 'still', 'waveDown', 'still', 'waveUp', 'still']

function poseAt({ elapsed, happy, dizzy }: State): Pose {
  if (dizzy > 0) return 'dizzy'
  if (happy > 0) return 'happy'
  if (elapsed % BLINK_EVERY_MS >= BLINK_EVERY_MS - 200) return 'blink'
  const left = WAVE_EVERY_MS - (elapsed % WAVE_EVERY_MS)
  return WAVE[WAVE.length - Math.ceil(left / WAVE_STEP_MS)] ?? 'still'
}

/** A row cut where its colours change; `key` is the front's and the back's. */
function runsOf([blocks, fronts, backs]: Row): { text: string; key: string }[] {
  const runs: { text: string; key: string }[] = []
  for (const [index, block] of [...blocks].entries()) {
    const key = `${fronts[index] ?? ' '}${backs[index] ?? ' '}`
    const last = runs.at(-1)
    if (last?.key === key) last.text += block
    else runs.push({ text: block, key })
  }
  return runs
}

/** The knight cat in coloured blocks. A click goes to the hooks: two of these may draw one knight. */
const Knight: ClientModule<KnightProps, State> = ({ size, detail, pats, rows }, surface) => {
  const { Box, Text } = surface.elements
  let state = surface.state
  if (state === undefined) {
    state = { elapsed: 0, happy: 0, dizzy: 0, clicks: 0, pats }
    surface.setState(state)
    surface.onPointer(({ type, button }) => {
      if (type === 'down' && button === 'left') surface.post('pat')
    })
    surface.every(TICK_MS, () => {
      const now = surface.state
      const isStill = surface.isMotionReduced || !surface.isWindowFocused
      if (!now || (isStill && now.happy === 0 && now.dizzy === 0)) return
      surface.setState({
        ...now,
        elapsed: isStill ? now.elapsed : now.elapsed + TICK_MS,
        happy: Math.max(0, now.happy - TICK_MS),
        dizzy: Math.max(0, now.dizzy - TICK_MS),
      })
    })
  } else if (state.pats !== pats) {
    const clicks = (state.happy > 0 ? state.clicks : 0) + pats - state.pats
    const dizzy = clicks >= DIZZY_CLICKS ? DIZZY_MS : state.dizzy
    state = { ...state, pats, clicks, happy: HAPPY_MS, dizzy }
    surface.setState(state)
  }
  const art = KNIGHT[detail][size]
  if (!art) return <Text> </Text>
  const changes = art.changes[poseAt(state)]
  const isBeat = state.happy % 600 < 300

  return (
    <Box flexDirection="column" alignItems="center">
      {art.still.slice(0, rows).map((row, index) => (
        <Text>
          {runsOf(changes[index] ?? row).map(({ text, key }) => (
            <Text color={COLORS[key[0] ?? '']} backgroundColor={COLORS[key[1] ?? '']}>
              {text}
            </Text>
          ))}
        </Text>
      ))}
      {state.happy > 0 && (
        <Box position="absolute" top={1} right={0} flexDirection="column">
          <Text color="error">{isBeat ? ' ♥' : '♥ '}</Text>
          <Text color="error">{isBeat ? '♥ ' : ' ♥'}</Text>
        </Box>
      )}
    </Box>
  )
}

export default Knight
