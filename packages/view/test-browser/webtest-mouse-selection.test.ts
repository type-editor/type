import ist from 'ist';
import {describe, it} from 'vitest';
import {page, userEvent} from 'vitest/browser';
import {doc, p} from '@type-editor/test-builder';
import {tempEditor} from './view';

describe('mouse selection', () => {
    const text = 'hello brave new world, this is a long sentence';

    async function drag(view: ReturnType<typeof tempEditor>) {
        const para = page.elementLocator(view.dom.querySelector('p')!);
        await userEvent.dragAndDrop(para, para, {
            sourcePosition: {x: 5, y: 8},
            targetPosition: {x: 200, y: 8},
        });
    }

    it('shows the DOM selection after dragging over text', async () => {
        const view = tempEditor({doc: doc(p(text))});
        await drag(view);

        const sel = view.state.selection;
        ist(sel.empty, false);
        const domSel = window.getSelection()!.toString();
        ist(domSel.length > 0, true);
        ist(domSel, view.state.doc.textBetween(sel.from, sel.to));
    });

    it('keeps the selection on right click inside it', async () => {
        const view = tempEditor({doc: doc(p(text))});
        await drag(view);
        const {from, to} = view.state.selection;

        const para = page.elementLocator(view.dom.querySelector('p')!);
        await para.click({button: 'right', position: {x: 100, y: 8}});

        ist(view.state.selection.from, from);
        ist(view.state.selection.to, to);
        ist(window.getSelection()!.toString(), view.state.doc.textBetween(from, to));
    });
});
