[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/util/dispatch-key](../README.md) / dispatchKey

# Function: dispatchKey()

```ts
function dispatchKey(view, event): boolean;
```

Defined in: [input-handler/util/dispatch-key.ts:15](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/input/src/input-handler/util/dispatch-key.ts#L15)

Dispatches a (possibly synthetic) key event to the `handleKeyDown` props.
Each physical key press is dispatched at most once, and nothing is
dispatched while a composition is active.

## Parameters

| Parameter | Type                                          | Description                                                    |
| --------- | --------------------------------------------- | -------------------------------------------------------------- |
| `view`    | `PmEditorView`                                | The editor view                                                |
| `event`   | `"Backspace"` \| `"Enter"` \| `KeyboardEvent` | The key event, or the name of a key to synthesize an event for |

## Returns

`boolean`

True if a handler handled the key
