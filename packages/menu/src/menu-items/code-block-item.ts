import { toggleBlockType } from '@type-editor/commands';
import type { PmEditorState } from '@type-editor/editor-types';
import type { NodeType } from '@type-editor/model';
import { isInNodeType } from '@type-editor/util';

import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { documentIsNotEmpty } from './util/document-is-not-empty';
import { isSelectionLengthInRange } from './util/is-len-in-range';
import { nodeTypeOf, schemaBoundItem } from './util/schema-bound-item';

/**
 * Menu item for the `code block` command.
 *
 * @param nodeType - Defaults to the `code_block` node of the editor's schema.
 * @param unwrapNodeType - Defaults to the `paragraph` node of the editor's schema.
 */
export function codeBlockItem(title = 'Code Block',
                              nodeType?: NodeType,
                              unwrapNodeType?: NodeType): MenuItem {
    return schemaBoundItem({ title, label: title, icon: icons.codeBlock }, (schema) => {
        const type: NodeType | undefined = nodeTypeOf(schema, 'code_block', nodeType);
        const unwrapType: NodeType | undefined = nodeTypeOf(schema, 'paragraph', unwrapNodeType);
        if (!type || !unwrapType) {
            return null;
        }
        return {
            run: toggleBlockType(type, unwrapType),
            enable: (state: PmEditorState): boolean => documentIsNotEmpty(state) && (isInNodeType(state, type) || (isSelectionLengthInRange(state, 10000) && toggleBlockType(type, unwrapType)(state))),
            active: (state: PmEditorState): boolean => isInNodeType(state, type),
        };
    });
}
