import { MODULE_ID } from '../rules.mjs';
import { actorPortrait, coreActive, coreThemeStyle, isArt, stepBackdrop } from './art.mjs';

/** The system's character creation dialog class, or null on a system without one. */
export const creationClass = () => game.system.api?.applications?.characterCreation?.CharacterCreation ?? null;

/** Open the system's character creation for an actor (the sheet's Character Setup button does the same). */
export function openCreation(actor) {
    const Creation = creationClass();
    if (!Creation || !actor) return null;
    const existing = [...foundry.applications.instances.values()].find(
        app => app instanceof Creation && app.actor === actor && app.rendered
    );
    if (existing) {
        existing.bringToFront();
        return existing;
    }
    return new Creation(actor).render({ force: true });
}

/** Splash art for each of the system dialog's steps, named as tweaks' art helpers name them. */
const STEP_ART = { class: 'class', ancestry: 'ancestry', community: 'community', domainCards: 'domains' };

/**
 * The backdrop for the step on show: the character's own art if it has any, else what was picked on this step,
 * else the step's splash art from the premium modules.
 */
function backdropFor(app) {
    const portrait = actorPortrait(app.actor);
    if (portrait) return portrait;
    const step = app.tabGroups?.setup ?? 'class';
    const setup = app.setup ?? {};
    const picked = { class: setup.subclass?.img, ancestry: setup.ancestry?.img, community: setup.community?.img }[step];
    return isArt(picked) ? picked : stepBackdrop(STEP_ART[step] ?? step);
}

/**
 * Dress the system dialog in the Core Rulebook sheet theme with the premium art behind it. Runs on every render,
 * which includes each step change (the dialog re-renders its footer then).
 */
function decorate(app, element) {
    if (!game.settings.get(MODULE_ID, 'creationTheme')) {
        element.classList.remove('dhet-cc', 'dhet-cc-core');
        element.querySelectorAll(':scope > :is(.dhet-cc-backdrop, .dhet-cc-vignette)').forEach(el => el.remove());
        return;
    }
    element.classList.add('dhet-cc');
    element.classList.toggle('dhet-cc-core', coreActive());
    // The theme variables only exist on themed sheets, so they are read once and copied onto the dialog.
    if (!element.dataset.dhetTheme) {
        for (const declaration of coreThemeStyle(app.actor).split('; ').filter(Boolean)) {
            const [name, ...value] = declaration.split(': ');
            element.style.setProperty(name, value.join(': '));
        }
        element.dataset.dhetTheme = 'true';
    }

    let backdrop = element.querySelector(':scope > .dhet-cc-backdrop');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.className = 'dhet-cc-backdrop';
        const vignette = document.createElement('div');
        vignette.className = 'dhet-cc-vignette';
        element.prepend(backdrop, vignette);
    }
    const art = backdropFor(app);
    const image = art ? `url("${art}")` : '';
    if (backdrop.style.backgroundImage !== image) backdrop.style.backgroundImage = image;
}

export function registerCreation() {
    Hooks.on('renderDhCharacterCreation', (app, element) => {
        try {
            decorate(app, element);
        } catch (err) {
            console.warn(`${MODULE_ID} | character creation theme`, err);
        }
    });
}
