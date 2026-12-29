import { toggleMark } from '@type-editor/commands';
import type { PmEditorState } from '@type-editor/editor-types';
import type { MarkType } from '@type-editor/model';

import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { documentIsNotEmpty } from './util/document-is-not-empty';
import { isMarkActive } from './util/is-mark-active';
import { markTypeOf, schemaBoundItem } from './util/schema-bound-item';


/**
 * Menu item for the `strong` command.
 *
 * @param markType - Defaults to the `strong` mark of the editor's schema.
 */
export function strongItem(title = 'Bold', markType?: MarkType): MenuItem {
    return schemaBoundItem({ title, label: title, icon: icons.strong }, (schema) => {
        const type: MarkType | undefined = markTypeOf(schema, 'strong', markType);
        if (!type) {
            return null;
        }
        return {
            run: toggleMark(type),
            active: (state: PmEditorState): boolean => isMarkActive(state, type),
            enable: (state: PmEditorState): boolean => documentIsNotEmpty(state) && state.selection.isTextSelection() && toggleMark(type)(state),
        };
    });
}
