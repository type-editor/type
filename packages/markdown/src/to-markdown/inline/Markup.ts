/**
 * A mark delimiter recorded in the inline text buffer while serializing
 * inline content. Positions are offsets into the buffered text.
 */
export class Markup {
    constructor(public from: number,
                public to: number,
                public readonly open: boolean,
                public readonly expel: boolean) {
    }
}

/**
 * Inline content accumulated while serializing a textblock, together with the
 * delimiters that still have to be checked for flanking problems.
 */
export interface InlineContext {
    text: string;
    markup: Array<Markup>;
    start: boolean;
}
