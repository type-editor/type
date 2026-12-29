import type {IconSpec} from '@type-editor/menu';

/**
 * A set of table editor-related icons, that can be used as the `icon` option to
 * `MenuItem`.
 *
 * Icons taken from https://remixicon.com/
 * Reduze size: https://www.svgviewer.dev
 */
export const icons: Record<string, IconSpec> = {
    table: {
        width: 24,
        height: 24,
        path: 'M3 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zm8 2v3H4V5zm-7 9v-4h7v4zm0 2h7v3H4zm9 0h7v3h-7zm7-2h-7v-4h7zm0-9v3h-7V5z',
    },
    table1: {
        width: 24,
        height: 24,
        path: 'M3 3h18v18H3z M5 5v14h14V5z M11 5h2v14h-2z M5 11h14v2H5z',
    },
};
