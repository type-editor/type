import {isLetter} from './is-letter';
import type {Segment} from './segment';


/**
 * Checks if there's a word boundary between two changes.
 *
 * A boundary exists if the text between the changes contains a non-letter,
 * if either change touches a non-letter on its outer side, or (when segments
 * are available) if the segmenter places a word break between them.
 *
 * @param text - The text to analyze.
 * @param textStart - The offset where the analyzed text starts in the document.
 * @param last - The end of the earlier change (document position, `toB`).
 * @param lastIsInsertionOnly - True if the earlier change deletes nothing from B (`fromB == toB`).
 * @param next - The start of the later change (document position, `fromB`).
 * @param nextIsEmpty - True if the later change is empty in B (`fromB == toB`).
 * @param segments - Optional word segments of `text`.
 * @returns True if a word boundary is found, false otherwise.
 */
export function hasWordBoundary(text: string,
                                textStart: number,
                                last: number,
                                lastIsInsertionOnly: boolean,
                                next: number,
                                nextIsEmpty: boolean,
                                segments: Array<Segment> | undefined): boolean {
    let startIdx: number = last - textStart;
    let endIdx: number = next - textStart;

    for (let j = startIdx; j < endIdx; j++) {
        if (!isLetter(text.charCodeAt(j))) {
            return true;
        }
    }

    if (lastIsInsertionOnly) {
        startIdx++;
    } else if (startIdx > 0 && !isLetter(text.charCodeAt(startIdx - 1))) {
        return true;
    }

    if (!nextIsEmpty) {
        endIdx--;
    } else if (endIdx < text.length && !isLetter(text.charCodeAt(endIdx))) {
        return true;
    }

    if (segments && startIdx <= endIdx) {
        for (const {index} of segments) {
            if (index > endIdx) {
                break;
            }
            if (index >= startIdx) {
                return true;
            }
        }
    }

    return false;
}
