import ist from 'ist';
import { describe, it } from 'vitest';

import { clearTextFormatting } from '@src/clear-text-formatting';
import { toggleMark } from '@src/toggle-mark';
import { Schema } from '@type-editor/model';
import { EditorState, SelectionFactory } from '@type-editor/state';

const schema = new Schema({
    nodes: {
        doc: { content: 'paragraph+' },
        paragraph: { content: 'inline*', group: 'block' },
        text: { group: 'inline' },
    },
    marks: {
        strong: {},
        locked: { uneditable: true },
    },
});

// "ab" + locked("cd") + "ef": positions 1-3 plain, 3-5 locked, 5-7 plain
function stateWithSelection(from: number, to: number): EditorState {
    const doc = schema.node('doc', null, [
        schema.node('paragraph', null, [
            schema.text('ab'),
            schema.text('cd', [schema.marks.locked.create()]),
            schema.text('ef'),
        ]),
    ]);
    return EditorState.create({
        doc,
        schema,
        selection: SelectionFactory.createTextSelection(doc.resolve(from), doc.resolve(to)),
    });
}

describe('uneditable marks', () => {
    it('detects uneditable marks in a range', () => {
        const { doc } = stateWithSelection(1, 1);
        ist(doc.rangeHasUneditableMark(1, 3), false);
        ist(doc.rangeHasUneditableMark(2, 4), true);
        ist(doc.rangeHasUneditableMark(5, 7), false);
    });

    it('toggleMark refuses to format a range containing uneditable content', () => {
        const toggleStrong = toggleMark(schema.marks.strong);
        ist(toggleStrong(stateWithSelection(2, 4)), false);
        ist(toggleStrong(stateWithSelection(1, 3)), true);
    });

    it('toggleMark refuses to remove the uneditable mark itself', () => {
        ist(toggleMark(schema.marks.locked)(stateWithSelection(3, 5)), false);
    });

    it('clearTextFormatting leaves uneditable content alone', () => {
        const state = stateWithSelection(2, 4);
        let dispatched = false;
        ist(clearTextFormatting(state, () => { dispatched = true; }), false);
        ist(dispatched, false);
    });
});
