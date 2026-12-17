import { NodeType } from '@type-editor/model';

/**
 * Checks whether a node type is one of the given list item types.
 *
 * @param itemType - A single list item type or an array of types
 * @param type - The node type to check
 * @returns True if `type` is (one of) the list item type(s)
 */
export function isListItemType(itemType: NodeType | ReadonlyArray<NodeType>, type: NodeType): boolean {
    return itemType instanceof NodeType ? type === itemType : itemType.includes(type);
}
