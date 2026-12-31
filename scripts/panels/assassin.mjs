import { BREW_ACTION, MARK_EFFECT, MODULE_ID, POISONS } from '../rules.mjs';
import {
    L,
    chat,
    deleteEffects,
    enabled,
    featureAction,
    findFeature,
    placedEffects,
    sourceEffect
} from '../actor.mjs';

/* ---------- Marked for Death ---------- */

// The mark's damage dice are the system's own "Marked For Death" effect, ticked in the damage dialog.

const marks = actor => {
    const item = findFeature(actor, 'markedForDeath');
    return placedEffects(item, sourceEffect(item, MARK_EFFECT));
};

export const markPanel = {
    id: 'mark',
    setting: 'markedForDeath',
    icon: 'fa-solid fa-crosshairs',
    template: `modules/${MODULE_ID}/templates/mark.hbs`,

    applies: actor => !!findFeature(actor, 'markedForDeath'),

    prepare(actor) {
        const marked = marks(actor).map(({ token, effect }) => ({
            uuid: effect.uuid,
            tokenUuid: token.uuid,
            name: token.name,
            img: token.texture?.src ?? token.actor?.img
        }));
        return {
            marked,
            hasScene: !!game.scenes?.viewed
        };
    },

    actions: {
        async mark({ actor, event }) {
            await findFeature(actor, 'markedForDeath')?.use(event);
        },
        async unmark({ target }) {
            const effect = await fromUuid(target.closest('[data-effect-uuid]')?.dataset.effectUuid);
            if (effect) await deleteEffects([effect]);
        },
        async ping({ target }) {
            const token = await fromUuid(target.closest('[data-token-uuid]')?.dataset.tokenUuid);
            if (token?.object && canvas.ready) canvas.ping(token.object.center);
        }
    }
};

/** "You can have only one adversary Marked for Death at a time": a new mark clears the old one. */
Hooks.on('createActiveEffect', async (effect, options, userId) => {
    if (userId !== game.user.id || !enabled('markedForDeath') || !enabled('oneMark') || !effect.origin) return;
    const source = fromUuidSync(effect.origin, { strict: false });
    const item = source?.parent;
    const assassin = item?.parent;
    if (assassin?.documentName !== 'Actor' || findFeature(assassin, 'markedForDeath')?.id !== item.id) return;
    if (source.id !== sourceEffect(item, MARK_EFFECT)?.id) return;
    const older = placedEffects(item, source)
        .map(p => p.effect)
        .filter(e => e.uuid !== effect.uuid);
    if (older.length) await deleteEffects(older);
});

/* ---------- Toxic Concoctions ---------- */

/** Poisons this assassin knows, with the system action that applies each one (if the system has it). */
function knownPoisons(actor) {
    return POISONS.flatMap(p => {
        const feature = findFeature(actor, p.feature);
        if (!feature) return [];
        const action = p.action ? featureAction(feature, p.actionId, p.action) : null;
        return [{ ...p, feature, action }];
    });
}

/** What clicking a poison does: the system applies it, or it's a chat reminder. */
const poisonKind = p => (p.action ? 'apply' : 'note');
const KIND_ICONS = { apply: 'fa-solid fa-crosshairs', note: 'fa-solid fa-comment' };

/** Poison name, its rule, what a click does and the feature that teaches it. */
function poisonTooltip(poison) {
    const esc = foundry.utils.escapeHTML;
    const kind = poisonKind(poison);
    return `<div class="dhet-tip"><strong>${esc(L(`Poison.${poison.key}.Name`))}</strong><p>${esc(L(`Poison.${poison.key}.Text`))}</p><p class="dhet-tip-source"><i class="${KIND_ICONS[kind]}"></i> ${esc(L(`Poison.Kind.${kind}`))} · ${esc(poison.feature.name)}</p></div>`;
}

const tokens = item => item.system.resource?.value ?? 0;

export const poisonPanel = {
    id: 'poison',
    setting: 'toxicConcoctions',
    icon: 'fa-solid fa-bottle-droplet',
    template: `modules/${MODULE_ID}/templates/poison.hbs`,

    applies: actor => !!findFeature(actor, 'toxicConcoctions'),

    prepare(actor) {
        const item = findFeature(actor, 'toxicConcoctions');
        const count = tokens(item);
        return {
            tokens: count,
            empty: count < 1,
            twinFang: !!findFeature(actor, 'twinFang'),
            poisons: knownPoisons(actor).map(p => ({
                key: p.key,
                name: L(`Poison.${p.key}.Name`),
                icon: KIND_ICONS[poisonKind(p)],
                tooltip: poisonTooltip(p)
            }))
        };
    },

    actions: {
        /** The feature's own "Gain Tokens" action: marks a Stress and rolls the new tokens. */
        async brew({ actor, event }) {
            await featureAction(findFeature(actor, 'toxicConcoctions'), BREW_ACTION, 'Gain Tokens')?.use(event);
        },
        async poison({ actor, target, event }) {
            const item = findFeature(actor, 'toxicConcoctions');
            if (tokens(item) < 1) return ui.notifications.warn(L('Poison.NoTokens'));
            const poison = knownPoisons(actor).find(p => p.key === target.dataset.poison);
            if (!poison) return;
            if (poison.action) {
                // From system 2.15 some of these actions spend the token themselves, but on a character the cost still
                // names the compendium's copy of the feature ("Cost N/A"): point it at the character's own.
                const costs = poison.action.cost.filter(c => c.key === 'resource');
                for (const c of costs) if (!actor.items.has(c.itemId)) c.itemId = item.id;
                // Let the system apply it to the user's targets; only spend the token if the action went through.
                const done = await poison.action.use(event);
                if (!done || costs.length) return;
            } else {
                const name = L(`Poison.${poison.key}.Name`);
                await chat(actor, `<p>${L('Poison.UsedChat', { actor: actor.name, poison: name })}</p><p>${L(`Poison.${poison.key}.Text`)}</p>`);
            }
            await item.update({ 'system.resource.value': Math.max(0, tokens(item) - 1) });
        },
        async adjust({ actor, target }) {
            const item = findFeature(actor, 'toxicConcoctions');
            const delta = Number(target.dataset.delta) || 0;
            await item.update({ 'system.resource.value': Math.max(0, tokens(item) + delta) });
        }
    }
};
