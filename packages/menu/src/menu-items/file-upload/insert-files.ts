import type { PmEditorState, PmEditorView, PmTransaction } from '@type-editor/editor-types';
import type { Attrs, Mark, MarkType, NodeType, PmNode } from '@type-editor/model';

import { ThumbnailGenerator } from './ThumbnailGenerator';

/**
 * Represents a generated thumbnail preview for a file.
 */
interface ThumbnailPreview {
    /** Data URL or blob URL of the thumbnail image */
    src: string;
    /** Width of the thumbnail in pixels */
    width: number;
    /** Height of the thumbnail in pixels */
    height: number;
}


/**
 * Creates the file attributes object from a File.
 *
 * @param file - The file to create attributes from.
 * @returns The file attributes for the mark.
 */
export function createFileAttrs(file: File): Attrs {
    return {
        href: URL.createObjectURL(file),
        previewImage: null,
        name: file.name,
        size: file.size,
        lastModified: String(file.lastModified),
        type: file.type,
    };
}

/**
 * Inserts a file as an image node with a thumbnail preview.
 *
 * @param editorView - The editor view to insert the image into.
 * @param fileType - The mark type for file links.
 * @param fileAttrs - The file attributes for the mark.
 * @param previewImage - The generated thumbnail preview.
 * @param fileName - The original filename for alt text.
 */
function insertFileAsImage(
    editorView: PmEditorView,
    fileType: MarkType,
    fileAttrs: Attrs,
    previewImage: ThumbnailPreview,
    fileName: string
): void {
    const imageAttrs: Attrs = {
        src: previewImage.src,
        alt: fileName || 'File preview',
        title: fileName,
        width: String(previewImage.width),
        height: String(previewImage.height),
        cssClass: 'thumbnail',
        size: 50
    };

    const imgType: NodeType = editorView.state.schema.nodes.image;
    const fileMark: Mark = fileType.create(fileAttrs);
    const imgNode: PmNode = imgType.createAndFill(imageAttrs, null, [fileMark]);

    if (imgNode) {
        const transaction: PmTransaction = editorView.state.transaction;
        // Pass false to inheritMarks to preserve the marks we explicitly set on the node
        transaction.replaceSelectionWith(imgNode, false);
        editorView.dispatch(transaction);
    }
}

/**
 * Inserts a file as a text node with the file mark applied.
 *
 * @param editorView - The editor view to insert the text into.
 * @param fileType - The mark type for file links.
 * @param fileAttrs - The file attributes for the mark.
 * @param fileName - The text to display for the link.
 */
function insertFileAsText(
    editorView: PmEditorView,
    fileType: MarkType,
    fileAttrs: Attrs,
    fileName: string
): void {
    const transaction: PmTransaction = editorView.state.transaction;
    const { from } = editorView.state.selection;

    const textNode: PmNode = editorView.state.schema.text(fileName || 'file', [fileType.create(fileAttrs)]);
    transaction.insert(from, textNode);
    editorView.dispatch(transaction);
}

/**
 * Applies the file mark to the currently selected text range.
 *
 * @param editorView - The editor view containing the selection.
 * @param fileType - The mark type for file links.
 * @param fileAttrs - The file attributes for the mark.
 */
function applyFileMarkToSelection(
    editorView: PmEditorView,
    fileType: MarkType,
    fileAttrs: Attrs
): void {
    const state: PmEditorState = editorView.state;
    const transaction: PmTransaction = state.transaction;
    const { from, to } = state.selection;

    transaction.addMark(from, to, fileType.create(fileAttrs));
    editorView.dispatch(transaction);
}

/**
 * Inserts file links into the editor at the current selection.
 *
 * For empty selections:
 * - Generates a thumbnail preview if possible (for images and PDFs)
 * - Inserts an image node with the file mark if a preview is available
 * - Otherwise, inserts a text node with the filename and file mark
 *
 * For non-empty selections:
 * - Applies the file mark to the selected text range
 *
 * @param files - Array of File objects or FileList to insert.
 * @param editorView - The editor view to insert file links into.
 * @param fileType - The mark type for file links.
 */
export async function insertFiles(
    files: Array<File> | FileList,
    editorView: PmEditorView,
    fileType: MarkType
): Promise<void> {
    const thumbnailGenerator = new ThumbnailGenerator();

    for (const file of files) {
        const fileAttrs = createFileAttrs(file);

        if (editorView.state.selection.empty) {
            // Generate a thumbnail for the file if possible (e.g., for images and PDFs)
            const previewImage: ThumbnailPreview | null = await thumbnailGenerator.generateThumbnail(file);

            if (previewImage) {
                insertFileAsImage(editorView, fileType, fileAttrs, previewImage, file.name);
            } else {
                insertFileAsText(editorView, fileType, fileAttrs, file.name);
            }
        } else {
            applyFileMarkToSelection(editorView, fileType, fileAttrs);
        }

        editorView.focus();
    }
}
