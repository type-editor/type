import type {Node, Slice} from '@type-editor/model';

import type {Change} from './Change';
import {DefaultEncoder} from './default-encoder';
import {MAX_DIFF_SIZE, runMyersDiff} from './myers-diff/run-myers-diff';
import {tokenizeFragment} from './tokenizer/tokenize-fragment';
import type {TokenEncoder} from './types/TokenEncoder';
import type {TrimmedRange} from './types/TrimmedRange';


/**
 * Compute the difference between two documents using Myers' diff algorithm.
 *
 * This implementation optimizes by first scanning from both ends to eliminate
 * unchanged content, then applies the Myers algorithm to the remaining content.
 * For performance reasons, the diff computation is limited by `maxSize`.
 * When a changed range exceeds four times that many positions on either side,
 * tokenizing it is skipped in favour of a cheap prefix/suffix scan.
 *
 * @param docA - The first document to compare.
 * @param docB - The second document to compare.
 * @param range - The change range to analyze.
 * @param encoder - The encoder to use for tokenization (defaults to DefaultEncoder).
 * @param maxSize - The number of insertions or deletions above which no diff is computed (defaults to 2500).
 * @returns An array of Change objects representing the differences.
 */
export function computeDiff<T>(docA: Node,
                               docB: Node,
                               range: Change,
                               encoder: TokenEncoder<T> = DefaultEncoder as TokenEncoder<T>,
                               maxSize: number = MAX_DIFF_SIZE): Array<Change> {
    const maxTokenSize: number = maxSize << 2;
    // When a side is too large to tokenize cheaply, first narrow the range
    // down by scanning for an unchanged prefix and suffix.
    if (Math.max(range.toA - range.fromA, range.toB - range.fromB) > maxTokenSize) {
        const sliceA: Slice = docA.slice(range.fromA, range.toA, true);
        const sliceB: Slice = docB.slice(range.fromB, range.toB, true);
        const diffStart: number | null | undefined = sliceA.content.findDiffStart(sliceB.content);
        if (diffStart === null || diffStart === undefined) {
            return [];
        }

        if (diffStart >= sliceA.openStart) {
            const diffEnd = sliceA.content.findDiffEnd(sliceB.content);
            const endA: number = diffEnd.a - sliceA.openStart;
            const endB: number = diffEnd.b - sliceA.openStart;
            if (endA <= sliceA.size && endB <= sliceB.size) {
                const start: number = Math.min(diffStart - sliceA.openStart, endA, endB);
                range = range.slice(start, endA, start, endB);
                if (Math.max(range.toA - range.fromA, range.toB - range.fromB) > maxTokenSize) {
                    return [range];
                }
            }
        }
    }

    const tokensA: Array<T> = tokenizeFragment(docA.content, encoder, range.fromA, range.toA, []);
    const tokensB: Array<T> = tokenizeFragment(docB.content, encoder, range.fromB, range.toB, []);

    // Create a bound comparison function to avoid unbound method issues
    const compareTokens = (a: T, b: T): boolean => encoder.compareTokens(a, b);

    const trimmedRange: TrimmedRange = trimEqualTokens(tokensA, tokensB, compareTokens);

    if (trimmedRange.endA === trimmedRange.start && trimmedRange.endB === trimmedRange.start) {
        return [];
    }

    // If the result is simple or too large to compute efficiently, return the entire range
    if (isSimpleDiff(trimmedRange, maxSize)) {
        return [range.slice(trimmedRange.start, trimmedRange.endA, trimmedRange.start, trimmedRange.endB)];
    }

    // Apply Myers' diff algorithm to find the optimal diff
    const changes: Array<Change> = runMyersDiff(
        tokensA,
        tokensB,
        trimmedRange,
        compareTokens,
        range,
        maxSize
    );

    return changes ?? [range.slice(trimmedRange.start, trimmedRange.endA, trimmedRange.start, trimmedRange.endB)];
}


/**
 * Trim equal tokens from both the start and end of the sequences.
 * This optimization reduces the amount of work needed by the diff algorithm.
 *
 * @param tokensA - The first token sequence.
 * @param tokensB - The second token sequence.
 * @param compareTokens - The function to compare tokens for equality.
 * @returns An object containing the trimmed start and end positions.
 */
function trimEqualTokens<T>(tokensA: Array<T>,
                            tokensB: Array<T>,
                            compareTokens: (a: T, b: T) => boolean): TrimmedRange {
    let start = 0;
    let endA = tokensA.length;
    let endB = tokensB.length;

    // Scan from the start
    while (start < tokensA.length && start < tokensB.length && compareTokens(tokensA[start], tokensB[start])) {
        start++;
    }

    // Scan from the end
    while (endA > start && endB > start && compareTokens(tokensA[endA - 1], tokensB[endB - 1])) {
        endA--;
        endB--;
    }

    return {start, endA, endB};
}

/**
 * Check if the diff is simple enough to return without running the full algorithm.
 * A diff is considered simple if one or both sequences are empty after trimming,
 * or if the remaining sequences have only one token each.
 *
 * @param range - The trimmed range to check.
 * @param maxSize - The maximum number of insertions or deletions to diff.
 * @returns True if the diff is simple, false otherwise.
 */
function isSimpleDiff(range: TrimmedRange, maxSize: number): boolean {
    return range.endA === range.start
        || range.endB === range.start
        || (range.endA === range.endB && range.endA === range.start + 1)
        || Math.max(range.endA, range.endB) - range.start > maxSize;
}
