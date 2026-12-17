import type {PmEditorView} from '@type-editor/editor-types';

import {forceDOMFlush} from '../util/force-dom-flush';
import {setSelectionOrigin} from '../util/set-selection-origin';

/**
 * Handles touchstart events, ending composition and tracking the touch so
 * a following mousedown can be recognized as a tap.
 */
export function touchStartHandler(view: PmEditorView, event: TouchEvent): boolean {
    view.input.lastTouch = Date.now();
    forceDOMFlush(view);
    setSelectionOrigin(view, 'pointer');
    view.input.activeTouch = event.touches.length === 1
        ? {start: Date.now(), left: event.touches[0].clientX, top: event.touches[0].clientY}
        : null;
    return false;
}
