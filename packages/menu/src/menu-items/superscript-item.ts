import { ONLY_NUMBERS_OPTIONS, toggleMark } from '@type-editor/commands';
import type { PmEditorState } from '@type-editor/editor-types';
import type { MarkType } from '@type-editor/model';

import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { documentIsNotEmpty } from './util/document-is-not-empty';
import { isSelectionLengthInRange } from './util/is-len-in-range';
import { isMarkActive } from './util/is-mark-active';
import { markTypeOf, schemaBoundItem } from './util/schema-bound-item';


/**
 * Menu item for the `superscript` command.
 *
 * @param markType - Defaults to the `superscript` mark of the editor's schema.
 */
export function superscriptItem(title = 'Superscript', markType?: MarkType): MenuItem {
    return schemaBoundItem({ title, label: title, icon: icons.superscript }, (schema) => {
        const type: MarkType | undefined = markTypeOf(schema, 'superscript', markType);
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
