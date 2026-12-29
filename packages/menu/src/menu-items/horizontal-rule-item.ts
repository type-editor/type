import { isCodeBlock } from '@type-editor/commands';
import type { DispatchFunction, PmEditorState } from '@type-editor/editor-types';
import type { NodeType, ResolvedPos } from '@type-editor/model';
import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { nodeTypeOf, schemaBoundItem } from './util/schema-bound-item';


/**
 * Menu item for the `horizontal rule` command.
 *
 * @param nodeType - Defaults to the `horizontal_rule` node of the editor's schema.
 * @param codeBlockNodeType - Defaults to the `code_block` node of the editor's schema.
 */
export function horizontalRuleItem(title = 'Horizontal Rule',
                                   nodeType?: NodeType,
                                   codeBlockNodeType?: NodeType): MenuItem {
    return schemaBoundItem({ title, label: title, icon: icons.horizontalRule }, (schema) => {
        const type: NodeType | undefined = nodeTypeOf(schema, 'horizontal_rule', nodeType);
        if (!type) {
            return null;
        }
        return {
            run: (state: PmEditorState, dispatch: DispatchFunction): boolean => {
                dispatch(state.transaction.replaceSelectionWith(type.create()));
                return true;
            },
            enable: (state: PmEditorState): boolean => canInsert(state, type, codeBlockNodeType),
        };
    });
}

function canInsert(state: PmEditorState, nodeType: NodeType, codeBlockType?: NodeType): boolean {
    const $from: ResolvedPos = state.selection.$from;

    if(!$from.parent.type.spec.content.includes('inline')) {
        return false;
    }

    if(isCodeBlock(state, codeBlockType)) {
        return false;
    }

    for (let d = $from.depth; d >= 0; d--) {
        const index: number = $from.index(d);
        if ($from.node(d).canReplaceWith(index, index, nodeType)) {
            return true;
        }
    }
    return false;
}


