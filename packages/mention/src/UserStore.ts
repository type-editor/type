import type { MentionUser, MentionUserSource } from './types';

interface SortedUser {
    key: string;
    user: MentionUser;
}

/**
 * Fetches users from the configured source, caches them for a limited time
 * and keeps them in a list sorted by lower-cased name for fast prefix lookups.
 */
export class UserStore {

    private sorted: Array<SortedUser> = [];
    private loadedAt = Number.NEGATIVE_INFINITY;
    private pending: Promise<void> | null = null;

    constructor(private readonly source: MentionUserSource,
                private readonly cacheDuration: number) {
    }

    /** Whether data is present and not expired. */
    public isFresh(): boolean {
        return Date.now() - this.loadedAt < this.cacheDuration;
    }

    /** Makes sure fresh data is available. Falls back to stale data when loading fails. */
    public async ensureLoaded(): Promise<void> {
        if (this.isFresh()) {
            return;
        }
        this.pending ??= this.load().finally(() => {
            this.pending = null;
        });
        return this.pending;
    }

    /** Returns users whose name starts with the prefix (case-insensitive), in name order. */
    public search(prefix: string): Array<MentionUser> {
        const needle: string = prefix.toLowerCase();
        let low = 0;
        let high: number = this.sorted.length;
        while (low < high) {
            const mid: number = (low + high) >>> 1;
            if (this.sorted[mid].key < needle) {
                low = mid + 1;
            } else {
                high = mid;
            }
        }
        const result: Array<MentionUser> = [];
        for (let i = low; i < this.sorted.length && this.sorted[i].key.startsWith(needle); i++) {
            result.push(this.sorted[i].user);
        }
        return result;
    }

    private async load(): Promise<void> {
        try {
            const users: Array<MentionUser> = normalize(await this.fetchRaw());
            this.sorted = users
                .map((user: MentionUser): SortedUser => ({ key: user.name.toLowerCase(), user }))
                .sort((a: SortedUser, b: SortedUser) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
            this.loadedAt = Date.now();
        } catch (error) {
            console.error('Mention: loading users failed', error);
        }
    }

    private async fetchRaw(): Promise<unknown> {
        const source: MentionUserSource = this.source;
        if (typeof source === 'string') {
            const response: Response = await fetch(source);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        }
        if (typeof source === 'function') {
            return source();
        }
        return source;
    }
}

function normalize(raw: unknown): Array<MentionUser> {
    let list: unknown = raw;
    if (!Array.isArray(list) && list && typeof list === 'object') {
        list = Object.values(list).find((value: unknown) => Array.isArray(value));
    }
    if (!Array.isArray(list)) {
        return [];
    }
    return (list as Array<Partial<MentionUser>>)
        .filter((user) => user && typeof user.name === 'string' && user.id !== undefined && user.id !== null)
        .map((user) => ({ name: user.name, id: `${user.id}` }));
}
