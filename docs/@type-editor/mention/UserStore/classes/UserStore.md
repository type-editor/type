[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/mention](../../README.md) / [UserStore](../README.md) / UserStore

# Class: UserStore

Defined in: [UserStore.ts:12](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/UserStore.ts#L12)

Fetches users from the configured source, caches them for a limited time
and keeps them in a list sorted by lower-cased name for fast prefix lookups.

## Constructors

### Constructor

```ts
new UserStore(source, cacheDuration): UserStore;
```

Defined in: [UserStore.ts:18](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/UserStore.ts#L18)

#### Parameters

| Parameter       | Type                                                                 |
| --------------- | -------------------------------------------------------------------- |
| `source`        | [`MentionUserSource`](../../types/type-aliases/MentionUserSource.md) |
| `cacheDuration` | `number`                                                             |

#### Returns

`UserStore`

## Methods

### ensureLoaded()

```ts
ensureLoaded(): Promise<void>;
```

Defined in: [UserStore.ts:28](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/UserStore.ts#L28)

Makes sure fresh data is available. Falls back to stale data when loading fails.

#### Returns

`Promise`&lt;`void`&gt;

---

### isFresh()

```ts
isFresh(): boolean;
```

Defined in: [UserStore.ts:23](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/UserStore.ts#L23)

Whether data is present and not expired.

#### Returns

`boolean`

---

### search()

```ts
search(prefix): MentionUser[];
```

Defined in: [UserStore.ts:39](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/UserStore.ts#L39)

Returns users whose name starts with the prefix (case-insensitive), in name order.

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `prefix`  | `string` |

#### Returns

[`MentionUser`](../../types/interfaces/MentionUser.md)[]
