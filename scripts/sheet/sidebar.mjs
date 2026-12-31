import { MODULE_ID } from '../rules.mjs';

/**
 * Character sheet sidebar: one toggle hides the current/max numbers on the Hit Points, Stress and Armor Slots
 * rows when the system shows them as slots; another shows the domain card loadout as a list of rows in the Core
 * Rulebook look instead of a strip of card tiles.
 *
 * The sheet re-renders its sidebar part from the system's template, so this runs after every render.
 */

function restyle(app) {
    const aside = app.element?.querySelector('.character-sidebar-sheet');
    if (!aside) return;
    aside.classList.toggle('dhet-no-slot-numbers', game.settings.get(MODULE_ID, 'hideSlotNumbers'));
    aside.classList.toggle('dhet-loadout-rows', game.settings.get(MODULE_ID, 'loadoutRows'));
    // A domain card's name uses the card, like its image (in either loadout layout).
    for (const name of aside.querySelectorAll('.loadout-section li.inventory-item .item-name')) {
        if (name.dataset.dhetUse) continue;
        name.dataset.dhetUse = 'true';
        name.addEventListener('click', event => {
            event.preventDefault();
            name.closest('li')?.querySelector('[data-action="useItem"]')?.dispatchEvent(
                new MouseEvent('click', { bubbles: true, cancelable: true, shiftKey: event.shiftKey, ctrlKey: event.ctrlKey, altKey: event.altKey })
            );
        });
    }
    // Loadout rows draw the card art as a band behind the name (the system pins the image itself to a thumbnail).
    for (const li of aside.querySelectorAll('.loadout-section li.inventory-item')) {
        const src = li.querySelector('.img-portrait img.item-img, .img-portrait img')?.getAttribute('src');
        // Absolute: a url() inside a custom property resolves against the stylesheet that uses it.
        if (src) li.style.setProperty('--dhet-card-art', `url("${new URL(src, document.baseURI).href.replace(/"/g, '%22')}")`);
    }
}

/** Re-render open character sheets after a setting change. */
export function rerenderSheets() {
    const Character = game.system.api?.applications?.sheets?.actors?.Character;
    for (const app of foundry.applications.instances.values()) {
        if (Character && app instanceof Character && app.rendered) app.render();
    }
}

export function registerSidebar() {
    Hooks.on('renderCharacterSheet', app => {
        try {
            restyle(app);
        } catch (err) {
            console.error(`${MODULE_ID} | sidebar layout failed`, err);
        }
    });
}
