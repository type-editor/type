import type {PmSelection} from '@type-editor/editor-types';
import type {PmNode, ResolvedPos} from '@type-editor/model';
import {SelectionFactory} from '@type-editor/state';

const MAX_CONTEXT_LENGTH = 50;

let wordRE = /[\w_\u00a1-\uffff]+/g;
try {
    wordRE = new RegExp('[\\p{L}\\p{N}_]+', 'gu');
} catch {
    // Unicode property escapes aren't supported, stick with the fallback expression
}

interface WordSegment {
    index: number;
    segment: string;
    isWordLike: boolean;
}

/**
 * Finds the word around the given position in an inline-content node and
 * returns a text selection covering it. When the position isn't inside a
 * word, the surrounding run of non-space (or space) characters is selected.
 *
 * @param doc - The document
 * @param pos - The position to find the word at
 * @returns A text selection, or null when the position isn't in inline content
 */
export function getWordAt(doc: PmNode, pos: number): PmSelection | null {
    const $pos: ResolvedPos = doc.resolve(pos);
    const parent: PmNode = $pos.node();
    if (!parent.inlineContent) {
        return null;
    }

    let context = '';
    let from = pos;
    let to = pos;

    for (let i = $pos.indexAfter(), sawNonWS = false; i > 0; i--) {
        const prev: PmNode = parent.child(i - 1);
        if (!prev.text) {
            break;
        }
        const end: number = from === pos ? pos - $pos.posAtIndex(i - 1) : prev.text.length;
        let start = end;
        for (; start > 0; start--) {
            if (/\S/.test(prev.text[start - 1])) {
                sawNonWS = true;
            } else if (sawNonWS) {
                break;
            }
        }
        context = prev.text.slice(start, end) + context;
        from -= end - start;
        if (start || from < pos - MAX_CONTEXT_LENGTH) {
            break;
        }
    }

    for (let i = $pos.index(), sawNonWS = false; i < parent.childCount; i++) {
        const next: PmNode = parent.child(i);
        if (!next.text) {
            break;
        }
        const start: number = to === pos ? pos - $pos.posAtIndex(i) : 0;
        let end = start;
        for (; end < next.text.length; end++) {
            if (/\S/.test(next.text[end])) {
                sawNonWS = true;
            } else if (sawNonWS) {
                break;
            }
        }
        context += next.text.slice(start, end);
        to += end - start;
        if (end < next.text.length || to > pos + MAX_CONTEXT_LENGTH) {
            break;
        }
    }

    let lastBefore = from;
    let firstAfter = to;
    const word = findWord(context, from, (start, end) => {
        if (end < pos) {
            lastBefore = end;
        } else if (start > pos) {
            firstAfter = start;
            return false;
        } else {
            return true;
        }
        return undefined;
    });
    if (word) {
        return SelectionFactory.createTextSelection(doc, word.start, word.end);
    }

    const before: string = context.slice(lastBefore - from, pos - from);
    const after: string = context.slice(pos - from, firstAfter - from);
    const nonSpaceBefore: number = /\S*$/.exec(before)[0].length;
    const nonSpaceAfter: number = /^\S*/.exec(after)[0].length;
    if (nonSpaceBefore || nonSpaceAfter) {
        return SelectionFactory.createTextSelection(doc, pos - nonSpaceBefore, pos + nonSpaceAfter);
    }
    const spaceBefore: number = /\s*$/.exec(before)[0].length;
    const spaceAfter: number = /^\s*/.exec(after)[0].length;
    return SelectionFactory.createTextSelection(doc, pos - spaceBefore, pos + spaceAfter);
}

/**
 * Walks over the words in `context` (starting at document position `from`),
 * calling `visit` with the document range of each. `visit` returns `true` when
 * the word contains the target position, `false` to stop the scan (the target
 * lies before this word), or `undefined` to continue.
 *
 * @returns The range of the word containing the position, if any
 */
function findWord(context: string,
                  from: number,
                  visit: (start: number, end: number) => boolean | undefined): { start: number, end: number } | null {
    const Segmenter = (Intl as unknown as { Segmenter?: new (locale: undefined, opts: object) => { segment(text: string): Iterable<WordSegment> } }).Segmenter;

    if (Segmenter) {
        for (const segment of new Segmenter(undefined, {granularity: 'word'}).segment(context)) {
            if (segment.isWordLike) {
                const start: number = segment.index + from;
                const end: number = start + segment.segment.length;
                const result: boolean | undefined = visit(start, end);
                if (result) {
                    return {start, end};
                }
                if (result === false) {
                    break;
                }
            }
        }
    } else {
        wordRE.lastIndex = 0;
        for (let m: RegExpExecArray | null; (m = wordRE.exec(context));) {
            const start: number = m.index + from;
            const end: number = start + m[0].length;
            const result: boolean | undefined = visit(start, end);
            if (result) {
                return {start, end};
            }
            if (result === false) {
                break;
            }
        }
    }
    return null;
}
