[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/selection-util](../../README.md) / [uneditable-inline](../README.md) / marksOutsideUneditableInline

# Function: marksOutsideUneditableInline()

```ts
function marksOutsideUneditableInline(view, pos): readonly Mark[];
```

Defined in: [uneditable-inline.ts:52](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/selection-util/src/selection/uneditable-inline.ts#L52)

When the position is directly before or after an inline `contenteditable="false"`
element, returns the marks that text inserted there should get so that it does not
become part of that element: the marks of the editable neighbour on the other side.

## Parameters

| Parameter | Type           | Description                                  |
| --------- | -------------- | -------------------------------------------- |
| `view`    | `PmEditorView` | The EditorView instance                      |
| `pos`     | `number`       | The (cursor) position where text is inserted |

## Returns

readonly `Mark`[]

The marks to use, or null if the position isn't next to such an element
