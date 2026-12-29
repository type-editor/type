[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/mouse/mouse-down-handler](../README.md) / clickHandler

# Function: clickHandler()

```ts
function clickHandler(view, event): boolean;
```

Defined in: [input-handler/mouse/mouse-down-handler.ts:83](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/input-handler/mouse/mouse-down-handler.ts#L83)

Handles click events in uneditable editors, where native mouse selection
is left alone but click handlers still run.

## Parameters

| Parameter | Type           |
| --------- | -------------- |
| `view`    | `PmEditorView` |
| `event`   | `MouseEvent`   |

## Returns

`boolean`
