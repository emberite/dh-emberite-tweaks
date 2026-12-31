import { MODULE_ID } from '../rules.mjs';
import {
    actorPortrait,
    ancestryTokens,
    availableTokenSets,
    coreActive,
    coreThemeStyle,
    isArt,
    isTokenArt,
    isTokenOf,
    stepBackdrop,
    TOKEN_BASE,
    tokenScale,
    tokenSlug
} from './art.mjs';

/** The system's character creation dialog class, or null on a system without one. */
export const creationClass = () => game.system.api?.applications?.characterCreation?.CharacterCreation ?? null;

/** The actor a window is for: the system's creation dialog keeps it as `character`, tweaks' windows as `actor`. */
const actorOf = app => app.character ?? app.actor ?? null;

/** Open the system's character creation for an actor (the sheet's Character Setup button does the same). */
export function openCreation(actor) {
    const Creation = creationClass();
    if (!Creation || !actor) return null;
    const existing = [...foundry.applications.instances.values()].find(
        app => app instanceof Creation && actorOf(app) === actor && app.rendered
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
    const portrait = actorPortrait(actorOf(app));
    if (portrait) return portrait;
    const setup = app.setup ?? {};
    const step = app.dhetToken?.open ? 'token' : app.tabGroups?.setup ?? 'class';
    const picked = {
        class: setup.subclass?.img,
        ancestry: setup.ancestry?.img,
        community: setup.community?.img,
        token: setup.ancestry?.img
    }[step];
    return isArt(picked) ? picked : stepBackdrop(STEP_ART[step] ?? step);
}

/**
 * Dress a window in the Core Rulebook sheet theme with art blurred behind it: the theme's variables are copied onto
 * the window (they only exist on themed sheets) and the backdrop is kept as its first child. Used for the system's
 * character creation and for the level up wizard.
 */
export function dress(app, element, art) {
    element.classList.add('dhet-cc');
    element.classList.toggle('dhet-cc-core', coreActive());
    if (!element.dataset.dhetTheme) {
        for (const declaration of coreThemeStyle(actorOf(app)).split('; ').filter(Boolean)) {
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
    const image = art ? `url("${art}")` : '';
    if (backdrop.style.backgroundImage !== image) backdrop.style.backgroundImage = image;
}

/* ---------- token step ---------- */

/** Whether the dialog gets the optional token art step after Equipment (it is the Core Rulebook's art). */
const tokenStepOn = () =>
    coreActive() && game.settings.get(MODULE_ID, 'creationTheme') && game.settings.get(MODULE_ID, 'creationToken');

/** The token step's state on a dialog: open or not, the ancestry set browsed and the art picked. */
function tokenState(app) {
    // The dialog's Reset Setup Data button starts over with a new setup: the picked art goes with the old one.
    if (!app.dhetToken || app.dhetToken.setup !== app.setup) {
        const subject = actorOf(app)?.prototypeToken?.ring?.subject?.texture;
        app.dhetToken = { setup: app.setup, open: false, set: null, pick: isTokenArt(subject) ? subject : null };
    }
    return app.dhetToken;
}

/** Ancestries for the token sets: the chosen ones first, then every other one the dialog lists. */
function tokenAncestries(app) {
    const setup = app.setup ?? {};
    const chosen = [setup.ancestry, setup.mixedAncestry?.second].filter(a => a?.name);
    const others = (app.items ?? []).filter(i => i.type === 'ancestry').sort((a, b) => a.name.localeCompare(b.name));
    return { chosen, ancestries: [...chosen, ...others] };
}

async function tokenStepHtml(app) {
    const state = tokenState(app);
    const { chosen, ancestries } = tokenAncestries(app);
    const sets = await availableTokenSets(ancestries);
    const own = new Set(chosen.map(tokenSlug));
    // A token already picked shows its own set; otherwise the first ancestry with art.
    const pickedSet = state.pick && sets.find(set => isTokenOf(state.pick, set.slug))?.slug;
    const current = sets.find(set => set.slug === state.set)?.slug ?? pickedSet ?? sets[0]?.slug ?? null;
    state.set = current;
    const files = current ? await ancestryTokens(current) : [];
    const steps = app.element.querySelectorAll('.sidebar-navigation ol > li:not(.dhet-cc-token-step)').length;
    return foundry.applications.handlebars.renderTemplate(`modules/${MODULE_ID}/templates/wizard/creation-token.hbs`, {
        step: steps + 1,
        sets: sets.map(set => ({ ...set, selected: set.slug === current, own: own.has(set.slug) })),
        tokens: files.map(src => ({ src, selected: state.pick === src })),
        chosen: state.pick
    });
}

/** Token art: larger files carry the same disc with more room around it, so they're shown larger. */
function fitTokens(root) {
    for (const img of root.querySelectorAll('.dhet-wz-token img')) {
        const fit = () => img.naturalWidth && img.style.setProperty('--tok-scale', img.naturalWidth / TOKEN_BASE);
        if (img.complete) fit();
        else img.addEventListener('load', fit, { once: true });
    }
}

/** Fill (or refill) the token panel, keeping its scroll position. */
async function renderTokenPanel(app, panel) {
    const scroll = panel.querySelector('.dhet-cc-token-body')?.scrollTop ?? 0;
    panel.innerHTML = await tokenStepHtml(app);
    fitTokens(panel);
    panel.querySelector('.dhet-cc-token-body')?.scrollTo({ top: scroll });
}

function openTokenStep(app) {
    const state = tokenState(app);
    if (state.open) return;
    state.open = true;
    // The step sits after Equipment, whose footer has the Finish button; that tab stays selected underneath.
    if (app.tabGroups?.setup !== 'equipment') app.changeTab('equipment', 'setup');
    else app.render({ parts: ['tabs', 'footer'] });
}

/**
 * Add the token step to the system dialog: an entry at the end of its steps, a panel in place of the step on show,
 * and a "Next: Token" button beside Finish on the Equipment step. The system re-renders its rail and footer, so this
 * runs on every render.
 */
function decorateTokenStep(app, element) {
    const content = element.querySelector('.window-content');
    const state = tokenState(app);
    const on = tokenStepOn();
    // Dropping an item on the dialog can move the system to that item's step: leave the token step then.
    if (state.open && app.tabGroups?.setup !== 'equipment') state.open = false;
    element.classList.toggle('dhet-cc-on-token', on && state.open);
    if (!on) {
        content?.querySelector(':scope > .dhet-cc-token')?.remove();
        return;
    }

    if (!element.dataset.dhetTokenListeners) {
        element.dataset.dhetTokenListeners = 'true';
        element.addEventListener(
            'click',
            event => {
                const target = event.target.closest('[data-dhet-action], [data-action]');
                if (!target || !element.contains(target)) return;
                if (target.dataset.dhetAction) return onTokenAction(app, target, event);
                // Leaving the step: any of the system's own step links or its Next button.
                if (['tab', 'setupGoNext'].includes(target.dataset.action) && tokenState(app).open) {
                    tokenState(app).open = false;
                    element.classList.remove('dhet-cc-on-token');
                    element.querySelector('.dhet-cc-token')?.remove();
                    // Equipment is already the selected tab underneath, so the system has nothing to re-render for it.
                    if (target.dataset.tab === 'equipment') app.render({ parts: ['tabs', 'footer'] });
                }
            },
            { capture: true }
        );
    }

    // Steps rail: a last, optional entry.
    const list = element.querySelector('.sidebar-navigation ol');
    list?.querySelector(':scope > .dhet-cc-token-step')?.remove();
    if (list) {
        const equipment = list.querySelector('a[data-tab="equipment"]');
        const li = document.createElement('li');
        li.className = 'dhet-cc-token-step';
        li.innerHTML = `
            <div class="step-status ${state.pick ? 'complete' : ''}"><i class="fa-solid fa-check"></i></div>
            <a class="${state.open ? 'active' : ''}" data-dhet-action="openToken" ${equipment?.hasAttribute('disabled') ? 'disabled' : ''}>
                ${game.i18n.localize('DHET.Wizard.Token.Label')}
            </a>
            <div class="step-selection">${state.pick ? `<div class="selection"><img src="${state.pick}" /></div>` : ''}</div>`;
        list.append(li);
    }

    // Footer: on Equipment, a way on to the token step beside Finish.
    const footerRow = element.querySelector('.creation-action-footer .flexrow');
    if (footerRow && !state.open && app.tabGroups?.setup === 'equipment' && !footerRow.querySelector('[data-dhet-action]')) {
        const next = document.createElement('button');
        next.type = 'button';
        next.dataset.dhetAction = 'openToken';
        next.textContent = game.i18n.localize('DHET.Wizard.Token.Next');
        footerRow.append(next);
    }

    // The panel, in the step's place.
    let panel = content?.querySelector(':scope > .dhet-cc-token');
    if (!state.open) return panel?.remove();
    if (!panel && content) {
        panel = document.createElement('section');
        panel.className = 'tab active dhet-cc-token';
        const footer = content.querySelector(':scope > .creation-action-footer');
        if (footer) footer.before(panel);
        else content.append(panel);
        // The system takes dropped items on every step; it only binds its own.
        for (const dragDrop of app._dragDrop ?? []) dragDrop.bind(panel);
    }
    if (panel && !panel.childElementCount) renderTokenPanel(app, panel).catch(err => console.warn(`${MODULE_ID} | token step`, err));
}

function onTokenAction(app, target, event) {
    event.preventDefault();
    event.stopPropagation();
    if (target.hasAttribute('disabled')) return;
    const state = tokenState(app);
    const panel = app.element.querySelector('.dhet-cc-token');
    switch (target.dataset.dhetAction) {
        case 'openToken':
            return openTokenStep(app);
        case 'tokenSet':
            state.set = target.dataset.set ?? null;
            return panel && renderTokenPanel(app, panel);
        case 'pickToken': {
            const src = target.dataset.src;
            if (!isTokenArt(src)) return;
            // Picking the chosen art again goes back to keeping the token as it is.
            state.pick = state.pick === src ? null : src;
            if (panel) renderTokenPanel(app, panel);
            return app.render({ parts: ['tabs'] });
        }
    }
}

/**
 * The chosen token art becomes the subject of the prototype token's dynamic ring, as the Core Rulebook sets up its
 * adversaries, scaled so its disc fills the ring whatever the file's size. The same file is the plain texture too,
 * so the token still shows it with the ring off.
 */
async function writeToken(actor, src) {
    const scale = Math.round((await tokenScale(src)) * 100) / 100;
    await actor.update({
        'prototypeToken.texture.src': src,
        'prototypeToken.ring.enabled': true,
        'prototypeToken.ring.subject.texture': src,
        'prototypeToken.ring.subject.scale': scale
    });
}

/** After the system's own Finish has created the character, write the picked token art. */
function wrapFinish(Creation) {
    const actions = Creation?.DEFAULT_OPTIONS?.actions;
    if (!actions?.finish || actions.finish.dhetWrapped) return;
    const original = actions.finish;
    const finish = async function (event, button) {
        const actor = actorOf(this);
        const pick = tokenStepOn() ? this.dhetToken?.pick : null;
        const result = await original.call(this, event, button);
        if (pick && actor && !actor.system?.needsCharacterSetup) {
            await writeToken(actor, pick).catch(err => console.warn(`${MODULE_ID} | token art not written`, err));
        }
        return result;
    };
    finish.dhetWrapped = true;
    actions.finish = finish;
}

/* ---------- registration ---------- */

/** The system's creation dialog, on every render (which includes each step change: it re-renders its footer). */
function decorate(app, element) {
    if (!game.settings.get(MODULE_ID, 'creationTheme')) {
        element.classList.remove('dhet-cc', 'dhet-cc-core', 'dhet-cc-on-token');
        element.querySelectorAll(':scope > :is(.dhet-cc-backdrop, .dhet-cc-vignette)').forEach(el => el.remove());
        element.querySelector('.dhet-cc-token')?.remove();
        element.querySelector('.dhet-cc-token-step')?.remove();
        return;
    }
    decorateTokenStep(app, element);
    dress(app, element, backdropFor(app));
}

export function registerCreation() {
    wrapFinish(creationClass());
    Hooks.on('renderDhCharacterCreation', (app, element) => {
        try {
            decorate(app, element);
        } catch (err) {
            console.warn(`${MODULE_ID} | character creation theme`, err);
        }
    });
}
