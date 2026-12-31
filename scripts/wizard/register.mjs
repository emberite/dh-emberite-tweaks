import { MODULE_ID } from '../rules.mjs';
import { LevelUpWizard } from './levelup.mjs';
import { openCreation, registerCreation } from './creation.mjs';
import { indexCoreTokens } from './art.mjs';

const open = new Map();

function openWizard(Cls, actor) {
    const key = `${Cls.name}.${actor.uuid}`;
    const existing = open.get(key);
    if (existing?.rendered) return existing;
    const wizard = new Cls(actor);
    open.set(key, wizard);
    wizard.render({ force: true });
    return wizard;
}

/** Open character creation for an actor: the system's dialog, themed when that setting is on. */
export const openCreationWizard = actor => openCreation(actor);

/** Open the full-screen level up for an actor (it asks for the target level if none is pending). */
export const openLevelUpWizard = actor => openWizard(LevelUpWizard, actor);

/**
 * The sheet's "Character Setup" and level up buttons both run the `levelManagement` action. Character Setup is
 * left to the system's own dialog (themed by `registerCreation`); with the setting on, a character that is already
 * set up gets the level up wizard instead of the system's level up dialog.
 */
export function registerWizard() {
    registerCreation();
    Hooks.once('ready', () => indexCoreTokens().catch(err => console.warn(`${MODULE_ID} | token art index`, err)));
    const Character = game.system.api?.applications?.sheets?.actors?.Character;
    const actions = Character?.DEFAULT_OPTIONS?.actions;
    if (!actions?.levelManagement) {
        console.error(`${MODULE_ID} | character sheet's levelManagement action not found; the level up wizard is unavailable`);
        return;
    }
    const original = actions.levelManagement;
    actions.levelManagement = function (event, target) {
        const actor = this.document;
        if (game.settings.get(MODULE_ID, 'levelUpWizard') && actor && !actor.system?.needsCharacterSetup) {
            if (!actor.system.class?.value || !actor.system.class?.subclass) {
                return ui.notifications.error(game.i18n.localize('DAGGERHEART.UI.Notifications.missingClassOrSubclass'));
            }
            return openLevelUpWizard(actor);
        }
        return original.call(this, event, target);
    };
}
