import { FURY_ACTION, FURY_EFFECT, MODULE_ID, pips } from '../rules.mjs';
import {
    L,
    chat,
    enabled,
    featureAction,
    findFeature,
    hitPointsMarked,
    level,
    resource,
    sourceEffect,
    spellcast,
    tier
} from '../actor.mjs';

/**
 * Warlock: Favor track, the patron's name and sphere, the Tribute downtime move, and Patron's Fury. The Patron Die
 * on a roll and the Fury dice on damage are the system's own effects (Patron's Pact in the roll dialog, the feature's
 * "Spend Favor" action); this only ends the Fury on Severe damage, which the system leaves to the table.
 */

const patron = actor => actor.getFlag(MODULE_ID, 'patron') ?? {};

/** Patron Die size, as the system works it out. Features from before system 2.14 don't carry it until refreshed. */
const dieFaces = actor => actor.system.rules.variables.patronDie ?? (level(actor) >= 5 ? 8 : 6);

/** Patron's Fury running on the actor, applied by the feature's own action. */
const furyEffects = actor => {
    const source = sourceEffect(findFeature(actor, 'patronsFury'), FURY_EFFECT);
    return source ? actor.effects.filter(e => e.origin === source.uuid) : [];
};

async function endFury(actor) {
    const ids = furyEffects(actor).map(e => e.id);
    if (ids.length) await actor.deleteEmbeddedDocuments('ActiveEffect', ids);
    return ids.length;
}

export default {
    id: 'warlock',
    setting: 'favor',
    icon: 'fa-solid fa-spaghetti-monster-flying',
    template: `modules/${MODULE_ID}/templates/warlock.hbs`,

    applies: actor => !!findFeature(actor, 'favor') || !!findFeature(actor, 'patronsPact'),

    prepare(actor) {
        const favor = resource(actor, 'favor');
        const faces = dieFaces(actor);
        const fury = findFeature(actor, 'patronsFury');
        const { name = '', sphere = '' } = patron(actor);
        return {
            favor: favor ? { ...favor, pips: pips(favor.value, favor.max || 6) } : null,
            die: `d${faces}`,
            patronName: name,
            patronSphere: sphere,
            tribute: Math.max(0, spellcast(actor)),
            fury: fury
                ? { active: furyEffects(actor).length > 0, dice: `${tier(actor)}d${faces}` }
                : null
        };
    },

    actions: {
        async favor({ actor, target }) {
            const favor = resource(actor, 'favor');
            if (!favor) return;
            const clicked = Number(target.dataset.value);
            await actor.update({ 'system.resources.favor.value': Math.max(0, clicked === favor.value ? clicked - 1 : clicked) });
        },
        async patron({ actor, target }) {
            const field = target.dataset.field;
            if (!['name', 'sphere'].includes(field)) return;
            await actor.setFlag(MODULE_ID, 'patron', { ...patron(actor), [field]: target.value.trim() });
        },
        async tribute({ actor }) {
            const amount = Math.max(0, spellcast(actor));
            if (!amount) return ui.notifications.warn(L('Warlock.NoTribute'));
            await actor.modifyResource([{ key: 'favor', value: amount }]);
            await chat(actor, `<p>${L('Warlock.TributeChat', { actor: actor.name, amount })}</p>`);
        },
        /** The feature's own action: it spends the Favor and applies the effect. Click again to end it. */
        async fury({ actor, event }) {
            if (await endFury(actor)) return;
            await featureAction(findFeature(actor, 'patronsFury'), FURY_ACTION)?.use(event);
        }
    }
};

/** Patron's Fury lasts "until you deal Severe damage or the scene ends". */
Hooks.on('daggerheart.postTakeDamage', async (target, updates, action) => {
    if (!enabled('favor') || hitPointsMarked(updates) < 3) return;
    const attacker = action?.actor;
    if (!attacker?.isOwner || !(await endFury(attacker))) return;
    await chat(attacker, `<p>${L('Warlock.FuryEndChat', { actor: attacker.name })}</p>`);
});
