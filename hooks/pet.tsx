import type { ClientModule } from 'claude-code'

export type PetProps = { name: string; color: string; frames: string[][]; eye: string }
type State = { elapsed: number; happy: number; dizzy: number }

const TICK_MS = 100
const HAPPY_MS = 1800
const DIZZY_MS = 2400
/** This many clicks before it calms down make it dizzy. */
const DIZZY_CLICKS = 4
const BLINK_EVERY_MS = 7200
/** Which frame shows, half a second each. */
const DANCE = [0, 0, 0, 1, 0, 0, 0, 0, 2, 0]

/** The pet of the card's preview, and the one that stands in while the buddy is away. */
const Pet: ClientModule<PetProps, State> = ({ name, color, frames, eye: own }, surface) => {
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
  const { elapsed, happy, dizzy } = surface.state ?? { elapsed: 0, happy: 0, dizzy: 0 }
  const isBlinking = elapsed % BLINK_EVERY_MS >= BLINK_EVERY_MS - 200
  const eye = dizzy > 0 ? '@' : happy > 0 ? '^' : isBlinking ? '-' : own
  const hearts = happy % 600 < 300 ? '♥   ♥' : ' ♥ ♥ '
  const frame = frames[DANCE[Math.floor(elapsed / 500) % DANCE.length] ?? 0] ?? frames[0] ?? []
  // The first row is a hat's: the hearts take it.
  const rows = frame.slice(1)

  return (
    <Box flexDirection="column" alignItems="center">
      <Text color="error">{happy > 0 ? hearts : ' '}</Text>
      {rows.map(row => (
        <Text color={color}>{row.replaceAll('{E}', eye)}</Text>
      ))}
      <Text color={color}>{name}</Text>
    </Box>
  )
}

export default Pet
