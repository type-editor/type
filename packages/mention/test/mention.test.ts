import { DOMParser, DOMSerializer } from '@type-editor/model';
import { EditorState, TextSelection } from '@type-editor/state';
import { schema } from '@type-editor/schema';
import ist from 'ist';
import { describe, it } from 'vitest';

import { findMention } from '@src/mention-plugin';
import { UserStore } from '@src/UserStore';

const users = [
    { name: 'Hans', id: '1' },
    { name: 'hamca', id: '2' },
    { name: 'Zoe', id: '3' },
];

function stateWith(text: string): EditorState {
    const doc = schema.node('doc', null, [schema.node('paragraph', null, text ? [schema.text(text)] : [])]);
    const state = EditorState.create({ doc });
    return state.apply(state.transaction.setSelection(TextSelection.create(doc, 1 + text.length)));
}

describe('UserStore', () => {
    it('filters by case-insensitive prefix', async () => {
        const store = new UserStore(users, 1000);
        await store.ensureLoaded();
        ist(store.search('h').map(u => u.name).join(), 'hamca,Hans');
        ist(store.search('HAM').map(u => u.name).join(), 'hamca');
        ist(store.search('hax').length, 0);
    });

    it('caches and refetches after expiry', async () => {
        let calls = 0;
        const store = new UserStore(() => { calls++; return Promise.resolve(users); }, 20);
        await store.ensureLoaded();
        await store.ensureLoaded();
        ist(calls, 1);
        await new Promise(r => setTimeout(r, 30));
        await store.ensureLoaded();
        ist(calls, 2);
    });
});

describe('findMention', () => {
    it('needs at least one character after the trigger', () => {
        ist(findMention(stateWith('hi @'), '@'), null);
        const match = findMention(stateWith('hi @ha'), '@');
        ist(match.query, 'ha');
        ist(match.from, 4);
    });

    it('ignores triggers inside words', () => {
        ist(findMention(stateWith('mail@ha'), '@'), null);
    });
});

describe('mention node', () => {
    it('serializes and parses', () => {
        const node = schema.nodes.mention.create({ id: 'u1', label: 'Hamca', triggerChar: '@' });
        const el = DOMSerializer.fromSchema(schema).serializeNode(node) as HTMLElement;
        ist(el.outerHTML, '<span class="mention" data-type="mention" data-mention-id="u1" data-mention-trigger-char="@" contenteditable="false">@Hamca</span>');
        const wrap = document.createElement('div');
        wrap.appendChild(el);
        const parsed = DOMParser.fromSchema(schema).parse(wrap).firstChild.firstChild;
        ist(parsed.type.name, 'mention');
        ist(parsed.attrs.label, 'Hamca');
        ist(parsed.attrs.id, 'u1');
    });
});
