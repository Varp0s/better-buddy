import type { SpeciesName } from '../types'

/** `{E}` is an eye. A frame is five rows of twelve columns, the first left free for a hat. */
export type Species = { name: string; face: string; frames: string[][] }

const COLUMNS = 12
const BLANK = ' '.repeat(COLUMNS)

const pad = (row: string) => row + ' '.repeat(Math.max(0, COLUMNS - row.replaceAll('{E}', 'o').length))

/** `moved` is the art with something moved: a wing, a tail, an ear. */
function draw(name: string, face: string, art: string[], moved: string[]): Species {
  const [still, other] = [art, moved].map(rows => [BLANK, ...rows.map(pad)])
  return { name, face, frames: [still ?? [], other ?? [], still ?? []] }
}

/** Every drawing here is this mod's own. */
export const SPECIES: Record<SpeciesName, Species> = {
  snowman: draw(
    'snowman',
    '({E}-{E})',
    ['    _[]_', '   ( {E}{E} )', '  \\( :: )/', '   (____)'],
    ['    _[]_', '  \\( {E}{E} )/', '   ( :: )', '   (____)'],
  ),
  penguin: draw(
    'penguin',
    '({E}<>{E})',
    ['    ____', '   /{E}  {E}\\', '  /( <> )\\', '   (_)(_)'],
    ['    ____', '   /{E}  {E}\\', ' --( <> )--', '   (_)(_)'],
  ),
  owl: draw(
    'snowy owl',
    '{{E}v{E}}',
    ['   {\\__/}', '   ({E}  {E})', '  //)vv(\\\\', '   -"--"-'],
    ['   {\\__/}', ' \\\\({E}  {E})//', '    )vv(', '   -"--"-'],
  ),
  fox: draw(
    'arctic fox',
    '<{E}.{E}>',
    ['  |\\__/|', '  /{E}  {E}\\', ' <_ .. _>', '   \\__/~~~'],
    ['  |\\__/|  ~', '  /{E}  {E}\\ ~', ' <_ .. _>~', '   \\__/~'],
  ),
  moose: draw(
    'moose',
    'w({E}{E})w',
    [' \\_|    |_/', '   ({E}  {E})', '   | ,, |', '    \\__/'],
    [' \\_|    |_/', '  ~({E}  {E})~', '   | ,, |', '    \\__/'],
  ),
  goose: draw(
    'snow goose',
    '<({E} )',
    ['    __', '  <({E} )', '    ||___,', '    (____/'],
    ['    __', '  <({E} ) __', '    ||_//_,', '    (____/'],
  ),
  yak: draw(
    'yak',
    '~{{E}{E}}~',
    [' (\\.~~~~./)', '   {{E}  {E}}', '  /{ (..) }\\', '   "    "'],
    [' (\\.~~~~./)', '   {{E}  {E}}', '  \\{ (..) }/', '    "  "'],
  ),
  seal: draw(
    'seal',
    '({E}..{E})',
    ['    .--.', '   ( {E}{E} )', '   /=..=\\__', '  (__/\\___>>'],
    ['    .--.', '   ( {E}{E} ) >>', '   /=..=\\_/', '  (__/\\___)'],
  ),
  lynx: draw(
    'lynx',
    '^{E}Y{E}^',
    ["   ',__,'", '   ( {E}{E} )', '  =( YY )=', '   (")(")'],
    ["   ',__,'", '   ( {E}{E} ) ,', '  =( YY )=/', '   (")(")'],
  ),
  squirrel: draw(
    'squirrel',
    '({E}.{E})S',
    ['   ,_,  __', '  ({E}.{E})(  )', '   />o\\ ) )', '  (__)_/_/'],
    ['   ,_,  __', '  ({E}.{E})(  )', '   /o<\\( (', '  (__)_\\_\\'],
  ),
  cat: draw(
    'cat',
    '={E}.{E}=',
    ['   /\\_/\\', '  ( {E}.{E} )', '  /( " )\\', '   (_|_)__/'],
    ['   /\\_/\\', '  ( {E}.{E} )', '  /( " )\\ )', '   (_|_)_/'],
  ),
  dragon: draw(
    'dragon',
    '<{E}~{E}>',
    ['   ^_/\\_^', '  /{E}    {E}\\', '  \\ .~~. /', '   \\vvvv/~~>'],
    ['   ^_/\\_^', '  /{E}    {E}\\', '  \\ .~~. /*', '   \\vvvv/~>'],
  ),
}
export const SPECIES_NAMES = Object.keys(SPECIES) as SpeciesName[]
