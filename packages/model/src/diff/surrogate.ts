/**
 * Checks whether a UTF-16 code unit is a low (trailing) surrogate.
 *
 * @param ch - The UTF-16 code unit
 */
export function isSurrogateLow(ch: number): boolean {
    return ch >= 0xDC00 && ch < 0xE000;
}

/**
 * Checks whether a UTF-16 code unit is a high (leading) surrogate.
 *
 * @param ch - The UTF-16 code unit
 */
export function isSurrogateHigh(ch: number): boolean {
    return ch >= 0xD800 && ch < 0xDC00;
}
