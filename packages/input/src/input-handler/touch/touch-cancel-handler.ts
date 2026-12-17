import type {PmEditorView} from '@type-editor/editor-types';

/**
 * Handles touchcancel events, discarding the tracked touch.
 */
export function touchCancelHandler(view: PmEditorView, _event: TouchEvent): boolean {
    view.input.lastTouch = Date.now();
    view.input.activeTouch = null;
    return false;
}
