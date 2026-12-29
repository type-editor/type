import { isCodeBlock, setBlockType } from '@type-editor/commands';
import type { PmEditorState } from '@type-editor/editor-types';
import type { NodeType } from '@type-editor/model';
import { isInNodeType } from '@type-editor/util';

import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { documentIsNotEmpty } from './util/document-is-not-empty';
import { isSelectionLengthInRange } from './util/is-len-in-range';
import { nodeTypeOf, schemaBoundItem } from './util/schema-bound-item';


/**
 * Menu item for the `heading` command.
 *
 * @param nodeType - Defaults to the `heading` node of the editor's schema.
 * @param codeBlockNodeType - Defaults to the `code_block` node of the editor's schema.
 */
export function headingItem(level: '1'|'2'|'3'|'4'|'5'|'6' = '1',
                            title = `Heading ${level}`,
                            nodeType?: NodeType,
                            codeBlockNodeType?: NodeType): MenuItem {
    return schemaBoundItem({ title, label: title, icon: icons[`h${level}`] }, (schema) => {
        const type: NodeType | undefined = nodeTypeOf(schema, 'heading', nodeType);
        if (!type) {
            return null;
        }
        return {
            run: setBlockType(type, {level}),
            enable: (state: PmEditorState): boolean => documentIsNotEmpty(state) && (isInNodeType(state, type) || (isSelectionLengthInRange(state) && !isCodeBlock(state, codeBlockNodeType) && setBlockType(type, {level})(state))),
            active: (state: PmEditorState): boolean => isInNodeType(state, type, {level}),
        };
    });
}


