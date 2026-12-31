/**
 * Art for the character creation wizard. Card art (subclasses, ancestries, communities, domain cards) comes from
 * the compendium art mappings of the premium modules, which Foundry already applies to every document's `img`.
 * The rest (class portraits, domain banners, splash art) are files in those modules, used only while the
 * module that ships them is active.
 */

import { englishName } from '../rules.mjs';

const CORE = 'daggerheart-core';
const HF = 'daggerheart-hope-and-fear';

const active = id => !!game.modules.get(id)?.active;
const coreArt = file => (active(CORE) ? `modules/${CORE}/assets/art/${file}` : null);
const hfArt = file => (active(HF) ? `modules/${HF}/assets/art/${file}` : null);

/** Transparent character cutouts, one per subclass (keyed by the subclass's English name, lower case). */
const SUBCLASS_CUTOUTS = {
    troubadour: () => coreArt('classes/troubadour.webp'),
    wordsmith: () => coreArt('classes/wordsmith.webp'),
    'warden of the elements': () => coreArt('classes/warden-elements.webp'),
    'warden of renewal': () => coreArt('classes/warden-renewal.webp'),
    stalwart: () => coreArt('classes/stalwart.webp'),
    vengeance: () => coreArt('classes/vengeance.webp'),
    beastbound: () => coreArt('classes/beastbound.webp'),
    wayfinder: () => coreArt('classes/wayfinder.webp'),
    nightwalker: () => coreArt('classes/nightwalker.webp'),
    syndicate: () => coreArt('classes/dagger.webp'),
    'divine wielder': () => coreArt('classes/divine-wielder.webp'),
    'winged sentinel': () => coreArt('classes/winged-sentinel.webp'),
    'elemental origin': () => coreArt('classes/elemental-origin.webp'),
    'primal origin': () => coreArt('classes/primal-origin.webp'),
    'call of the brave': () => coreArt('classes/brave.webp'),
    'call of the slayer': () => coreArt('classes/slayer.webp'),
    'school of knowledge': () => coreArt('classes/school-of-knowledge.webp'),
    'school of war': () => coreArt('classes/school-of-war.webp'),
    'executioners guild': () => hfArt('classes/executioner.webp'),
    'poisoners guild': () => hfArt('classes/poisoner.webp'),
    juggernaut: () => hfArt('classes/juggernaut.webp'),
    'martial artist': () => hfArt('classes/martial-artist.webp'),
    'pact of the endless': () => hfArt('classes/pact-of-the-endless.webp'),
    'pact of the wrathful': () => hfArt('classes/pact-of-the-wrathful.webp'),
    hedge: () => hfArt('classes/hedge.webp'),
    moon: () => hfArt('classes/moon.webp')
};

/** The character cutout for a subclass, or null. */
export function subclassCutout(subclass) {
    return SUBCLASS_CUTOUTS[englishName(subclass)?.toLowerCase()]?.() ?? null;
}

/** Domain banner ribbons with the domain's glyph. */
export function domainBanner(domain) {
    if (domain === 'dread') return hfArt('book/banner-dread.webp');
    const core = ['arcana', 'blade', 'bone', 'codex', 'grace', 'midnight', 'sage', 'splendor', 'valor'];
    return core.includes(domain) ? coreArt(`domainbanner-${domain}.webp`) : null;
}

/** Wide splash art behind each step when nothing is picked yet. */
export function stepBackdrop(step) {
    const pick = (...candidates) => candidates.find(Boolean) ?? null;
    switch (step) {
        case 'class':
            return pick(hfArt('book/ch1-splash-introduction-dh-hf-hfdh048.webp'), coreArt('daggerheart-core-book-cover.webp'));
        case 'ancestry':
            return pick(hfArt('book/ch2-splash-ancestry-dh-hf.webp'), coreArt('daggerheart-core-book-cover.webp'));
        case 'community':
            return pick(hfArt('book/ch1-splash-community-dh-hf.webp'), coreArt('dh062-community-wanderborne-paul-scott-canavan.webp'));
        case 'domains':
            return pick(coreArt('dh-domain-circle-d1.webp'));
        default:
            return pick(coreArt('daggerheart-core-book-cover.webp'), hfArt('book/ch1-splash-introduction-dh-hf-hfdh048.webp'));
    }
}

/** Whether an image is real art rather than the system's generic item icon. */
export function isArt(img) {
    return !!img && !img.startsWith('icons/') && !img.includes('/assets/icons/');
}

/** Whether the Core Rulebook module is active (its sheet design is used for the wizards). */
export const coreActive = () => active(CORE);

const THEME_VARS = [
    '--dh-c-white',
    '--dh-c-black',
    '--dh-c-accent',
    '--dh-c-deep-accent',
    '--dh-c-bright-accent',
    '--dh-c-secondary',
    '--dh-c-secondary-60',
    '--dh-c-sections-background',
    '--dh-c-font-title',
    '--dh-c-font-body'
];

/**
 * The Core Rulebook sheet theme as inline custom properties. Its variables only exist on themed sheets, so a
 * hidden probe with the sheet's classes reads them (or the actor's own open sheet, with its chosen theme).
 */
export function coreThemeStyle(actor) {
    if (!coreActive()) return '';
    let source = actor?.sheet?.rendered ? actor.sheet.element : null;
    let probe = null;
    if (!source?.classList.contains('dh-c-style')) {
        probe = document.createElement('div');
        probe.className = 'application sheet daggerheart dh-c-style theme-dark';
        probe.style.cssText = 'position: absolute; visibility: hidden; pointer-events: none; inset: auto;';
        document.body.append(probe);
        source = probe;
    }
    const style = getComputedStyle(source);
    const css = THEME_VARS.map(v => [v, style.getPropertyValue(v).trim()])
        .filter(([, value]) => value)
        .map(([v, value]) => `${v}: ${value}`)
        .join('; ');
    probe?.remove();
    return css;
}

/** A document's card exactly as the system shows it in tooltips (`toEmbed`), as HTML. */
export async function cardHtml(doc) {
    try {
        const theme = game.system.settings?.appearance?.tooltipCardTheme;
        const embed = await doc.system.toEmbed?.({ theme });
        if (!embed) return null;
        const nodes = embed instanceof HTMLElement ? [embed] : [...embed];
        return nodes.map(n => n.outerHTML).join('');
    } catch (err) {
        console.warn(`dh-emberite-tweaks | no card for ${doc?.name}`, err);
        return null;
    }
}

/** Whether an image is one of Foundry's or the system's placeholders rather than a picture someone chose. */
function isPlaceholder(img) {
    if (!img) return true;
    const defaults = [CONST.DEFAULT_TOKEN, foundry.documents.BaseActor?.DEFAULT_ICON, CONFIG.Actor?.documentClass?.DEFAULT_ICON].filter(Boolean);
    return defaults.includes(img) || img.includes('mystery-man') || img.startsWith('icons/svg/') || img.includes('/assets/icons/');
}

/** The character's own portrait, or its token image, if one was set (else null). */
export function actorPortrait(actor) {
    if (!actor) return null;
    const candidates = [actor.img, actor.prototypeToken?.texture?.src];
    return candidates.find(img => !isPlaceholder(img)) ?? null;
}

/**
 * A subclass card for its specialization (state 2) or mastery (state 3): the system's own subclass card template,
 * filled with that stage's features instead of the general description (the system's cards don't show stages
 * yet). Null when the subclass has no features for that stage.
 */
export async function subclassStageCard(sub, state) {
    const stage = state >= 3 ? 'mastery' : 'specialization';
    const links = (sub.system.features ?? []).filter(f => f.type === stage);
    const parts = [];
    for (const link of links) {
        const item = await fromUuid(link.item ?? link.uuid);
        if (!item) continue;
        const description = await foundry.applications.ux.TextEditor.implementation.enrichHTML(item.system.description ?? '', {
            relativeTo: item
        });
        // The feature's name leads its first paragraph, like the system's other cards.
        const name = `<strong><em>${foundry.utils.escapeHTML(item.name)}:</em></strong> `;
        parts.push(/^\s*<p>/i.test(description) ? description.replace(/^\s*<p>/i, `<p>${name}`) : `<p>${name}</p>${description}`);
    }
    if (!parts.length) return null;

    const classItem = await fromUuid(sub.system.linkedClass);
    const domains = CONFIG.DH.DOMAIN.allDomains?.() ?? {};
    const classDomains = classItem?.system.domains?.slice(0, 2) ?? [];
    const label = game.i18n.localize(CONFIG.DH.ACTOR.subclassFeatureLabels?.[state >= 3 ? 3 : 2] ?? stage);
    const html = await foundry.applications.handlebars.renderTemplate(sub.system.constructor.embedTemplate, {
        item: sub,
        description: parts.join(''),
        // The card's trim (normally the class name) names the stage instead.
        classItem: { name: label },
        domain1: foundry.utils.mergeObject({ color: 'black' }, domains[classDomains[0]] ?? {}),
        domain2: foundry.utils.mergeObject({ color: 'black' }, domains[classDomains[1]] ?? domains[classDomains[0]] ?? {})
    });
    const theme = game.system.settings?.appearance?.tooltipCardTheme;
    if (!['dark', 'light'].includes(theme)) return html;
    const box = document.createElement('div');
    box.innerHTML = html;
    box.firstElementChild?.classList.add('themed', `theme-${theme}`);
    return box.innerHTML;
}

/* ---------- token art ---------- */

/**
 * Token art for dynamic token rings, by ancestry: a plain file (elf.webp), numbered ones (elf-1.webp … elf-29.webp)
 * and named looks (giant-brawler.webp, tidekin-female-wizard.webp). The Core Rulebook mostly numbers its files;
 * Hope & Fear names them by look.
 */
const TOKEN_SOURCES = [
    { module: CORE, dir: `modules/${CORE}/assets/tokens/dynamic`, setting: 'coreTokenIndex' },
    { module: HF, dir: `modules/${HF}/assets/tokens/dynamic`, setting: 'hfTokenIndex' }
];

/** Plain files that spell the ancestry differently (the Core Rulebook's drakon.webp is the Drakona's). */
const TOKEN_ALIASES = { drakona: ['drakon'], faerie: ['fairie'], ribbet: ['ribbit'] };

/** Whether a file name is token art for an ancestry slug: the plain file, or the slug followed by "-" and more. */
function matchesSlug(name, slug) {
    if (!name.endsWith('.webp')) return false;
    if ([slug, ...(TOKEN_ALIASES[slug] ?? [])].some(s => name === `${s}.webp`)) return true;
    return name.startsWith(`${slug}-`) && name.length > `${slug}-.webp`.length;
}

/** Plain file first, then numbered files by number, then named looks by name. */
function tokenOrder(a, b) {
    const rank = path => {
        const n = fileName(path).replace(/\.webp$/, '');
        const num = n.match(/-(\d+)$/);
        if (!n.includes('-') || Object.values(TOKEN_ALIASES).flat().includes(n)) return [0, 0, ''];
        return num ? [1, Number(num[1]), ''] : [2, 0, n];
    };
    const [ra, rb] = [rank(a), rank(b)];
    return ra[0] - rb[0] || ra[1] - rb[1] || ra[2].localeCompare(rb[2]);
}

/** The Core Rulebook's token folder. */
export const TOKEN_DIR = TOKEN_SOURCES[0].dir;

/** Whether a token ring subject is one of the ancestry token files this wizard offers. */
export const isTokenArt = src => !!src && TOKEN_SOURCES.some(source => src.startsWith(`${source.dir}/`));

/** Whether a token file belongs to an ancestry's art set. */
export const isTokenOf = (src, slug) =>
    !!src && TOKEN_SOURCES.some(source => src.startsWith(`${source.dir}/`) && matchesSlug(fileName(src), slug));

/** Art sets that aren't an ancestry of their own. */
const EXTRA_TOKEN_SETS = [{ slug: 'half-elf', label: 'Half-Elf' }];

/** An ancestry's English name as the token files spell it ("Ribbet" → "ribbet"). */
export const tokenSlug = ancestry =>
    String(englishName(ancestry) ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

/**
 * The token files are drawn for a 512 px canvas; art that reaches further out comes on a larger canvas with the
 * same disc in the middle. Shown at its width over 512, every disc is the same size.
 */
export const TOKEN_BASE = 512;

/** A token file's scale against the 512 px canvas (1 if it can't be loaded). */
export function tokenScale(src) {
    return new Promise(resolve => {
        const img = new Image();
        img.onload = () => resolve(img.naturalWidth ? img.naturalWidth / TOKEN_BASE : 1);
        img.onerror = () => resolve(1);
        img.src = src;
    });
}

const fileName = path => path.split('/').pop();

/** A source's token file names, or null when this user may not browse files (players can't by default). */
async function browseTokenFolder(source) {
    try {
        const FP = foundry.applications.apps.FilePicker.implementation;
        const result = await FP.browse('data', source.dir);
        return result.files.map(f => decodeURIComponent(fileName(f))).filter(name => name.endsWith('.webp'));
    } catch {
        return null;
    }
}

const tokenListings = new Map();
/**
 * Every token file of a source: browsed when this user may, else the list the GM's client saved. Null when
 * neither is there; then the files are found by asking for them one at a time.
 */
function listTokenFolder(source) {
    if (!tokenListings.has(source.module)) {
        tokenListings.set(
            source.module,
            (async () => {
                const names = (await browseTokenFolder(source)) ?? game.settings.get('dh-emberite-tweaks', source.setting);
                return names?.length ? names.map(name => `${source.dir}/${name}`) : null;
            })()
        );
    }
    return tokenListings.get(source.module);
}

/** The GM's client saves each token folder's file list for the players (when it changed, e.g. after a module update). */
export async function indexCoreTokens() {
    if (!game.user.isGM) return;
    for (const source of TOKEN_SOURCES) {
        if (!active(source.module)) continue;
        const names = await browseTokenFolder(source);
        if (!names) continue;
        names.sort();
        const saved = game.settings.get('dh-emberite-tweaks', source.setting) ?? [];
        if (names.length !== saved.length || names.some((n, i) => n !== saved[i])) {
            await game.settings.set('dh-emberite-tweaks', source.setting, names);
        }
    }
}

async function fileExists(path) {
    try {
        return (await fetch(path, { method: 'HEAD' })).ok;
    } catch {
        return false;
    }
}

/**
 * A source's files for an ancestry slug, found without a listing: the plain file, then numbered files one batch at
 * a time. Named looks can't be guessed, so only a listing finds those.
 */
async function probeTokens(source, slug) {
    const plain = [slug, ...(TOKEN_ALIASES[slug] ?? [])].map(s => `${source.dir}/${s}.webp`);
    const okPlain = await Promise.all(plain.map(fileExists));
    const files = plain.filter((_, i) => okPlain[i]);
    const BATCH = 12;
    for (let start = 1; start < 500; start += BATCH) {
        const batch = Array.from({ length: BATCH }, (_, i) => `${source.dir}/${slug}-${start + i}.webp`);
        const ok = await Promise.all(batch.map(fileExists));
        files.push(...batch.filter((_, i) => ok[i]));
        if (!ok.every(Boolean)) break;
    }
    return files;
}

const tokenSets = new Map();
/** The token files for an ancestry slug, Core Rulebook first, each source in order (cached). */
export function ancestryTokens(slug) {
    if (!coreActive() || !slug) return Promise.resolve([]);
    if (!tokenSets.has(slug)) {
        tokenSets.set(
            slug,
            (async () => {
                const files = [];
                for (const source of TOKEN_SOURCES) {
                    if (!active(source.module)) continue;
                    const listing = await listTokenFolder(source);
                    if (listing) {
                        files.push(...listing.filter(f => matchesSlug(fileName(f), slug)).sort(tokenOrder));
                    } else {
                        files.push(...(await probeTokens(source, slug)));
                    }
                }
                return files;
            })()
        );
    }
    return tokenSets.get(slug);
}

/** Whether an ancestry slug has any token file, looking up only the first one when there's no listing. */
async function hasTokens(slug) {
    if (!coreActive() || !slug) return false;
    for (const source of TOKEN_SOURCES) {
        if (!active(source.module)) continue;
        const listing = await listTokenFolder(source);
        const found = listing
            ? listing.some(f => matchesSlug(fileName(f), slug))
            : (await Promise.all([`${slug}.webp`, `${slug}-1.webp`].map(f => fileExists(`${source.dir}/${f}`)))).some(Boolean);
        if (found) return true;
    }
    return false;
}

/**
 * The token art sets with at least one file: the given ancestries plus the extra sets, as
 * { slug, label }. Only the first file of each is looked up until a set is opened.
 */
export async function availableTokenSets(ancestries) {
    const sets = [...ancestries.map(a => ({ slug: tokenSlug(a), label: a.name })), ...EXTRA_TOKEN_SETS].filter(
        (set, i, all) => set.slug && all.findIndex(s => s.slug === set.slug) === i
    );
    const has = await Promise.all(sets.map(set => hasTokens(set.slug)));
    return sets.filter((_, i) => has[i]);
}
