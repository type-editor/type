export interface Segment {
    index: number;
    segment: string;
    isWordLike: boolean;
}

/**
 * Splits text into words using `Intl.Segmenter`, if supported by the runtime.
 * This handles scripts without spaces between words (e.g. Chinese).
 *
 * @param text - The text to segment.
 * @returns The word segments, or undefined if `Intl.Segmenter` is unavailable.
 */
export function segmentWords(text: string): Array<Segment> | undefined {
    const SegmenterClass = (Intl as any).Segmenter;
    if (!SegmenterClass) {
        return undefined;
    }
    return Array.from(new SegmenterClass(undefined, {granularity: 'word'}).segment(text));
}
