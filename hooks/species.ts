import type { SpeciesName } from '../types'

/** `{E}` is an eye. A frame is five rows of twelve columns. */
export type Species = { name: string; face: string; frames: string[][] }

const COLUMNS = 12

/** The rows of a drawing, its first line break left out, each filled up to the full width. */
function rowsOf(art: string): string[] {
  return art
    .split('\n')
    .slice(1, 6)
    .map(row => row + ' '.repeat(Math.max(0, COLUMNS - row.replaceAll('{E}', 'o').length)))
}

/** `moves` are rows that change, by their index: one set for each of the two moving frames. */
function draw(
  name: string,
  face: string,
  art: string,
  ...moves: [Record<number, string>, Record<number, string>]
): Species {
  const still = rowsOf(art)
  const moved = moves.map(move =>
    rowsOf(`\n${still.map((row, index) => move[index] ?? row).join('\n')}`),
  )
  return { name, face, frames: [still, ...moved] }
}

const r = String.raw

/** Every drawing here is this mod's own. */
export const SPECIES: Record<SpeciesName, Species> = {
  snowman: draw(
    'snowman',
    '({E}-{E})',
    r`
     __
   _[__]_
   ( {E}{E} )
 -<( :: )>-
   (____)`,
    { 2: r` \ ( {E}{E} ) /`, 3: r`  '( :: )'` },
    { 2: r`   ( {E}{E} ) /`, 3: r` -<( :: )'` },
  ),
  penguin: draw(
    'penguin',
    '({E}<>{E})',
    r`
    .--.
   /{E}  {E}\
   \ <> /
  /(~~~~)\
   'm--m'`,
    { 3: r` --(~~~~)--` },
    { 3: r`  /(~~~~)--`, 4: r`    m--m'` },
  ),
  owl: draw(
    'snowy owl',
    '{{E}v{E}}',
    r`
   /\__/\
  ( {E}  {E} )
  (  \/  )
  /(::::)\
    "  "`,
    { 3: r` \_(::::)_/` },
    { 1: r`  ({E}  {E}  )`, 2: r`  ( \/   )` },
  ),
  fox: draw(
    'arctic fox',
    '<{E}.{E}>',
    r`
  |\   /|
  | \_/ |
  \ {E} {E} /
   \ . /_.~.
    "\_(___)`,
    { 3: r`   \ . / .~.`, 4: r`    "\_(__/` },
    { 0: r`  /\   /|` },
  ),
  moose: draw(
    'moose',
    'w({E}{E})w',
    r`
 |_|_  _|_|
  ~( {E}{E} )~
    |  |
   (.  .)
    '--'`,
    { 1: r`  -( {E}{E} )-` },
    { 4: r`    '~~'` },
  ),
  goose: draw(
    'snow goose',
    '<({E} )',
    r`
    __
  <({E} )
    \ \___,
    ( '== )
     "LL-"`,
    { 1: r` =<({E} )`, 3: r`    ( ~~~ )` },
    { 2: r`    \ \__,`, 3: r`    ( '== )>` },
  ),
  yak: draw(
    'yak',
    '~{{E}{E}}~',
    r`
 (__    __)
   \~~~~/
  {{{E}  {E}}}
  {{ .. }}
  /|/||\|\ `,
    { 4: r`  \|\||/|/` },
    { 3: r`  {{ ,, }}` },
  ),
  seal: draw(
    'seal',
    '({E}ww{E})',
    r`

    .--.
   / {E}{E} \
  (= ww =)__
  (/____\_/<`,
    { 3: r`  (= ww =) <`, 4: r`  (/____\_/` },
    { 3: r`  (= oo =)__` },
  ),
  lynx: draw(
    'lynx',
    '^{E}Y{E}^',
    r`
   ,    ,
   |\__/|
  =( {E}{E} )=
   ( vv )
   (")(")_,`,
    { 4: r`   (")(")_/` },
    { 0: r`    ,  ,` },
  ),
  squirrel: draw(
    'squirrel',
    '({E}.{E})S',
    r`
   ,,   .-.
  ({E}.{E})(   )
   >@  )  /
  (   )( (
   "" '---'`,
    { 2: r`   >@< )  /` },
    { 0: r`   ,,    .-.`, 1: r`  ({E}.{E}) (  )` },
  ),
  cat: draw(
    'cat',
    '={E}.{E}=',
    r`
   /\_/\
  ( {E}.{E} )
   ) - (
  /     \ )
  \_|_|_/_/`,
    { 3: r`  /     \(`, 4: r`  \_|_|_/_)` },
    { 0: r`   /\_/|` },
  ),
  dragon: draw(
    'dragon',
    '<{E}~{E}>',
    r`
   /\  /\
  /({E}  {E})\
 /| \~~/ |\
 \/(::::)\/
   ^^  ^^\>`,
    { 1: r` _/({E}  {E})\_`, 2: r` \| \~~/ |/`, 3: r`   (::::)` },
    { 2: r` /| \~~/*~*` },
  ),
  knight: draw(
    'knight cat',
    '+({E}w{E})',
    r`
 ^ /\_n_/\
 |(  {E}w{E}  )
 | \_===_/
-+-@[###]\
 ! (_/ \_)`,
    { 0: r` * /\_n_/\ ` },
    { 0: r` | /\_n_/\ `, 2: r`-+-\_===_/`, 3: r` !-@[###]\ `, 4: r`   (_/ \_)` },
  ),
}
export const SPECIES_NAMES = Object.keys(SPECIES) as SpeciesName[]
