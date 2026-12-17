import type {PmEditorView} from '@type-editor/editor-types';

import {leaveComposition} from '../util/leave-composition';

/**
 * Handles compositionend events from IME input. Marks the composition as ended
 * and schedules processing of any pending DOM changes.
 */
export function compositionEndHandler(view: PmEditorView, _event: Event): boolean {
    if (view.composing) {
        leaveComposition(view);
    }
    return false;
}
