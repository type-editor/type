export interface MentionUser {
    /** Display name. */
    name: string;
    /** Unique id of the user. */
    id: string;
}

/** Async callback returning the user data (e.g. after decrypting it). */
export type MentionUserLoader = () => Promise<Array<MentionUser>>;

/** An API URI, a JSON data object/array or an async callback. */
export type MentionUserSource = string | Array<MentionUser> | { users: Array<MentionUser> } | MentionUserLoader;

export interface MentionPluginOptions {
    /** Character that opens the popup. Default: '@' */
    triggerChar?: string;
    /** API URI, JSON data object or async callback providing the users. */
    users: MentionUserSource;
    /** How long fetched data is cached in milliseconds. Default: 5 minutes. */
    cacheDuration?: number;
    /** Name of the mention node in the schema. Default: 'mention' */
    nodeName?: string;
    /** Number of entries visible in the popup before it scrolls. Default: 5 */
    visibleItems?: number;
    /** Text shown in the popup when no name matches (pass a translated string). Default: 'No match' */
    noMatchText?: string;
}
