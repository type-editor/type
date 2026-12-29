import type { PmEditorView } from '@type-editor/editor-types';
import { Fragment, type PmNode, Slice } from '@type-editor/model';
import { Plugin as PmPlugin, PluginKey } from '@type-editor/state';

import { PLUGIN_KEYS } from './PluginKeys';

/**
 * Creates a plugin to handle paste events for images with special handling
 * for the textaround attribute.
 *
 * @returns A ProseMirror plugin that processes pasted image nodes
 */
export function createHandlePastePlugin(): PmPlugin {
    return new PmPlugin({
        key: new PluginKey(PLUGIN_KEYS.PASTE),
        props: {
            handleDOMEvents: {
                // Files copied from the OS file explorer are only exposed via clipboardData.files
                paste: (view: PmEditorView, event: ClipboardEvent): boolean => {
                    const allFiles: Array<File> = [...(event.clipboardData?.files ?? [])];
                    const files: Array<File> = allFiles.filter((file: File): boolean => file.type.startsWith('image/'));
                    // Pastes containing other files are handled by the file upload paste handler
                    if (files.length === 0 || files.length !== allFiles.length) {
                        return false;
                    }

                    const nodes: Array<PmNode> = files
                        .map((file: File): PmNode | null => view.state.schema.nodes.image.createAndFill({
                            src: URL.createObjectURL(file),
                            title: '',
                            alt: '',
                        }))
                        .filter((node: PmNode | null): node is PmNode => node !== null);
                    if (nodes.length === 0) {
                        return false;
                    }

                    event.preventDefault();
                    view.dispatch(
                        view.state.transaction
                            .replaceSelection(new Slice(Fragment.from(nodes), 0, 0))
                            .scrollIntoView()
                            .setMeta('paste', true)
                            .setMeta('uiEvent', 'paste')
                    );
                    return true;
                },
            },
            handlePaste: (view: PmEditorView, _event: ClipboardEvent, slice: Slice): boolean => {
                if (slice === Slice.empty || !slice.content.firstChild) {
                    return false;
                }

                // Special handling for single image node with textaround attribute
                const firstChild: PmNode = slice.content.firstChild;
                const isImage: boolean = slice.content.childCount === 1 && firstChild.type === view.state.schema.nodes.image;

                if (isImage && firstChild.attrs.textaround) {
                    // Reset textaround attribute on paste to prevent layout issues
                    // Attrs are readonly but we need to mutate them here for paste handling
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access
                    (firstChild.attrs as any).textaround = false;
                }

                return false;
            },
        },
    });
}
