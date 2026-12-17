import type { PmNode } from '@type-editor/model';

export interface PmMouseDown {

    /**
     * Information about a node that this mouse press may start dragging,
     * `true` if the press is inside the current selection (and may start
     * dragging it), or `false` when no drag is possible.
     */
    readonly mightDrag: { node: PmNode; elt: Element | undefined; pos: number; addAttr: boolean } | boolean;

    /**
     * Cleans up the mouse down state, removing event listeners and
     * restoring DOM attributes that were modified for dragging.
     */
    done(): void;
}
