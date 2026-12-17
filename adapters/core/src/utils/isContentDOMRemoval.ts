import type {ViewMutationRecord} from '@type-editor/editor-types';

/**
 * Checks whether the mutation removed `contentDOM` from its parent element.
 *
 * The browser's native editing can cause this: when the selection covers all
 * of the contentDOM's text and the user types, Chrome and Safari delete the
 * whole contentDOM element and insert the typed text into its parent.
 * The editor must see such a mutation, otherwise the view and the document
 * state diverge silently.
 *
 * @param mutation - The observed DOM mutation.
 * @param contentDOM - The content DOM element of the node or mark view.
 * @returns `true` if the mutation removed `contentDOM`.
 */
export function isContentDOMRemoval(mutation: ViewMutationRecord, contentDOM: HTMLElement): boolean {
    if (mutation.type !== 'childList') {
        return false;
    }

    for (const removedNode of Array.from(mutation.removedNodes)) {
        if (removedNode === contentDOM) {
            return true;
        }
    }

    return false;
}
