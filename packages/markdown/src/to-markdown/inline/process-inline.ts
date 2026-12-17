import type {InlineContext, Markup} from './Markup';

let punctuation = /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~\xA1\u2010-\u2027]/;
try {
    punctuation = new RegExp('[\\p{S}|\\p{P}]', 'u');
} catch {
    // Unicode property escapes are not supported, keep the ASCII fallback
}

/**
 * Replace a range of the buffered text and shift the recorded markup offsets accordingly.
 */
function patchInline(text: string, markup: Array<Markup>, from: number, to: number, insert: string): string {
    const result: string = text.slice(0, from) + insert + text.slice(to);
    const off: number = insert.length - (to - from);
    for (const m of markup) {
        if (m.from >= from) {
            m.from += off;
        }
        if (m.to > to) {
            m.to += off;
        }
    }
    return result;
}

/**
 * Post-process buffered inline content: make sure emphasis delimiters flank
 * the right way (moving or introducing whitespace as needed), escape a `!`
 * directly before a link, and drop marks that ended up empty.
 *
 * @param inline - The buffered inline text and its markup
 * @returns The final inline text
 */
export function processInline({text, markup}: Pick<InlineContext, 'text' | 'markup'>): string {
    for (let i = 0; i < markup.length;) {
        const current: Markup = markup[i++];
        const {open, expel} = current;
        let from: number = current.from;
        let to: number = current.to;

        if (expel) {
            // Group with adjacent same-direction marks
            while (i < markup.length && markup[i].from === to && markup[i].expel && markup[i].open === open) {
                to = markup[i++].to;
            }

            const chBefore: string = from ? text[from - 1] : ' ';
            const chAfter: string = to === text.length ? ' ' : text[to];
            const spaceBefore: boolean = /\s/.test(chBefore);
            const puncBefore: boolean = punctuation.test(chBefore);
            const spaceAfter: boolean = /\s/.test(chAfter);
            const puncAfter: boolean = punctuation.test(chAfter);

            if (open) { // Opening mark, needs to be left-flanking
                if (spaceAfter || (puncAfter && !spaceBefore && !puncBefore)) {
                    // If there is space right after this mark (or an adjacent
                    // mark), move that, otherwise introduce a space character
                    for (let j = i; j < markup.length && markup[j].from === to; j++) {
                        to = markup[j].to;
                    }
                    let end: number = to;
                    while (end < text.length && /\s/.test(text[end])) {
                        end++;
                    }
                    if (end > to) {
                        const space: string = text.slice(to, end);
                        text = patchInline(text, markup, to, end, '');
                        text = patchInline(text, markup, from, from, space);
                    } else {
                        text = patchInline(text, markup, from, from, ' ');
                    }
                }
            } else if (spaceBefore || (puncBefore && !spaceAfter && !puncAfter)) { // Closing mark, needs to be right-flanking
                for (let j = i - 1; j > 0 && markup[j - 1].to === from; j--) {
                    from = markup[j - 1].from;
                }
                let start: number = from;
                while (start > 0 && /\s/.test(text[start - 1])) {
                    start--;
                }
                if (start < from) {
                    text = patchInline(text, markup, to, to, text.slice(start, from));
                    text = patchInline(text, markup, start, from, '');
                } else {
                    text = patchInline(text, markup, to, to, ' ');
                }
            }
        } else if (open && text[from] === '[' && from && text[from - 1] === '!') {
            // Fix up unescaped `!` directly before a link
            let backslashes = 0;
            let pos: number = from - 1;
            while (pos > 0 && text[pos - 1] === '\\') {
                backslashes++;
                pos--;
            }
            if (backslashes % 2 === 0) {
                text = patchInline(text, markup, from - 1, from - 1, '\\');
            }
        }
    }

    // Drop empty marks
    let dropped = false;
    for (let i = 0; i < markup.length - 1;) {
        let before: Markup = markup[i];
        let after: Markup = markup[i + 1];
        if (before.open && !after.open && before.to === after.from) {
            let start: number = before.from;
            let end: number = after.to;
            let startI: number = i;
            let endI: number = i + 2;
            for (; startI > 0 && endI < markup.length - 1; startI--, endI++) {
                before = markup[startI - 1];
                after = markup[endI];
                if (before.to !== start || !before.open || after.from !== end || after.open) {
                    break;
                }
                start = before.from;
                end = after.to;
            }
            markup.splice(startI, endI - startI);
            text = patchInline(text, markup, start, end, '');
            i = startI;
            dropped = true;
        } else {
            i++;
        }
    }

    return dropped ? processInline({text, markup}) : text;
}
