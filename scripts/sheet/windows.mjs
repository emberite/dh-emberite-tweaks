import { MODULE_ID } from '../rules.mjs';
import { absoluteUrl, chatThemes, readTheme } from './chattheme.mjs';
import { frameFor } from './frame.mjs';

/**
 * The Core Rulebook module's design on the system's other windows. That module themes the six actor sheets only;
 * roll dialogs, downtime, settings, item sheets, action and effect editors and the rest keep the system's look.
 * Each such window gets the chosen theme's --dh-c-* values and the dhet-win class, which styles/windows.css uses
 * to repaint the system's colour variables. A second switch covers Foundry's small dialogs (confirmations and
 * prompts), as the system asks its questions with those and nothing marks which ones are the system's.
 */

const CLASS = 'dhet-win';
const themes = new Map();

const get = key => game.settings.get(MODULE_ID, key);

/** The theme for windows: the campaign frame's when it drives them, else their own choice. Null when off. */
function windowTheme() {
    const name = frameFor('windows') ?? get('windowTheme');
    return name && name !== 'none' && name in chatThemes() ? name : null;
}

function themeValues(name) {
    if (!themes.has(name)) themes.set(name, readTheme(name));
    return themes.get(name);
}

/** The system's versions of Foundry's own sheets, which carry none of its classes. */
function isSystemSheet(app) {
    const { sheetConfigs = {}, scene = {}, sheets = {} } = game.system.api?.applications ?? {};
    const classes = [
        sheetConfigs.DhTokenConfig,
        sheetConfigs.DhPrototypeTokenConfig,
        sheetConfigs.DhFolderConfig,
        ...Object.values(scene),
        ...Object.values(sheets.rollTables ?? {})
    ];
    return classes.some(c => typeof c === 'function' && app instanceof c);
}

/** Whether a window is one this option dresses. */
function applies(app, element) {
    if (!element?.querySelector?.(':scope > .window-header')) return false;
    const classes = element.classList;
    // Already themed: the Core Rulebook's sheets, and this module's own windows and character creation theme.
    if (classes.contains('dh-c-style') || classes.contains('dhet-cc')) return false;
    if ([...classes].some(c => c.startsWith('dhet-') && !c.startsWith(CLASS))) return false;
    // An actor sheet without the Core Rulebook's look is someone's choice in the sheet configuration.
    if (classes.contains('actor') && !classes.contains('dialog')) return false;
    if (classes.contains('dh-style') || (classes.contains('daggerheart') && classes.contains('views'))) return true;
    if (isSystemSheet(app)) return true;
    return app instanceof foundry.applications.api.DialogV2 && get('windowPopups');
}

function undress(element) {
    if (!element.classList.contains(CLASS)) return;
    element.classList.remove(CLASS);
    for (const c of (element.dataset.dhetWinAdded ?? '').split(' ').filter(Boolean)) element.classList.remove(c);
    if (element.dataset.dhetWinLight) element.classList.add('theme-light');
    delete element.dataset.dhetWinAdded;
    delete element.dataset.dhetWinLight;
    for (const v of [...element.style]) if (v.startsWith('--dh-c-')) element.style.removeProperty(v);
}

function dress(app, element) {
    if (!(element instanceof HTMLElement)) return;
    const theme = windowTheme();
    if (!theme || !applies(app, element)) return undress(element);
    if (!element.classList.contains(CLASS)) {
        // The themes are dark designs, also when the interface is light.
        const added = ['themed', 'theme-dark'].filter(c => !element.classList.contains(c));
        element.dataset.dhetWinAdded = added.join(' ');
        if (element.classList.contains('theme-light')) element.dataset.dhetWinLight = 'true';
        element.classList.remove('theme-light');
        element.classList.add(CLASS, ...added);
    }
    for (const [v, value] of Object.entries(themeValues(theme))) {
        if (value) element.style.setProperty(`--dh-c-${v}`, v === 'cover-image' ? absoluteUrl(value) : value);
        else element.style.removeProperty(`--dh-c-${v}`);
    }
}

/** Dress or undress every open window after a setting change. */
export function applyWindowTheme() {
    for (const app of foundry.applications.instances.values()) if (app.rendered) dress(app, app.element);
}

export function registerWindows() {
    Hooks.on('renderApplicationV2', (app, element) => {
        if (!game.ready) return;
        try {
            dress(app, element);
        } catch (err) {
            console.warn(`${MODULE_ID} | window theme`, err);
        }
    });
}
