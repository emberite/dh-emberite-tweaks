# Emberite Tweaks

A Foundry VTT module for [Daggerheart](https://www.daggerheart.com) with two tools:

- **Themed character creation and a full-screen level up.** The system's character creation dialog wears the Daggerheart Core Rulebook module's sheet theme, with the premium modules' art behind each step. Level up by clicking illustrated cards instead of ticking boxes and dragging items. Both write the character with the system's own code.
- **A class features drawer.** Character sheets get a folder tab on their edge. Pull it out for a panel for each class feature the system leaves to the table: the Brawler's martial stances and Focus, the Warlock's Favor and patron, the Witch's hexes and lunar phases, the Assassin's mark and poisons, and a few core class features.

Every tool and feature has its own switch in the module settings, so you can turn one off as soon as the system does the same thing.

![The system's character creation in the Core Rulebook theme, with the chosen subclass's art behind it](docs/screenshots/06-creation-class-v3.webp)

## Requirements

- [**Foundry VTT**](https://foundryvtt.com/) v14
- [**Daggerheart**](https://foundryborne.online/) system 2.15 or later. The Hope & Fear classes, subclasses and martial stances come from the system's own compendiums.
- Recommended: the [**Daggerheart Core Rulebook**](https://www.foundryvtt.store/products/daggerheart-core) and **Daggerheart: Hope & Fear** modules. Their card art, class portraits, domain banners and splash art fill the creation and level-up screens, and the drawer takes its colours from their sheet themes. Without them, everything still works with the system's own icons and colours.

It works alongside the other emberite modules, including Five Banners' Factions tab.

## Installation

In Foundry's **Add-on Modules → Install Module**, paste this manifest URL:

```
https://github.com/emberite/dh-emberite-tweaks/releases/latest/download/module.json
```

## Character creation

**Character Setup** on a new character's sheet opens the system's own character creation dialog: its steps, layout and choices are the system's, and so is the character it creates. Emberite Tweaks only dresses it:

- **The Core Rulebook module's sheet theme:** its colours and fonts, the wireframe window frame and the cut-corner buttons. Without that module the dialog keeps the system's frame and buttons in the theme's default colours.
- **Art behind each step:** your character's portrait if it has one; otherwise the subclass, ancestry or community you picked on that step, or the Hope & Fear and Core Rulebook modules' splash art for the step (the domain circle for domain cards). It is blurred and darkened behind glass panels, so the dialog stays readable.

Turn off **Themed character creation** for the system's plain dialog.

![Ancestries as the system's cards, over the step's splash art](docs/screenshots/07-creation-ancestry-v3.webp)

## Level up

The level up button opens a full-screen level up as well. If no level is pending, pick how far to go first; several levels at once is fine. Then, level by level:

- **Tier achievements** when you enter a new tier: name your new experience; Proficiency goes up by itself.
- **Advancements:** each option is a tile with its slots. Click to take one, ↺ to give it back. Options you've used up earlier in the tier are greyed out. Then make the follow-up choice right below: which two traits (traits raised earlier in the tier are locked), which experiences, which subclass to upgrade (its card shows what it unlocks), or a multiclass (other classes head their subclass cards, then pick the domain).
- **Your new domain cards** in one gallery: the level's card, plus one more if you took the extra domain card advancement. New cards go into your loadout while it has room (5 cards by default) and into the vault after that.

The review lists every level's choices next to the cards you chose, and **Level up** applies them with the system's own level-up code.

![A level: advancement tiles, the trait choice and the new domain cards](docs/screenshots/08-levelup-v2.webp)

![The level-up review with the chosen cards](docs/screenshots/10-levelup-review.webp)

## Sheet sidebar

Two tweaks to the character sheet's sidebar, each with its own switch:

- **Hide slot numbers** (off by default): removes the current/max numbers next to the Hit Points, Stress and Armor Slots rows, leaving only the slots to click. It applies when the system shows these resources as slots, not as bars.
- **Loadout as a list:** the domain card loadout as rows in the Core Rulebook style (the domain's level banner, the card's art behind its name, a glow in the domain's colour) instead of a strip of card tiles.
- Clicking a domain card's **name** in the loadout uses it, like clicking its image.

### Window theme

The Core Rulebook module only themes the actor sheets. **Window theme** (off by default) gives the system's other windows the same design, in the colours, frame and faint cover art of its core theme or any campaign frame's: roll and damage dialogs, downtime, death moves, tag team and group rolls, beastform, level up, item sheets, action and effect editors, countdowns, the compendium browser, the system's settings, and its token, scene, folder and roll table sheets. Needs the Core Rulebook module.

**Confirmations and prompts too** also covers Foundry's small dialogs, which the system uses for its questions. Nothing marks which of those are the system's, so this includes Foundry's own and those of other modules.

### Chat themes

**Chat theme** puts chat messages in the Daggerheart Core Rulebook module's design, in the colours, fonts and faint cover art of one of its themes: the core theme or any campaign frame's (The Witherwild, Five Banners Burning, Beast Feast, The Age of Umbra, Motherboard, Colossus of the Drylands, and Hope & Fear's Castle High, Reign of the Weredragon, Dark Heart of Andaluria and Journey To Horizon). Rolls and the system's own chat cards follow the theme's colours. It reads the themes from the Core Rulebook module, so it needs that module, and themes other modules add to it show up too. Off by default.

**Frosted glass** turns chat messages into tinted, see-through glass that blurs what is behind them. The tint follows the chat theme (a cool grey with the theme off), so it works with or without the Core Rulebook module. Duality rolls get a glass of their own: gold with Hope, blue-violet with Fear, purple for a critical success. Off by default.

**Critical roll effect** marks critical successes (matching Hope and Fear dice, an adversary's natural 20) and critical damage in chat. Their card gets a gold edge that flares as it arrives, plus one of these effects:

- **Shine** (the default): a slow band of light sweeps across the card.
- **Embers:** glowing sparks rise from the bottom of the card and drift as they fade.
- **Sparkles:** small stars twinkle on and off across the card.
- **Pulsing glow:** the gold edge slowly brightens and dims.

The gold follows the chat theme. Nothing moves for users whose system asks for reduced motion.

### Fear tracker

The **Fear & Canvas** tab restyles the system's own Fear tracker for everyone at the table. Every option starts on **System**, which leaves the tracker as the system draws it, and the tab shows a live preview before you save.

- **Tracker style:** *Banner* draws the tokens as diamond pips on a dark bar with a gold rim and pointed ends, filled for each Fear the GM holds.
- **Token colours:** a palette (Crimson, Ember, Gold, Emerald, Frost, Violet, Rose, Shadow), or the colours of the Core Rulebook's core theme or any campaign frame, Hope & Fear's included. Frame colours are read from the Core Rulebook module, so they need it.
- **Token icon:** in place of the skull, a plain icon or one for each campaign frame (a leaf for The Witherwild, a flag for Five Banners Burning, a drumstick for Beast Feast, a ghost for The Age of Umbra, a microchip for Motherboard, a mountain for Colossus of the Drylands, a rook for Castle High, a dragon for Reign of the Weredragon, a heart for Dark Heart of Andaluria and a compass for Journey To Horizon).
- **Token shape:** squircle, square or diamond.
- **Glow at maximum Fear:** the tokens or bar pulse when Fear is full.

### Range band names

With **Name the range bands** on, the Daggerheart Core Rulebook module's range bands around a selected token get their names: Very Close, Close and Far just inside each ring, and Very Far just outside the last one. The names curve along the rings at the top, bottom and sides. They show and hide with the rings, following that module's own *Show Range Bands* setting, so the module is needed.

### Campaign frame

The **Campaign Frame** tab sets the frame this world is played in, from one list: the Core Rulebook's core theme or any campaign frame (Hope & Fear's included). The frame then drives every option with a frame-specific look, each behind its own switch:

- **Sheet theme:** sheets open in the frame's theme by default for every user. A theme someone picked for one particular sheet still wins.
- **Token ring:** Foundry's dynamic token ring becomes the frame's ring from the Core Rulebook or Hope & Fear module; a frame without a ring uses the core Daggerheart ring. Foundry loads rings with the world, so the GM is asked to reload everyone after a change.
- **Chat theme**, **Window theme**, **Fear token colours** and **Fear token icon** take the frame's in place of their own choice. Those options show that the frame sets them, and their own choice comes back when you switch the frame off.

It reads the frames from the Core Rulebook module, so it needs that module.

### Spotlight and countdowns

- **Spotlight button on the Token HUD:** players ask for the spotlight, or stop asking, from their own token's HUD. In combat this is the same request as the combat tracker's hand button; outside combat it is saved on the character. The GM gives or takes the spotlight from any token's HUD with the system's own spotlight.
- **Show requests on the canvas:** the GM sees a small gold hand on the corner of every token asking for the spotlight.
- **Minimal countdowns:** while there are no countdowns, the GM's countdown panel shrinks to a small **+** that opens the system's countdown editor.

### Cards in chat

Right-click the subclass, ancestry or community under the character's name on the sheet to send its card to chat. A subclass that has reached specialization or mastery asks which card to send: foundation, specialization or mastery.

## Class features drawer

The tab sits on the sheet's right edge and follows the window when you move, resize or minimise it. If the sheet is too close to the right side of the screen, the drawer opens on the left instead. Clicking the tab folds the drawer away; the next sheet you open remembers whether it was open. Only the character's owners and the GM see it.

![Folded away, only the Class tab shows on the sheet edge](docs/screenshots/04-folded-v3.webp)

## Features

### Brawler: Martial Stances (Martial Artist)

![The drawer beside a Brawler's sheet: Focus track, the active Aggressive stance and the known stances](docs/screenshots/01-martial-stances-v2.webp)

- **Focus track**: click a pip to set your Focus.
- **Known stances**, sorted by tier, with each stance's text as a tooltip. **Learn** lists the stances of your tier or lower from the system compendium and adds one with a click. The count shows how many you may know (two at level 1, one more each level).
- **Shift**: click a stance to spend a Focus and shift into it. With *Flow State* there's a ⚡ button that marks a Stress instead. A chat message shows the stance's text.
- **One active stance**: shifting drops the stance you were in. This also applies when a stance is entered through its own "Enter Stance" action on the sheet.
- **Dropping out**: you leave your stance automatically on Severe damage (3 or more Hit Points marked at once) or when you mark your last Hit Point. **Drop** leaves it by hand. Stances last a scene, so the system's end-of-scene refresh clears them as usual.
- **Favored** adds the trait you pick (Instinct until you choose). Changing the trait updates a running Favored stance.
- **Refocus**: rolls a d6 per point of Instinct and sets Focus to the highest result.

### Warlock: Patron & Favor

![Warlock drawer: Favor, patron, Patron Die, Tribute and Patron's Fury](docs/screenshots/03-warlock-v2.webp)

- **Favor track**, plus your **patron's name and sphere** saved on the character.
- **Patron Die**: shows its size. To add it to a roll, tick the system's own **Patron's Pact** in the roll dialog, which spends the Favor.
- **Tribute** downtime move: gain Favor equal to your Spellcast trait.
- **Patron's Fury** (Pact of the Wrathful): runs the feature's own "Spend Favor" action; apply its effect from the chat card. The module ends it when you deal Severe damage, and the system when the scene ends.

### Witch: Lunar Phases and Hex

![Witch drawer: a waxing crescent moon and two hexed creatures](docs/screenshots/02-witch-v3.webp)

- **Lunar Phases** (Moon): **Roll the moon** at the start of a session. The phase is set from the d6 and only the matching effect is turned on (Waxing +2 damage, Full +3 thresholds, Waning +1 Evasion; New Moon is a reminder). **1 Hope** advances the die, and a 6 becomes a 1. The effects also follow when you change the die on the sheet. Without the module, the pack's Waning effect is always on.
- **Hex**: lists the creatures on the scene you've hexed against your limit (your Spellcast trait), and shows the penalty (your tier). Click a name to ping its token, ✕ to lift the hex, or **Lift all**. **Hex targets** runs the feature's own action. You're warned when a new hex goes past your limit. Players can lift hexes from adversaries they don't own; the change goes through the GM, who must be connected.

### Assassin: Marked for Death and Toxic Concoctions

![Assassin drawer: a marked creature with the mark's dice switched on, poison tokens and every poison of a Poisoners Guild master](docs/screenshots/05-assassin-v2.webp)

- **Marked for Death**: shows the creature you've marked. For the mark's dice, tick the system's own **Marked For Death** in the damage dialog (*Ambush* and *Backstab* raise them there). Marking a new creature clears the old mark, because you can only have one.
- **Toxic Concoctions**: a token counter. **Brew** runs the feature's own "Gain Tokens" action (mark a Stress, roll 1d4+1 tokens); apply the tokens from the chat card. Each poison you know (including those from *Poison Compendium* and *Venomancer*) is a button that spends a token. Poisons the system has an action for are applied to your targets through that action. Leech Weed and Fear Leaf post a reminder; Leech Weed's d6 is the system's own effect in the damage dialog.

### Core classes

- **Guardian: Unstoppable**: becoming Unstoppable puts the die on 1, sized d4, or d6 from level 5. Each damage roll that deals Hit Points raises it by one, and it ends Unstoppable once it would pass its maximum. The panel shows the die, with *Become Unstoppable* and *End* buttons.
- **Wizard: Strange Patterns**: pick your number from a list instead of rerolling the d12 on the sheet. The system already offers the Hope or Stress when the number comes up.

## Settings

**Configure Settings → Emberite Tweaks → Open settings** opens one window with six tabs. Every option is an on/off switch or a choice with its explanation. Everything is on by default except the campaign frame, the window theme, hiding slot numbers, the chat theme, frosted glass and the Fear tracker's looks, which start off or on the system's own; turn one off when the system starts doing the same thing. Options that depend on another sit under it and grey out while it's off.

- **Wizards:** themed character creation (off: the system's plain dialog); full-screen level up (off: the system's own dialog).
- **Campaign Frame:** the world's campaign frame, and whether it sets the sheet theme, the chat theme, the window theme, the Fear tokens' colours and icon, and the token ring.
- **Sheet & Chat:** hide slot numbers, loadout as a list; window theme, confirmations and prompts too; chat theme, frosted glass, critical roll effect, right-click to post subclass, ancestry and community.
- **Fear & Canvas:** the Fear tracker's style, token colours, icon and shape, and the glow at maximum Fear (with a live preview); range band names.
- **Spotlight:** the Token HUD spotlight button and its requests on the canvas; minimal countdowns.
- **Class Features:** show the class features drawer (each player decides for themselves), then each class's features: Brawler (Martial Stances panel, only one active stance, drop the stance on Severe damage), Warlock (Favor and Patron Die), Witch (Lunar Phases, Hex tracker), Assassin (Marked for Death, only one mark at a time, Toxic Concoctions), Guardian (Unstoppable Die), Wizard (Strange Patterns number).

All the looks are world options: the GM sets them once for everyone. Only the GM can change the world options; players see them and can change their own (the drawer).

Features are recognised by the system compendium item they came from, or by their English name, so they work whether they were added through a class or subclass, dragged from the compendium or copied.

Subclass features only count once the character has unlocked them, following the same rule the sheet uses: specialization features need the specialization and mastery features the mastery. A Moon witch gets the Lunar Phases panel at mastery, a Martial Artist the Flow State button at mastery, and an Executioner the Backstab d8s at mastery. Until then the module leaves those features alone.

## API

`game.modules.get('dh-emberite-tweaks').api` offers `openCreationWizard(actor)` (opens the system's character creation), `openLevelUpWizard(actor)`, `toggleDrawer(actor, open)`, `refreshDrawers()`, `syncLunarEffects(item)`, the list of `panels` and the pure `rules` helpers.

## Development

- `scripts/rules.mjs` holds the rules and compendium ids with no Foundry dependencies. `npm test` runs `tests/rules.test.mjs` under Node.
- `scripts/wizard/` holds the creation theme (`creation.mjs`, a `renderDhCharacterCreation` hook; styles in `styles/creation.css`) and the full-screen level up (`levelup.mjs`, which hands its result to the system's `actor.levelUp`). `art.mjs` maps the premium modules' art and only uses it while those modules are active.
- `scripts/drawer.mjs` is the drawer. Each panel in `scripts/panels/` exports `{ id, setting, icon, template, applies(actor), prepare(actor, state), actions }` and registers its own hooks.
- Releases are built by `.github/workflows/release.yml`. Publish a GitHub release tagged `vX.Y.Z`, and the workflow stamps the version and attaches `module.json` and `module.zip`.

## License

The Emberite Tweaks module (its code, templates and styles) is released under the [MIT License](LICENSE). © 2026 emberite.

The MIT License doesn't cover Daggerheart material. Rules text used here falls under the notice below. Class features, stances and their effects come from the Daggerheart system's compendiums and are not included in this repository.

This product includes materials from the
Daggerheart System Reference Document
2.0, © Critical Role, LLC. under the terms of
the Darrington Press Community Gaming
(DPCGL) License. More information can be
found at
https://www.daggerheart.com. There are
no previous modifications by others.
