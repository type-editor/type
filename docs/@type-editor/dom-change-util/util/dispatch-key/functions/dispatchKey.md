[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/dom-change-util](../../../README.md) / [util/dispatch-key](../README.md) / dispatchKey

# Function: dispatchKey()

```ts
function dispatchKey(view, key): boolean;
```

Defined in: [util/dispatch-key.ts:15](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/dom-change-util/src/dom-change/util/dispatch-key.ts#L15)

Dispatches a synthetic key event to the `handleKeyDown` props. Each physical
key press is dispatched at most once, and nothing is dispatched while a
composition is active.

## Parameters

| Parameter | Type                       | Description                        |
| --------- | -------------------------- | ---------------------------------- |
| `view`    | `PmEditorView`             | The editor view                    |
| `key`     | `"Backspace"` \| `"Enter"` | The key to synthesize an event for |

## Returns

`boolean`

True if a handler handled the key
