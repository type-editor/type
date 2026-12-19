[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/mouse/selection-for-triple-click](../README.md) / selectionForTripleClick

# Function: selectionForTripleClick()

```ts
function selectionForTripleClick(doc, inside, selectNodes): PmSelection;
```

Defined in: [input-handler/mouse/selection-for-triple-click.ts:14](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/input/src/input-handler/mouse/selection-for-triple-click.ts#L14)

Computes the selection for a triple click: the content of the nearest
textblock, or (when `selectNodes` is true) the nearest selectable node.

## Parameters

| Parameter     | Type      | Description                                         |
| ------------- | --------- | --------------------------------------------------- |
| `doc`         | `Node_2`  | The document                                        |
| `inside`      | `number`  | The position of the node that was clicked in, or -1 |
| `selectNodes` | `boolean` | Whether a node selection is an acceptable result    |

## Returns

`PmSelection`

The selection, or null when there is nothing to select
