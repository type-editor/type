import type { PmEditorState } from '@type-editor/editor-types';
import type { NodeType } from '@type-editor/model';
import { isInNodeType } from '@type-editor/util';


/**
 * Checks if the current selection is within a code block.
 *
 * @param state - The current editor state
 * @param codeNodeType - Defaults to the `code_block` node of the state's schema
 * @returns `true` if the selection's parent node is a code block, `false` otherwise
 */
export function isCodeBlock(state: PmEditorState,
                            codeNodeType: NodeType | undefined = state.schema.nodes.code_block) : boolean {
    return !!codeNodeType && isInNodeType(state, codeNodeType);
}
