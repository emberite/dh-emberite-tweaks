/**
 * Rules and constants with no Foundry globals, so tests/rules.test.mjs can run them under plain Node.
 */

export const MODULE_ID = 'dh-emberite-tweaks';

/** Compendium ids of the system's feature items this module recognises (daggerheart.classes / .subclasses). */
export const FEATURE_IDS = {
    stanceFighter: 'EVEP9G6lNF8nR5f3',
    flowState: 'iuqAzugTIf7Ipcmb',
    lunarPhases: '6HGlS2CvR9NBsVg5',
    hex: 'EFgQVcDiADsKxG3T',
    favor: 'OGPn7DUJoJwAXh8o',
    patronsPact: 'IOWBzweDFPoAHtQW',
    patronsFury: 'K6dQzaeZJHfRu87I',
    markedForDeath: 'XxS0Li1P6SqIho7T',
    toxicConcoctions: 'UNn0fdVUezD9rRJu',
    poisonCompendium: 'RrYxuotaN5JAjHdT',
    venomancer: 'WAkxLnKbtic1O6pC',
    twinFang: 'i4iY1IBTBWEI01QU',
    strangePatterns: '6YsfFjmCGuFYVhT4',
    unstoppable: 'PnD2UCgzIlwX6cY3'
};

/** English item names, the fallback for features created by hand or copied without a compendium source. */
export const FEATURE_NAMES = {
    stanceFighter: 'Stance Fighter',
    flowState: 'Flow State',
    lunarPhases: 'Lunar Phases',
    hex: 'Hex',
    favor: 'Favor',
    patronsPact: "Patron's Pact",
    patronsFury: "Patron's Fury",
    markedForDeath: 'Marked for Death',
    toxicConcoctions: 'Toxic Concoctions',
    poisonCompendium: 'Poison Compendium',
    venomancer: 'Venomancer',
    twinFang: 'Twin Fang',
    strangePatterns: 'Strange Patterns',
    unstoppable: 'Unstoppable'
};

/** The sixteen martial stances in daggerheart.subclasses, by compendium id → stance tier. */
export const STANCES = {
    W95PSU4iXjg2v5B5: 1, // Favored
    ewgpPblJAcHCHPUO: 1, // Invigorating
    bGXfEQV5TLujvgp7: 1, // Quick
    zNyqL7wzm1W4dUjN: 1, // Reliable
    RoG3RZWVnTK6TYFI: 2, // Aggressive
    uLRkOyvk0n9QpZSi: 2, // Anchored
    YGQ7hhRGrYm8BFDP: 2, // Defensive
    K2R2i8dhtNnY9MYR: 2, // Otherworldly
    aN9OhwIJXTCDc11u: 3, // Grappling
    b16QLSE6UYZExF76: 3, // Scary
    mfuYkv8RpcSh8SfG: 3, // Stable
    '4bLcpljjJylzM5xg': 3, // Vigilant
    '3IT4w3WExpGFD3Mm': 4, // Crushing
    hzDDTkBp1cqMOq7z: 4, // Exacting
    aJKTuq1Ja5o9lB16: 4, // Honed
    QVKgnF8eUwbX8K9H: 4 // Isolating
};
export const FAVORED_STANCE = 'W95PSU4iXjg2v5B5';
export const STANCE_PACK = 'daggerheart.subclasses';
/**
 * The effect each stance applies when entered, by effect id → stance id. Ids stay the same when a translation
 * module renames the system's items, and on copies that lost their compendium source.
 */
export const STANCE_EFFECTS = {
    M3HdEjgCvl15S9HO: 'W95PSU4iXjg2v5B5', // Favored
    ZW4pQL4QoTFKL7Ry: 'ewgpPblJAcHCHPUO', // Invigorating
    E3nMTwKEtVGuqaqS: 'bGXfEQV5TLujvgp7', // Quick
    fwzWT0E4TeDptHek: 'zNyqL7wzm1W4dUjN', // Reliable
    SbL1r4YtyDX6eYLe: 'RoG3RZWVnTK6TYFI', // Aggressive
    lIOscgRKYhFlGa9y: 'uLRkOyvk0n9QpZSi', // Anchored
    cEi6RO2te92zNqm2: 'YGQ7hhRGrYm8BFDP', // Defensive
    RtscqiOS754ouvOM: 'K2R2i8dhtNnY9MYR', // Otherworldly
    zmML95HUwWUM8RqY: 'aN9OhwIJXTCDc11u', // Grappling
    r0feAH80Gh2x6Hta: 'b16QLSE6UYZExF76', // Scary
    td74xw7ic4NbaYl0: 'mfuYkv8RpcSh8SfG', // Stable
    '3ywLEf7h2TaVzOCf': '4bLcpljjJylzM5xg', // Vigilant
    wTLu5PCb5tVANoXR: '3IT4w3WExpGFD3Mm', // Crushing
    lDRAICtZPyjMWKgB: 'hzDDTkBp1cqMOq7z', // Exacting
    HkFjCOTppPwFhoDD: 'aJKTuq1Ja5o9lB16', // Honed
    GcjxmDtqCU7J0IU3: 'QVKgnF8eUwbX8K9H' // Isolating
};
/** Prefix of the effect each stance applies ("Stance: Favored"), the fallback for hand-made stances. */
export const STANCE_EFFECT_PREFIX = 'Stance:';

/** Transfer effects on the Lunar Phases feature, by phase. New Moon has no effect, only a reaction. */
export const LUNAR_EFFECTS = { waxing: 'K7xu1KI8zehJ8kkY', full: '7V75lzCjChYmZaZ5', waning: 'b60bHY67KMfRJOrU' };
export const LUNAR_PHASES = ['new', 'waxing', 'full', 'waning'];

/** Source effects features place on targets. Applied copies carry `origin` = the source effect's uuid. */
export const HEX_EFFECT = 'Pl35ZLKEWDU5nlUj';
export const MARK_EFFECT = 'JLvo5LKRfs0mMHAj';
export const UNSTOPPABLE_EFFECT = 'xzQtFSuDS48kUdAZ';
export const FURY_EFFECT = 'A8okI37ZgcpYTIL6';

/** The features' own actions the panels run. */
export const FURY_ACTION = '3oUnlLqQyd0zDHMD';
export const BREW_ACTION = 'muouYqVhSxKflJkl';

/**
 * Poisons, by the feature that teaches them. `actionId` is the system action that applies it (run through the
 * system so targets, statuses and damage work as usual) and `action` its English name, the fallback for hand-made
 * copies; poisons without one only need a chat note.
 */
export const POISONS = [
    { key: 'ghostPetal', feature: 'toxicConcoctions', action: 'Ghost Petal', actionId: 'RStmr0d20BrcSQpu' },
    { key: 'graveSpore', feature: 'toxicConcoctions', action: 'Grave Spore', actionId: '2cu2lGBt48HOvb3Q' },
    { key: 'leechWeed', feature: 'toxicConcoctions' },
    { key: 'midnightVine', feature: 'poisonCompendium', action: 'Midnight Vine', actionId: 'GUWDhuWJiqwANvR3' },
    { key: 'gorgonRoot', feature: 'poisonCompendium', action: 'Gorgon Root', actionId: 'tuUUVH5JxDjzF4O9' },
    { key: 'blightSeed', feature: 'venomancer', action: 'Blight Seed', actionId: 'uTNhXJiy5YAG0FdS' },
    { key: 'fearLeaf', feature: 'venomancer' },
    { key: 'corpseThorn', feature: 'venomancer', action: 'Corpse Thorn', actionId: '8CcarGtcoIg3Dmah' }
];

/** English names of the system's subclasses and ancestries, by compendium id: art files are named after them. */
export const ENGLISH_NAMES = {
    MOe9Lf4CeK3FKNyL: 'Aetheris',
    TIUsIlTS1WkK5vr2: 'Beastbound',
    NAFU9roaVG7f3RNJ: 'Call Of The Brave',
    bcNe5qP3o6CKadhK: 'Call Of The Slayer',
    ed8BoLR4SHOpeV00: 'Clank',
    M5mpGoAj8LRkylrY: 'Divine Wielder',
    VLeOEqkLS0RbF0tB: 'Drakona',
    pDt6fI6otv2E2odf: 'Dwarf',
    UfSkmzJu8trnSbJW: 'Earthkin',
    wg1H0hROc2acHwZh: 'Elemental Origin',
    q2l6g3Ssa04K84GO: 'Elf',
    moNuI4qFehGE1ZgV: 'Emberkin',
    F8uUCjTnvw57oNuQ: 'Executioners Guild',
    XzJVbb5NT9k79ykR: 'Faerie',
    HaYhe6WqoXW5EbRl: 'Faun',
    hzKmydI8sR3uk4CO: 'Firbolg',
    J1hX7nBBc5jQiHli: 'Fungril',
    eZNG5Iv0yfbHs5CO: 'Galapa',
    '3U8CncG92a7ERIJ0': 'Giant',
    RkSFOANAzYlAVv91: 'Gnome',
    EKPEdIz9lA9grPqH: 'Goblin',
    CtL2jDjvPOJxNJKm: 'Halfling',
    '7dU2iosTyQaig0Sc': 'Hedge',
    wtJ5V5qRppLQn61n: 'Human',
    hyxcuF2I0xcZSGkm: 'Infernis',
    '9zyjac09CXquXQSo': 'Juggernaut',
    yyW0UM8srD9WuwW7: 'Katari',
    QdoKFfErTEgx6326: 'Martial Artist',
    icIkkMKmVmq1WgRz: 'Moon',
    h161OSIK24Up4qNd: 'Nightwalker',
    D1RbUsRV9HpTrPuF: 'Orc',
    yA10Wf90HYb0DTbK: 'Pact of the Endless',
    TsJSGjecybUfKfpP: 'Pact of the Wrathful',
    '4x8jiolc2hhs41dt': 'Poisoners Guild',
    GLpRVxnY5E82khxH: 'Primal Origin',
    HwOoBKXOL9Tf5j85: 'Ribbet',
    qqQlgCqhOivUFoQn: 'School Of Knowledge',
    '4y9Ph7RsCIAbkwTk': 'School Of War',
    '2yMLxxn7CHEvmShj': 'Simiah',
    '8j6sTY4Y2hfeUHyi': 'Skykin',
    rKRxFBlkbh9cDK8K: 'Stalwart',
    '95QxNZwgyEm1LqdG': 'Syndicate',
    whKWzHY0cC4fAsLs: 'Tidekin',
    ld8MIvk0xVJydSBz: 'Troubadour',
    SUo8NPBPO8aN193u: 'Vengeance',
    xp0XMjYT85Q7E90o: 'Warden of Renewal',
    W9hs5kxOWeY7eA4Q: 'Warden of the Elements',
    zsUglcU4NgZ8tNgZ: 'Wayfinder',
    y7ERWRIpJsdP9Re4: 'Winged Sentinel',
    XTSODVM8st75Os8M: 'Wordsmith'
};

/** A system document's English name whatever language it's shown in; its own name for anything else. */
export function englishName(doc) {
    const ids = [compendiumId(doc?.uuid), compendiumId(doc?._stats?.compendiumSource)];
    return ids.map(id => ENGLISH_NAMES[id]).find(Boolean) ?? doc?.name ?? null;
}

export const TRAITS = ['agility', 'strength', 'finesse', 'instinct', 'presence', 'knowledge'];

/** Compendium id at the end of an item's `_stats.compendiumSource`, or null. */
export function compendiumId(uuid) {
    const match = /\.Item\.([A-Za-z0-9]{16})$/.exec(uuid ?? '');
    return match?.[1] ?? null;
}

/** Last document id of an uuid like "Actor.x.Item.y.ActiveEffect.z" → "z". */
export function lastId(uuid) {
    return (uuid ?? '').split('.').pop() || null;
}

/** Lunar phase for a d6 result: 1 New, 2–3 Waxing, 4 Full, 5–6 Waning. */
export function lunarPhase(value) {
    if (value === 1) return 'new';
    if (value === 2 || value === 3) return 'waxing';
    if (value === 4) return 'full';
    if (value === 5 || value === 6) return 'waning';
    return null;
}

/**
 * SVG path (viewBox 0 0 40 40, moon of radius 18 at 20,20) of the lit part of the moon for a d6 result, or
 * null for New Moon. The waxing moon is lit on the right and the waning moon on the left. The two values of
 * each phase show its crescent (2, 6) or its gibbous (3, 5) shape. A terminator ellipse closes the outer arc.
 */
export function moonLitPath(value) {
    const outer = right => `M20 2 A18 18 0 0 ${right ? 1 : 0} 20 38`;
    const inner = bulgeRight => `A10 18 0 0 ${bulgeRight ? 0 : 1} 20 2 Z`;
    switch (value) {
        case 2: return `${outer(true)} ${inner(true)}`; // waxing crescent
        case 3: return `${outer(true)} ${inner(false)}`; // waxing gibbous
        case 4: return 'M2 20 A18 18 0 1 1 38 20 A18 18 0 1 1 2 20 Z'; // full
        case 5: return `${outer(false)} ${inner(true)}`; // waning gibbous
        case 6: return `${outer(false)} ${inner(false)}`; // waning crescent
        default: return null; // new, or not rolled yet
    }
}

/** "If you increase the value of a 6, it becomes a 1." */
export function nextLunarValue(value) {
    return value >= 6 || value < 1 ? 1 : value + 1;
}

/** Guardian Unstoppable Die: d4, d6 from level 5. */
export function unstoppableFaces(level) {
    return level >= 5 ? 6 : 4;
}

/** Raise the Unstoppable Die by one; past its maximum the die is removed and Unstoppable ends. */
export function advanceUnstoppable(value, faces) {
    const next = Math.max(0, value) + 1;
    return next > faces ? { value: 0, ended: true } : { value: next, ended: false };
}

/** Two Tier 1 stances at level 1, one more each level after. */
export function knownStanceLimit(level) {
    return Math.max(1, level) + 1;
}

/** Refocus: Focus becomes the highest d6 rolled, capped at the track's maximum. */
export function refocusResult(rolls, max = 6) {
    if (!rolls.length) return 0;
    return Math.min(max, Math.max(0, ...rolls));
}

/**
 * Whether a Hit Point change knocks a Martial Artist out of their stance: Severe damage (3 or more
 * Hit Points marked at once) or marking the last Hit Point.
 */
export function dropsStance(before, after, max) {
    const marked = after - before;
    if (!(marked > 0)) return false;
    return marked >= 3 || (max > 0 && after >= max);
}

/** Clamp a resource value into [0, max]. */
export function clamp(value, max) {
    return Math.max(0, Math.min(max, value));
}

/** Pips for a track of `max` boxes with `value` filled, for templates. */
export function pips(value, max) {
    return Array.from({ length: Math.max(0, max) }, (_, i) => ({ value: i + 1, filled: i < value }));
}
