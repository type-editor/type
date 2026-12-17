import type {PmEditorView} from '@type-editor/editor-types';

import {BACKSPACE_KEY_CODE, ENTER_KEY_CODE} from '../key-codes';
import {keyEvent} from './key-event';

/**
 * Dispatches a (possibly synthetic) key event to the `handleKeyDown` props.
 * Each physical key press is dispatched at most once, and nothing is
 * dispatched while a composition is active.
 *
 * @param view - The editor view
 * @param event - The key event, or the name of a key to synthesize an event for
 * @returns True if a handler handled the key
 */
export function dispatchKey(view: PmEditorView, event: KeyboardEvent | 'Backspace' | 'Enter'): boolean {
    const {input} = view;
    if (input.lastKeyDispatched || view.composing) {
        return false;
    }
    input.lastKeyDispatched = true;

    const keyboardEvent: KeyboardEvent = typeof event === 'string'
        ? keyEvent(event === 'Backspace' ? BACKSPACE_KEY_CODE : ENTER_KEY_CODE, event)
        : event;
    return !!view.someProp('handleKeyDown', callbackFunc => callbackFunc(view, keyboardEvent));
}
