import type {PmNode} from '@type-editor/model';

/**
 * Forward-only cursor over the children of a node. Used to validate
 * decorations that are visited in ascending position order without
 * repeating a child lookup for each of them.
 */
export interface FragmentCursor {
    /**
     * Returns the child starting exactly at the given offset, or null if
     * there is none. Offsets must be requested in ascending order.
     */
    nodeAt(offset: number): PmNode | null;
}
