import type {PmViewDesc} from '@type-editor/editor-types';

/**
 * Checks if a DOM element is the DOM or content DOM of a ViewDesc that
 * represents a document node (of any kind, not only blocks).
 *
 * @param dom - The DOM node to check
 * @returns True if the node belongs to a node view desc
 */
export function hasNodeDesc(dom: Node): boolean {
    let desc: PmViewDesc | undefined;
    for (let cur: Node | null = dom; cur; cur = cur.parentNode) {
        desc = cur.pmViewDesc;
        if (desc) {
            break;
        }
    }

    return !!desc?.node && (desc.dom === dom || desc.contentDOM === dom);
}
