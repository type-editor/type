import type { PmEditorState, PmEditorView } from '@type-editor/editor-types';
import { MenuItem } from '@type-editor/menu';

import { canInsertTable, insertTable } from '../commands/insert-table';
import { icons } from './icons/icons';
import { TableSizePicker } from './table-size-picker';

/**
 * Menu item that opens a popup where the size of a new table can be chosen
 * by hovering (or using the arrow keys) before it is inserted.
 *
 * @param title - The label/title of the menu item.
 */
/** Lets the drop-down close itself, as it does for any click outside of it. */
function closeDropdown(): void {
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
}

export interface PickerAnchor {
    /** Rect of the menu containing the item (the item itself if it is not inside a drop-down). */
    menu: DOMRect;
    item: DOMRect;
}

/**
 * The drop-down closes on click before the item's command runs, which makes the item's
 * rect empty by then. So the rects are recorded in a capturing listener while still visible.
 */
function trackClickedItem(view: PmEditorView, getTitle: () => string,
                          onItemPointerDown: () => void): { last: PickerAnchor | null } {
    const tracker: { last: PickerAnchor | null } = { last: null };
    const doc: Document = view.dom.ownerDocument;
    const findItem = (event: Event): Element | null => {
        const item = (event.target as Element | null)?.closest?.('[title], [aria-label]');
        const title: string = getTitle();
        return item && (item.getAttribute('title') === title || item.getAttribute('aria-label') === title) ? item : null;
    };

    doc.addEventListener('pointerdown', (event: Event): void => {
        if (findItem(event)) {
            onItemPointerDown();
        }
    }, true);

    doc.addEventListener('click', (event: Event): void => {
        const item: Element | null = findItem(event);
        if (item) {
            const menu: Element = item.closest('.ProseMirror-menu-dropdown-menu') ?? item;
            tracker.last = { menu: menu.getBoundingClientRect(), item: item.getBoundingClientRect() };
        }
    }, true);

    // Keeps the drop-down (which closes on window clicks) open while the picker is shown.
    doc.addEventListener('click', (event: Event): void => {
        if (findItem(event)) {
            event.stopPropagation();
        }
    });
    return tracker;
}

export function insertTableItem(title = 'Insert table'): MenuItem {
    let picker: TableSizePicker | null = null;
    // The picker closes on the pointerdown preceding the click, so remember whether it was open.
    let wasOpen = false;
    let tracker: { last: PickerAnchor | null } | null = null;

    return new MenuItem({
        title,
        label: title,
        icon: icons.table,
        select: (state: PmEditorState): boolean => canInsertTable(state),
        render: (view: PmEditorView): null => {
            tracker ??= trackClickedItem(view, () => title, () => { wasOpen = picker?.isOpen ?? false; });
            return null;
        },
        run: (state: PmEditorState, _dispatch, view: PmEditorView): boolean => {
            picker?.close();
            if (wasOpen) {
                // Clicking the item again toggles the picker off.
                wasOpen = false;
                picker = null;
                closeDropdown();
                return true;
            }
            const fallback: DOMRect = view.dom.getBoundingClientRect();
            const anchor: PickerAnchor = tracker?.last ?? { menu: fallback, item: fallback };

            picker = new TableSizePicker(view, anchor, (columns: number, rows: number): void => {
                picker = null;
                insertTable(columns, rows)(view.state, view.dispatch.bind(view), view);
            }, closeDropdown);
            return true;
        },
    });
}
