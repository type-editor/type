import type {FragmentCursor} from '@type-editor/editor-types';
import type {Fragment, Node} from '@type-editor/model';

/**
 * Forward-only cursor over the children of a fragment.
 */
export class DefaultFragmentCursor implements FragmentCursor {

    private index = 0;
    private off = 0;

    constructor(private readonly frag: Fragment) {}

    public nodeAt(offset: number): Node | null {
        while (this.off <= offset && this.index < this.frag.childCount) {
            const next: Node = this.frag.child(this.index);
            if (this.off === offset) {
                return next;
            }
            this.off += next.nodeSize;
            this.index++;
        }
        return null;
    }
}
