[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/drag-drop/drag-start-handler](../README.md) / dragStartHandler

# Function: dragStartHandler()

```ts
function dragStartHandler(view, event): boolean;
```

Defined in: [input-handler/drag-drop/drag-start-handler.ts:34](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/input/src/input-handler/drag-drop/drag-start-handler.ts#L34)

Handles dragstart events. Determines what content is being dragged
(selected content or a draggable node), serializes it, and sets up
the drag data transfer.

## Parameters

| Parameter | Type           |
| --------- | -------------- |
| `view`    | `PmEditorView` |
| `event`   | `DragEvent`    |

## Returns

`boolean`
