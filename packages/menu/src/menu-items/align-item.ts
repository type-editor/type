import { isCodeBlock, setAttribute } from '@type-editor/commands';
import type { PmEditorState } from '@type-editor/editor-types';
import { type NodeType } from '@type-editor/model';
import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { isNodeActive } from './util/is-node-active';
import { documentIsNotEmpty } from './util/document-is-not-empty';
import { nodeTypeOf, schemaBoundItem } from './util/schema-bound-item';


/**
 * Menu item for the `align` command.
 *
 * Node types default to the matching nodes of the editor's schema.
 */
export function alignItem(align: 'left' | 'right' | 'center' | 'justify' = 'left',
                          title = align,
                          codeBlockNodeType?: NodeType,
                          paragraphType?: NodeType,
                          figureType?: NodeType,
                          ulNodeType?: NodeType,
                          olNodeType?: NodeType): MenuItem {
    return schemaBoundItem({
        title: capitalizeFirstLetter(title),
        label: capitalizeFirstLetter(title),
        icon: icons[`align${capitalizeFirstLetter(align)}`],
    }, (schema) => {
        const paragraph: NodeType | undefined = nodeTypeOf(schema, 'paragraph', paragraphType);
        const figure: NodeType | undefined = nodeTypeOf(schema, 'figure', figureType);
        const ul: NodeType | undefined = nodeTypeOf(schema, 'bullet_list', ulNodeType);
        const ol: NodeType | undefined = nodeTypeOf(schema, 'ordered_list', olNodeType);
        if (!paragraph || !ul || !ol) {
            return null;
        }
        return {
            run: setAttribute('align', align, ul, ol),
            enable: (state: PmEditorState): boolean => documentIsNotEmpty(state) && !isCodeBlock(state, codeBlockNodeType),
            active: (state: PmEditorState): boolean => isNodeActive(state, null, {align}, align === 'left', ...[paragraph, figure, ul, ol].filter(Boolean)),
        };
    });
}


function capitalizeFirstLetter(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
}


