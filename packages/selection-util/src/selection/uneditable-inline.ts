import {Direction} from '@type-editor/commons';
import type {PmEditorView} from '@type-editor/editor-types';
import type {Mark, PmNode, ResolvedPos} from '@type-editor/model';

function isUneditableElement(dom: Node): boolean {
    return dom.nodeType === 1 && (dom as HTMLElement).getAttribute('contenteditable') === 'false';
}

/**
 * Finds the document range of an inline `contenteditable="false"` element
 * (e.g. a mark rendered with that attribute) that contains the text next to
 * the given position in the given direction.
 *
 * @param view - The EditorView instance
 * @param pos - The document position
 * @param direction - Direction to look in
 * @returns The range of the element, or null if the adjacent text is editable
 */
export function findUneditableInlineRange(view: PmEditorView,
                                          pos: number,
                                          direction: Direction): { from: number, to: number } | null {
    const $pos: ResolvedPos = view.state.doc.resolve(pos);
    const adjacent: PmNode = direction === Direction.Backward ? $pos.nodeBefore : $pos.nodeAfter;
    if (!adjacent?.isText) {
        return null;
    }

    const {node: domNode} = view.domAtPos(pos, direction === Direction.Backward ? -1 : 1);
    let element: Node | null = domNode;
    while (element && element !== view.dom && !isUneditableElement(element)) {
        element = element.parentNode;
    }
    if (!element || element === view.dom) {
        return null;
    }

    return {
        from: view.posAtDOM(element, 0),
        to: view.posAtDOM(element, element.childNodes.length),
    };
}

/**
 * When the position is directly before or after an inline `contenteditable="false"`
 * element, returns the marks that text inserted there should get so that it does not
 * become part of that element: the marks of the editable neighbour on the other side.
 *
 * @param view - The EditorView instance
 * @param pos - The (cursor) position where text is inserted
 * @returns The marks to use, or null if the position isn't next to such an element
 */
export function marksOutsideUneditableInline(view: PmEditorView, pos: number): ReadonlyArray<Mark> | null {
    const $pos: ResolvedPos = view.state.doc.resolve(pos);

    const before = findUneditableInlineRange(view, pos, Direction.Backward);
    if (before?.to === pos) {
        const after: PmNode = $pos.nodeAfter;
        return after?.isText && !findUneditableInlineRange(view, pos, Direction.Forward) ? after.marks : [];
    }

    const after = findUneditableInlineRange(view, pos, Direction.Forward);
    if (after?.from === pos) {
        const prior: PmNode = $pos.nodeBefore;
        return prior?.isText ? prior.marks : [];
    }

    return null;
}
