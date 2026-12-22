import type { ClientModule } from 'claude-code'

const FRAME_MS = 300
/** Frames of rest between two showings. */
const REST = 8

/** A glint beside the buddy's head, a character a frame. */
const Effect: ClientModule<{ frames: string; color: string }, number> = (
  { frames, color },
  surface,
) => {
  const { Text } = surface.elements
  if (surface.state === undefined) {
    let tick = 0
    surface.setState(tick)
    surface.every(FRAME_MS, () => {
      if (surface.isMotionReduced || !surface.isWindowFocused) return
      tick += 1
      surface.setState(tick)
    })
  }
  const at = surface.isMotionReduced
    ? Math.floor(frames.length / 2)
    : (surface.state ?? 0) % (frames.length + REST)
  return <Text color={color}>{frames[at] ?? ' '}</Text>
}

export default Effect
