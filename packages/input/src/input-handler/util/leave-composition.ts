import type {PmEditorView} from '@type-editor/editor-types';

import {COMPOSITION_END_SCHEDULE_DELAY} from '../compositon-constants';
import {scheduleComposeEnd} from '../keyboard/util/schedule-compose-end';
import {endComposition} from './end-composition';

/**
 * Marks the current composition as ended and processes or schedules the
 * handling of any pending DOM changes.
 *
 * @param view - The editor view
 * @param sync - If true, end the composition immediately instead of after a short delay
 */
export function leaveComposition(view: PmEditorView, sync = false): void {
    view.input.composing = false;
    view.input.compositionEndedAt = Date.now();
    view.input.compositionPendingChanges = view.domObserver.pendingRecords().length ? view.input.compositionID : 0;
    view.input.compositionNode = null;
    if (view.input.compositionPendingChanges) {
        void Promise.resolve().then((): void => {
            view.domObserver.flush();
        });
    }
    view.input.compositionID++;

    if (sync) {
        endComposition(view);
    } else {
        scheduleComposeEnd(view, COMPOSITION_END_SCHEDULE_DELAY);
    }
}
