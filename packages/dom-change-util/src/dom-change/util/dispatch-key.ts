import {BACKSPACE_KEY_CODE, ENTER_KEY_CODE} from '@type-editor/commons';
import type {PmEditorView} from '@type-editor/editor-types';

import {keyEvent} from './key-event';

/**
 * Dispatches a synthetic key event to the `handleKeyDown` props. Each physical
 * key press is dispatched at most once, and nothing is dispatched while a
 * composition is active.
 *
 * @param view - The editor view
 * @param key - The key to synthesize an event for
 * @returns True if a handler handled the key
 */
export function dispatchKey(view: PmEditorView, key: 'Backspace' | 'Enter'): boolean {
    const {input} = view;
    if (input.lastKeyDispatched || view.composing) {
        return false;
    }
    input.lastKeyDispatched = true;

    const keyboardEvent: KeyboardEvent = keyEvent(key === 'Backspace' ? BACKSPACE_KEY_CODE : ENTER_KEY_CODE, key);
    return !!view.someProp('handleKeyDown', callbackFunc => callbackFunc(view, keyboardEvent));
}
