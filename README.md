# better-buddy

A mod for Claude Code that restyles your `/buddy` pet. Pick one of twelve pets and ten rarities, make it shiny, give it your own colour and name, or roll for luck.

Your buddy stays your buddy: it keeps its animations, its reactions to clicks and what it says. Only its looks change, and only on your screen. `/buddy` still shows the one you hatched. When there is no buddy to dress (out of season, or turned off), a pet of the mod's own stands in; it reacts to clicks but does not talk.

```
╭──────────────────────────────────────────────╮
│ ✧   ____       ★★★★★★★                       │
│    /·  ·\      Gobby                         │
│   /( <> )\     shiny celestial penguin       │
│    (_)(_)                                    │
╰──────────────────────────────────────────────╯
[ yours ] [ snowman ] [ ✓ penguin ] [ owl ] ...
```

`/pet` opens a card with a live preview: what you pick shows at once, and you can click the pet to try it.

## Install

At the prompt of a terminal session:

```
/plugin install better-buddy --marketplace Varp0s/better-buddy
```

From a shell:

```
claude plugin install better-buddy --marketplace Varp0s/better-buddy
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `Varp0s/better-buddy`, then Add plugin.

In the terminal, buddies need fullscreen mode: run `/tui fullscreen`.

## Pets

`yours` keeps the one you hatched. The others, drawn for this mod:

```
    _[]_        ____       {\__/}      |\__/|      \_|    |_/     __
   ( oo )      /o  o\      (o  o)      /o  o\        (o  o)     <(o )
  \( :: )/    /( <> )\    //)vv(\\    <_ .. _>       | ,, |       ||___,
   (____)      (_)(_)      -"--"-      \__/~~~       \__/        (____/
  snowman     penguin       owl          fox         moose        goose

 (\.~~~~./)    .--.       ',__,'      ,_,  __        /\_/\       ^_/\_^
   {o  o}     ( oo )       ( oo )    (o.o)(  )      ( o.o )     /o    o\
  /{ (..) }\  /=..=\__    =( YY )=    />o\ ) )     /( " )\     \ .~~. /
   "    "    (__/\___>>    (")(")    (__)_/_/       (_|_)__/    \vvvv/~~>
    yak         seal        lynx      squirrel        cat         dragon
```

## Rarities

| Rarity | Stars | Weight | Chance | Colour | Effect |
| --- | --- | --- | --- | --- | --- |
| common | ★ | 60 | 59% | grey | |
| uncommon | ★★ | 25 | 25% | green | |
| rare | ★★★ | 10 | 9.9% | blue | |
| epic | ★★★★ | 4 | 4% | purple | |
| legendary | ★★★★★ | 1 | 0.99% | gold | |
| mythic | ★★★★★★ | 0.5 | 0.5% | red | embers `'^*^'` |
| celestial | ★★★★★★★ | 0.25 | 0.25% | cyan | starlight `·+✧+·` |
| cosmic | ★★★★★★★★ | 0.1 | 0.099% | indigo | pulse `.oO@Oo.` |
| divine | ★★★★★★★★★ | 0.05 | 0.05% | pink | hearts `·♡♥♡·` |
| glitch | ★★★★★★★★★★ | 0.01 | 0.0099% | neon green | static `▖▞▚▜█▛▗` |

The first five are Claude Code's own; the other five come from this mod. The colours of the first five follow your theme. The chance counts for `/pet roll` alone: you can also just pick. Any rarity up to legendary shows a `✦` glint when it is shiny.

## Commands

| Command | What it does |
| --- | --- |
| `/pet` | Opens the card: a preview, pets, rarities, shiny, roll, on or off |
| `/pet species <name>` | Picks a pet |
| `/pet list` | Every rarity, its stars and its chance |
| `/pet roll` | Tries your luck |
| `/pet rarity <name>` | Picks a rarity |
| `/pet shiny on\|off` | Adds or removes the glint |
| `/pet name <name>` | Names it |
| `/pet color <name or #rrggbb>` | Colours it |
| `/pet on\|off` | Turns the mod on or off |
| `/pet reset` | Back to the defaults: legendary and shiny |

`species`, `rarity`, `shiny`, `name` and `color` also take `auto`, which gives the buddy its own back.

## Updates and limits

The mod changes no file of Claude Code, so it does not get in the way of its updates. If an update gives the built-in buddy another shape, the mod leaves it as it is, and you see the ordinary buddy until the mod catches up. It makes no network or model calls. It is not affiliated with Anthropic.

To get a new version of the mod: `claude plugin update better-buddy@better-buddy`, then restart Claude Code.

## Ideas

Want another rarity, effect or pet? Open an issue. Pets live in `hooks/species.ts` and rarities in `hooks/rarities.ts`.

## License

MIT
