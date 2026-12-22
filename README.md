# better-buddy

A mod for Claude Code that restyles your `/buddy` pet. Pick one of ten rarities, make it shiny, give it your own colour and name, or roll for luck.

Your buddy stays your buddy: it keeps its drawing, its animations and what it says. Only its looks change, and only on your screen. `/buddy` still shows the one you hatched. When there is no buddy to dress (out of season, or turned off), a snowman stands in; it reacts to clicks but does not talk.

```
 ✦  .---.
Y ( ·>· ) Y
 \.`---´./
 (___:___)
```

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
| `/pet` | Opens the card: pick a rarity, shiny, roll, on or off |
| `/pet list` | Every rarity, its stars and its chance |
| `/pet roll` | Tries your luck |
| `/pet rarity <name>` | Picks a rarity |
| `/pet shiny on\|off` | Adds or removes the glint |
| `/pet name <name>` | Names it |
| `/pet color <name or #rrggbb>` | Colours it |
| `/pet on\|off` | Turns the mod on or off |
| `/pet reset` | Back to the defaults: legendary and shiny |

`rarity`, `shiny`, `name` and `color` also take `auto`, which gives the buddy its own back.

## Limits

The mod changes what the built-in buddy draws, so an update to Claude Code can stop it from working. It makes no network or model calls. It is not affiliated with Anthropic.

## Ideas

Want another rarity, effect or pet? Open an issue. Rarities live in `hooks/rarities.ts`, one line each.

## License

MIT
