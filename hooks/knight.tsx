import type { ClientModule } from 'claude-code'

import { COLORS, KNIGHT, type Pose } from './knight-art'

/** `size` is an index into KNIGHT. */
export type KnightProps = { name: string; color: string; size: number }
type State = { elapsed: number; happy: number; dizzy: number }

const TICK_MS = 100
const HAPPY_MS = 1800
const DIZZY_MS = 2400
/** This many clicks before it calms down make it dizzy. */
const DIZZY_CLICKS = 4
const BLINK_EVERY_MS = 5200
const RAISE_EVERY_MS = 9000
const RAISE_MS = 1200

function poseAt({ elapsed, happy, dizzy }: State): Pose {
  if (dizzy > 0) return 'dizzy'
  if (happy > 0) return 'happy'
  if (elapsed % RAISE_EVERY_MS >= RAISE_EVERY_MS - RAISE_MS) return 'raised'
  return elapsed % BLINK_EVERY_MS >= BLINK_EVERY_MS - 200 ? 'blink' : 'still'
}

/** A row cut where its colours change; `key` is the front's and the back's. */
function runsOf(blocks: string, colors = '', backs = ''): { text: string; key: string }[] {
  const runs: { text: string; key: string }[] = []
  for (const [index, block] of [...blocks].entries()) {
    const key = `${colors[index] ?? ' '}${backs[index] ?? ' '}`
    const last = runs.at(-1)
    if (last?.key === key) last.text += block
    else runs.push({ text: block, key })
  }
  return runs
}

/** The knight cat in coloured blocks, and its name where there is a row left for it. */
const Knight: ClientModule<KnightProps, State> = ({ name, color, size }, surface) => {
  const { Box, Text } = surface.elements
  if (surface.state === undefined) {
    let state: State = { elapsed: 0, happy: 0, dizzy: 0 }
    let clicks = 0
    surface.setState(state)
    surface.onPointer(({ type, button }) => {
      if (type !== 'down' || button !== 'left') return
      clicks = state.happy > 0 ? clicks + 1 : 1
      const dizzy = clicks >= DIZZY_CLICKS ? DIZZY_MS : state.dizzy
      state = { ...state, happy: HAPPY_MS, dizzy }
      surface.setState(state)
    })
    surface.every(TICK_MS, () => {
      const isStill = surface.isMotionReduced || !surface.isWindowFocused
      if (isStill && state.happy === 0 && state.dizzy === 0) return
      state = {
        elapsed: isStill ? state.elapsed : state.elapsed + TICK_MS,
        happy: Math.max(0, state.happy - TICK_MS),
        dizzy: Math.max(0, state.dizzy - TICK_MS),
      }
      surface.setState(state)
    })
  }
  const state = surface.state ?? { elapsed: 0, happy: 0, dizzy: 0 }
  const art = KNIGHT[size]
  if (!art) return <Text> </Text>
  const { blocks, colors, backs } = art.poses[poseAt(state)]
  const isBeat = state.happy % 600 < 300

  return (
    <Box flexDirection="column" alignItems="center">
      {blocks.map((row, index) => (
        <Text>
          {runsOf(row, colors[index], backs[index]).map(({ text, key }) => (
            <Text color={COLORS[key[0] ?? '']} backgroundColor={COLORS[key[1] ?? '']}>
              {text}
            </Text>
          ))}
        </Text>
      ))}
      {surface.rows > art.rows && <Text color={color}>{name.slice(0, art.columns)}</Text>}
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
