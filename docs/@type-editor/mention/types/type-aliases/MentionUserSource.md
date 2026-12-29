[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/mention](../../README.md) / [types](../README.md) / MentionUserSource

# Type Alias: MentionUserSource

```ts
type MentionUserSource =
    | string
    | MentionUser[]
    | {
          users: MentionUser[];
      }
    | MentionUserLoader;
```

Defined in: [types.ts:12](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/types.ts#L12)

An API URI, a JSON data object/array or an async callback.
