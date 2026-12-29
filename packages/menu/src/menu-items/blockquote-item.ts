import { toggleWrapIn } from '@type-editor/commands';
import type { PmEditorState } from '@type-editor/editor-types';
import type { NodeType } from '@type-editor/model';
import { isInNodeType } from '@type-editor/util';

import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { documentIsNotEmpty } from './util/document-is-not-empty';
import { isSelectionLengthInRange } from './util/is-len-in-range';
import { nodeTypeOf, schemaBoundItem } from './util/schema-bound-item';


/**
 * Menu item for the `blockquote` command.
 *
 * @param nodeType - Defaults to the `blockquote` node of the editor's schema.
 */
export function blockquoteItem(title = 'Blockquote', nodeType?: NodeType): MenuItem {
    return schemaBoundItem({ title, label: title, icon: icons.blockquote }, (schema) => {
        const type: NodeType | undefined = nodeTypeOf(schema, 'blockquote', nodeType);
        if (!type) {
            return null;
        }
        return {
            run: toggleWrapIn(type),
            enable: (state: PmEditorState): boolean => documentIsNotEmpty(state) && (isInNodeType(state, type) || isSelectionLengthInRange(state, 10000) && toggleWrapIn(type)(state)),
            active: (state: PmEditorState): boolean => isInNodeType(state, type),
        };
    });
}
