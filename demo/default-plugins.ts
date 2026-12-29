import { dropCursor } from '@type-editor/dropcursor';
import type { PmPlugin } from '@type-editor/editor-types';
import { gapCursor } from '@type-editor/gapcursor';
import { history } from '@type-editor/history';
import { baseKeymap, keymap } from '@type-editor/keymap';
import { mentionPlugin } from '@type-editor/mention';
import { columnResizing, goToNextCell, tableEditing } from '@type-editor/tables';

import { createMenu } from './create-menu';


export const defaultPlugins: Array<PmPlugin> = [
    // Standard menu bar
    createMenu(),
    // Shortcuts for bold, italic, etc. and some helper commands e.g. for lists
    // You can customize keymap by creating your own and replacing this one
    keymap(baseKeymap),
    // Undo/redo history
    history(),
    // Cursor that is shown when dragging content. The styling can be changed with CSS.
    // CSS classes:
    // .prosemirror-dropcursor-block,
    // .prosemirror-dropcursor-inline
    // or set a custom class name as specified below
    dropCursor({ class: 'pm-dropcursor', color: false }),
    gapCursor(),
    // Type "@" followed by a letter to mention a user. `users` may also be an API URI or an async callback.
    mentionPlugin({
        triggerChar: '@',
        users: () =>
            new Promise((resolve) => {
                setTimeout(() => {
                    resolve([
                        { id: '1', name: 'Hans' },
                        { id: '2', name: 'Hamca' },
                        { id: '3', name: 'Hannah' },
                        { id: '4', name: 'Hanna' },
                        { id: '5', name: 'Harry' },
                        { id: '6', name: 'Hugo' },
                        { id: '7', name: 'Heidi' },
                        { id: '8', name: 'Kim' },
                    ]);
                }, 2000);
            }),
        cacheDuration: 5 * 60 * 1000,
    }),
    // table plugins
    // Note: tableEditing() should be added after columnResizing() to ensure proper behavior
    columnResizing(),
    tableEditing(),
    keymap({
        Tab: goToNextCell(1),
        'Shift-Tab': goToNextCell(-1),
    }),
];
