import type {PmEditorView} from '@type-editor/editor-types';

/**
 * Handles touchend events, tracking touch timing for gesture detection.
 */
export function touchEndHandler(view: PmEditorView, _event: TouchEvent): boolean {
    view.input.lastTouch = Date.now();
    return false;
}
