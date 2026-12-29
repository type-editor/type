import type { Command, DispatchFunction, PmEditorState } from '@type-editor/editor-types';
import type { PmNode } from '@type-editor/model';
import { TextSelection } from '@type-editor/state';
import { isInNodeType } from '@type-editor/util';

import { tableNodeTypes } from '../schema';

/**
 * Creates a command that inserts an empty table with the given size at the selection.
 *
 * @param columns - Number of columns (at least 1).
 * @param rows - Number of rows (at least 1).
 * @returns A command that returns false if a table cannot be inserted at the selection.
 */
export function insertTable(columns: number, rows: number): Command {
    return (state: PmEditorState, dispatch?: DispatchFunction): boolean => {
        if (columns < 1 || rows < 1) {
            return false;
        }

        const types = tableNodeTypes(state.schema);
        if (!types.table || !types.row || !types.cell) {
            return false;
        }

        if (!canInsertTable(state)) {
            return false;
        }

        if (dispatch) {
            const tableRows: Array<PmNode> = [];
            for (let r = 0; r < rows; r++) {
                const cells: Array<PmNode> = [];
                for (let c = 0; c < columns; c++) {
                    cells.push(types.cell.createAndFill());
                }
                tableRows.push(types.row.create(null, cells));
            }
            const table: PmNode = types.table.create(null, tableRows);

            const tr = state.transaction.replaceSelectionWith(table);
            let tablePos = -1;
            tr.mapping.maps[0].forEach((_oldStart, _oldEnd, newStart, newEnd) => {
                tr.doc.nodesBetween(newStart, newEnd, (node, pos) => {
                    if (tablePos < 0 && node.type === types.table) {
                        tablePos = pos;
                    }
                    return tablePos < 0;
                });
            });
            if (tablePos >= 0) {
                tr.setSelection(TextSelection.near(tr.doc.resolve(tablePos), 1));
            }
            dispatch(tr.scrollIntoView());
        }
        return true;
    };
}

/**
 * Checks whether a table node can be placed at the current selection.
 */
export function canInsertTable(state: PmEditorState): boolean {
    const tableType = tableNodeTypes(state.schema).table;
    if (!tableType) {
        return false;
    }

    if (isInNodeType(state, tableType)) {
        return false;
    }

    const $from = state.selection.$from;
    for (let d = $from.depth; d >= 0; d--) {
        const index: number = $from.index(d);
        if ($from.node(d).canReplaceWith(index, index, tableType)) {
            return true;
        }
    }
    return false;
}
