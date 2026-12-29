import ist from 'ist';
import { EditorState, TextSelection } from '@type-editor/state';
import { describe, it } from 'vitest';

import { insertTable } from '../src';
import { doc, p } from './build';

describe('insertTable', () => {
  it('inserts a table with the given size and puts the cursor in the first cell', () => {
    const d = doc(p('a<cursor>b'));
    let state = EditorState.create({ doc: d, selection: TextSelection.create(d, 2) });
    const ok = insertTable(4, 3)(state, (t) => { state = state.apply(t); });
    ist(ok);
    let table = null;
    state.doc.forEach((n) => { if (n.type.spec.tableRole === 'table') table = n; });
    ist(table);
    ist(table.childCount, 3);
    ist(table.firstChild.childCount, 4);
    let inCell = false;
    const $f = state.selection.$from;
    for (let d = $f.depth; d > 0; d--) if ($f.node(d).type.spec.tableRole === 'cell') inCell = true;
    ist(inCell, true);
  });

  it('rejects empty sizes', () => {
    const d = doc(p('x'));
    ist(!insertTable(0, 2)(EditorState.create({ doc: d })));
  });
});
