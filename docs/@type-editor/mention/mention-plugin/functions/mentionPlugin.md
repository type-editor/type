[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/mention](../../README.md) / [mention-plugin](../README.md) / mentionPlugin

# Function: mentionPlugin()

```ts
function mentionPlugin(options): PmPlugin;
```

Defined in: [mention-plugin.ts:23](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/mention-plugin.ts#L23)

Creates the mention plugin. Typing the trigger character followed by at least one character
opens a popup with matching users; selecting one replaces the typed text by a non-editable
mention node.

## Parameters

| Parameter | Type                                                                     |
| --------- | ------------------------------------------------------------------------ |
| `options` | [`MentionPluginOptions`](../../types/interfaces/MentionPluginOptions.md) |

## Returns

`PmPlugin`
