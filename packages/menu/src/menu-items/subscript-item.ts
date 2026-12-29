import { ONLY_NUMBERS_OPTIONS, toggleMark } from '@type-editor/commands';
import type { PmEditorState } from '@type-editor/editor-types';
import type { MarkType } from '@type-editor/model';

import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { isSelectionLengthInRange } from './util/is-len-in-range';
import { isMarkActive } from './util/is-mark-active';
import { documentIsNotEmpty } from './util/document-is-not-empty';
import { markTypeOf, schemaBoundItem } from './util/schema-bound-item';


/**
 * Menu item for the `subscript` command.
 *
 * @param markType - Defaults to the `subscript` mark of the editor's schema.
 */
export function subscriptItem(title = 'Subscript', markType?: MarkType): MenuItem {
    return schemaBoundItem({ title, label: title, icon: icons.subscript }, (schema) => {
        const type: MarkType | undefined = markTypeOf(schema, 'subscript', markType);
        if (!type) {
            return null;
        }
        return {
            run: toggleMark(type, null, ONLY_NUMBERS_OPTIONS),
            active: (state: PmEditorState): boolean => isMarkActive(state, type),
            enable: (state: PmEditorState): boolean => documentIsNotEmpty(state) && state.selection.isTextSelection() && isSelectionLengthInRange(state, 20, 0) && toggleMark(type)(state),
        };
    });
}
