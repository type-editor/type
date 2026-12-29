import type { PmEditorView } from '@type-editor/editor-types';
import type { MarkType } from '@type-editor/model';
import { Plugin as PmPlugin, PluginKey } from '@type-editor/state';

import { insertFiles } from './insert-files';

/**
 * Creates a plugin that inserts files pasted from the OS (e.g. copied in the file explorer)
 * the same way the file upload dialog does: as file-marked thumbnails or links.
 *
 * Only pastes containing at least one non-image file are handled here; image-only
 * pastes are left to the image paste handler.
 *
 * @param fileType - The mark type used for file attachments
 * @returns A plugin handling pasted files
 */
export function createHandleFilePastePlugin(fileType: MarkType): PmPlugin {
    return new PmPlugin({
        key: new PluginKey('handleFilePaste'),
        props: {
            handleDOMEvents: {
                paste: (view: PmEditorView, event: ClipboardEvent): boolean => {
                    const files: Array<File> = [...(event.clipboardData?.files ?? [])];
                    if (!files.some((file: File): boolean => !file.type.startsWith('image/'))) {
                        return false;
                    }

                    event.preventDefault();
                    void insertFiles(files, view, fileType);
                    return true;
                },
            },
        },
    });
}
