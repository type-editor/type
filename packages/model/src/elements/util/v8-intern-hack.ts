/**
 * V8 can leak big strings if you take a slice from them and hang on to
 * the slice (https://issues.chromium.org/issues/41480525). If it looks
 * like we're on V8 (by stack trace pattern), use such strings as an
 * index to an object first to intern them, avoiding leaking memory in,
 * for example, inverted steps stored in history.
 */
export const v8InternHack: (s: string) => string = ((): ((s: string) => string) => {
    const {stack} = new Error('/');
    if (!stack || !/\n\s*at\s/.test(stack)) {
        return (s: string): string => s;
    }
    const obj: Record<string, unknown> = Object.create(null) as Record<string, unknown>;
    return (s: string): string => {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        obj[s];
        return s;
    };
})();
