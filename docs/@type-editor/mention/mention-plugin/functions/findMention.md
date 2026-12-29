[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/mention](../../README.md) / [mention-plugin](../README.md) / findMention

# Function: findMention()

```ts
function findMention(state, triggerChar): MentionMatch;
```

Defined in: [mention-plugin.ts:43](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/mention-plugin.ts#L43)

Finds `<trigger><query>` directly before the cursor; the trigger must start a word.

## Parameters

| Parameter     | Type            |
| ------------- | --------------- |
| `state`       | `PmEditorState` |
| `triggerChar` | `string`        |

## Returns

`MentionMatch`
