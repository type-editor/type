import {detachedDoc, wrapMap} from '../util';


const firstTagRegex = /<([a-z][^>\s]+)/i;
const metaRegex = /^(\s*<meta [^>]*>)*/;

/**
 * Parse an HTML string into a detached document body, applying necessary wrappers
 * for certain elements so innerHTML works across browsers. Style sheets defined in
 * the pasted content are inlined so parse rules can pick them up.
 *
 * @param html - The HTML string to parse
 * @returns An element containing the parsed HTML
 */
export function readHTML(html: string): HTMLElement {
    const metas: RegExpExecArray = metaRegex.exec(html);
    if (metas) {
        html = html.slice(metas[0].length);
    }

    const doc: Document = detachedDoc();
    let element: HTMLElement = doc.body;
    const firstTagMatch: RegExpExecArray = firstTagRegex.exec(html);

    let wrappers: Array<string> | undefined;
    if (firstTagMatch) {
        const tag: string = firstTagMatch[1].toLowerCase();
        wrappers = Object.prototype.hasOwnProperty.call(wrapMap, tag) ? wrapMap[tag] : undefined;
    }

    if (wrappers) {
        html = wrappers
                .map(n => '<' + n + '>')
                .join('')
            + html
            + wrappers.map(n => '</' + n + '>')
                .reverse()
                .join('');
    }

    element.innerHTML = maybeWrapTrusted(html);
    if (wrappers) {
        for (const item of wrappers) {
            element = element.querySelector<HTMLElement>(item) || element;
        }
    }

    // Inline styles defined in the pasted content, so that parse rules pick them up
    for (const sheet of doc.styleSheets) {
        for (const rule of sheet.cssRules) {
            if (rule instanceof CSSStyleRule) {
                for (const match of element.querySelectorAll<HTMLElement>(rule.selectorText)) {
                    match.style.cssText += rule.style.cssText;
                }
            }
        }
    }
    return element;
}

/**
 * Wrap HTML strings using Trusted Types policy when available, to avoid
 * CSP restrictions blocking innerHTML on detached documents.
 *
 * @param html - The HTML string to wrap
 * @returns The wrapped HTML or original string if Trusted Types not available
 */
let _policy: TrustedTypesPolicy | null = null;
function maybeWrapTrusted(html: string): string {
    const trustedTypes: TrustedTypes = window.trustedTypes;
    if (!trustedTypes) {
        return html;
    }

    // Prefer the page's default policy, but fall back if it rejects the input.
    if (trustedTypes.defaultPolicy) {
        try {
            return trustedTypes.defaultPolicy.createHTML(html);
        } catch {
            // fall through to our own policy
        }
    }

    _policy ??= trustedTypes.createPolicy('ProseMirrorClipboard', { createHTML: (s: string) => s });
    return _policy.createHTML(html);
}
