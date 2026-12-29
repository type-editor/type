import { lift, setBlockType } from '@type-editor/commands';
import type { DispatchFunction, PmEditorState } from '@type-editor/editor-types';
import type { NodeType } from '@type-editor/model';
import { wrapInList } from '@type-editor/schema';
import { isInNodeType } from '@type-editor/util';

import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { documentIsNotEmpty } from './util/document-is-not-empty';
import { nodeTypeOf, schemaBoundItem } from './util/schema-bound-item';


/**
 * Menu item for the `paragraph` command.
 *
 * @param nodeType - Defaults to the `paragraph` node of the editor's schema.
 * @param ulNodeType - Defaults to the `bullet_list` node of the editor's schema.
 * @param olNodeType - Defaults to the `ordered_list` node of the editor's schema.
 */
export function paragraphItem(title = 'Normal',
                              nodeType?: NodeType,
                              ulNodeType?: NodeType,
                              olNodeType?: NodeType): MenuItem {
    return schemaBoundItem({ title, label: title, icon: icons.paragraph }, (schema) => {
        const type: NodeType | undefined = nodeTypeOf(schema, 'paragraph', nodeType);
        const ul: NodeType | undefined = nodeTypeOf(schema, 'bullet_list', ulNodeType);
        const ol: NodeType | undefined = nodeTypeOf(schema, 'ordered_list', olNodeType);
        if (!type || !ul || !ol) {
            return null;
        }
        return {
            run: (state: PmEditorState, dispatch: DispatchFunction) => applyParagraphOrUnwrap(state, dispatch, type, ul, ol),
            enable: (state: PmEditorState): boolean => documentIsNotEmpty(state) && (state.selection.$from.parent.isBlock || setBlockType(type)(state)),
            active: (state: PmEditorState): boolean => isInNodeType(state, type),
        };
    });
}

function applyParagraphOrUnwrap(state: PmEditorState,
                                dispatch: DispatchFunction,
                                nodeType: NodeType,
                                ulNodeType: NodeType,
                                olNodeType: NodeType): boolean {
    if (setBlockType(nodeType)(state, dispatch)) {
        return true;
    }
    if (lift(state, dispatch)) {
        return true;
    }
    if (wrapInList(ulNodeType, null, true)(state, dispatch)) {
        return true;
    }
    return wrapInList(olNodeType, null, true)(state, dispatch) || false;


}


