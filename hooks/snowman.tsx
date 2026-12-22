import type { ClientModule } from 'claude-code'

type State = { elapsed: number; happy: number; dizzy: number }

const BODY = ['   ___   ', ' _[___]_ ', ' ( {E} {E} ) ', '\\(  :  )/', ' (  :  ) ']
const TICK_MS = 100
const HAPPY_MS = 1800
const DIZZY_MS = 2400
/** This many clicks before it calms down make it dizzy. */
const DIZZY_CLICKS = 4
const BLINK_EVERY_MS = 7200

/** The pet that stands in while the built-in buddy is away. */
const Snowman: ClientModule<{ name: string; color: string }, State> = (
  { name, color },
  surface,
) => {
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
  const eye = dizzy > 0 ? '@' : happy > 0 ? '^' : isBlinking ? '-' : 'o'
  const hearts = happy % 600 < 300 ? '♥   ♥' : ' ♥ ♥ '

  return (
    <Box flexDirection="column" alignItems="center">
      <Text color="error">{happy > 0 ? hearts : ' '}</Text>
      {BODY.map(row => (
        <Text color={color}>{row.replaceAll('{E}', eye)}</Text>
      ))}
      <Text color={color}>{name}</Text>
    </Box>
  )
}

export default Snowman
