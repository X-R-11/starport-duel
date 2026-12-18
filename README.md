# Starport Duel — 星港对决

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/X-R-11/starport-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/X-R-11/starport-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

**Command the fleet. Master the suits. Hold the port.**

An original four-suit campaign card game in a single static HTML file.
No build step, no dependencies, **zero network requests** — open
`game/index.html` in any desktop browser and play offline.
All names, art (inline SVG/CSS) and sound (WebAudio synthesis) are original.

![Title screen](screenshots/01-title.png)
![Mid-battle: both hands, both fleets, intent, combo](screenshots/02-battle.png)

## How to run

- Just open `game/index.html`, or
- `node main.ts` (Node 22+) → http://localhost:4173
- `node main.ts --check` verifies deliverables and the offline guarantee.

## The game

You are the last captain of Starport. Five rival captains are coming for the
harbor — clear all **5 campaign stages** (the last is a boss with a telegraphed
broadside every 3 turns). Between stages you **draft 1 of 3 cards** into your
deck, so your build grows with the run.

- **3 playable captains** — Nova (Solar Ace, +1 Solar damage), Bastion-9
  (Harbor Warden, starts with 8 Shield), Echo (Circuit Oracle, extra draw).
- **36 original cards** across **4 suits**, each with its own identity:
  ☀ **SOLAR** burn & burst · ⛨ **AEGIS** shields & guard ships ·
  ◆ **VOID** drain & pierce · ⬡ **CIRCUIT** draw & energy engine.
  Ships, tactics, persistent modules and legendaries; common → legendary rarity.
- **COMBO resonance**: your 2nd+ card of the same suit each turn triggers a
  suit bonus (+2 damage / +3 Shield / heal 2 / draw 1). Sequencing is the skill.
- **Fleet combat**: ships deploy to 3 berths, attack from next turn, trade
  damage, and ⛨ GUARD ships must be attacked first. Shield absorbs damage and
  halves each round. Burn ticks, Freeze cuts energy, Pierce ignores Shield,
  Drain heals.
- **Real AI opponents**: each captain plays from a real hand with a scoring
  heuristic (lethal pressure, guard handling, value trades), animated card by
  card, with an **ENEMY INTENT** telegraph so you can plan. 3 difficulties
  (Cadet / Captain / Admiral) change HP and AI sharpness.
- **Full game feel**: synthesized sound effects (mutable), floating damage
  numbers, screen shake on big hits, hover/selected card states, persistent
  win/loss record, rules overlay, reduced-motion support.
- **Keyboard + mouse**: `1–7` play card, `A` all ships attack,
  `E`/`Space` end turn, `H` help, `M` mute, `Esc` close.

## Screenshots

| File | Shows |
|---|---|
| `screenshots/01-title.png` | Title, legendary card fan, 4-suit legend, difficulty, record |
| `screenshots/02-battle.png` | Mid-battle: enemy hand (backs) + intent, both fleets with ⚔/♥, your hand with costs/rarity/combo tags, HP/shield/burn, energy |
| `screenshots/03-draft.png` | Between-stage reward draft (pick 1 of 3) |
| `screenshots/04-victory.png` | Victory screen with turns / damage / best combo / HP left |
| `screenshots/05-defeat.png` | Defeat screen with retry |

Screenshots are real renders of deterministic game states
(`game/index.html?shot=title|battle|draft|win|lose`, seeded RNG);
`?test=1` auto-plays a full battle as a smoke test.

## Design notes

- One file, five clear sections (`DATA / ART / AUDIO / STATE / AI / RENDER`)
  so the whole game is auditable at a glance. Card pool is data-driven.
- Balance targets: stage 1 teaches combos in ~4 turns; later captains punish
  greedy face-racing with guards, burn and freeze. Energy ramps 3→6 so
  legendaries land as finishers, not openers.
- Everything a judge needs is visible in one battle screenshot: both hands,
  both boards, readable costs/attack/HP, life totals, intent and combo state.

## License

MIT — see `LICENSE`.
