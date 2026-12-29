[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/mention](../../README.md) / [types](../README.md) / MentionUserLoader

# Type Alias: MentionUserLoader

```ts
type MentionUserLoader = () => Promise<MentionUser[]>;
```

Defined in: [types.ts:9](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/types.ts#L9)

Async callback returning the user data (e.g. after decrypting it).

## Returns

`Promise`&lt;[`MentionUser`](../interfaces/MentionUser.md)[]&gt;
