import type {PmEditorView} from '@type-editor/editor-types';

/**
 * Clears composition state and marks affected DOM nodes as dirty so they
 * will be re-rendered.
 * @param view - The editor view
 */
export function clearComposition(view: PmEditorView): void {
    if (view.composing) {
        view.input.composing = false;
        view.input.compositionEndedAt = Date.now();
    }

    while (view.input.compositionNodes.length > 0) {
        view.input.compositionNodes.pop().markParentsDirty();
    }
}
