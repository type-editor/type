import type {PmTransaction, SelectionBookmark} from '@type-editor/editor-types';

import type {Branch} from '../state/Branch';


/**
 * Represents the state of a history event during undo/redo operations.
 */
export interface HistoryEventState {
    /** The remaining branch after popping the event */
    remaining: Branch;
    /** The transaction containing the event steps */
    transform: PmTransaction;
    /** The selection bookmark to restore */
    selection: SelectionBookmark;
}
