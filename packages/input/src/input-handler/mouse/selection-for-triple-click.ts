import type {PmSelection} from '@type-editor/editor-types';
import type {PmNode, ResolvedPos} from '@type-editor/model';
import {Selection, SelectionFactory} from '@type-editor/state';

/**
 * Computes the selection for a triple click: the content of the nearest
 * textblock, or (when `selectNodes` is true) the nearest selectable node.
 *
 * @param doc - The document
 * @param inside - The position of the node that was clicked in, or -1
 * @param selectNodes - Whether a node selection is an acceptable result
 * @returns The selection, or null when there is nothing to select
 */
export function selectionForTripleClick(doc: PmNode, inside: number, selectNodes: boolean): PmSelection | null {
    if (inside === -1) {
        return doc.inlineContent ? SelectionFactory.createTextSelection(doc, 0, doc.content.size) : null;
    }

    const $pos: ResolvedPos = doc.resolve(inside);
    for (let i = $pos.depth + 1; i > 0; i--) {
        const node: PmNode = i > $pos.depth ? $pos.nodeAfter : $pos.node(i);
        const nodePos: number = $pos.before(i);

        if (node.inlineContent) {
            return SelectionFactory.createTextSelection(doc, nodePos + 1, nodePos + 1 + node.content.size);
        } else if (selectNodes && Selection.isNodeSelectable(node)) {
            return SelectionFactory.createNodeSelection(doc, nodePos);
        }
    }
    return null;
}
