[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/selection-util](../../README.md) / [uneditable-inline](../README.md) / findUneditableInlineRange

# Function: findUneditableInlineRange()

```ts
function findUneditableInlineRange(
    view,
    pos,
    direction
): {
    from: number;
    to: number;
};
```

Defined in: [uneditable-inline.ts:19](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/selection-util/src/selection/uneditable-inline.ts#L19)

Finds the document range of an inline `contenteditable="false"` element
(e.g. a mark rendered with that attribute) that contains the text next to
the given position in the given direction.

## Parameters

| Parameter   | Type           | Description             |
| ----------- | -------------- | ----------------------- |
| `view`      | `PmEditorView` | The EditorView instance |
| `pos`       | `number`       | The document position   |
| `direction` | `Direction`    | Direction to look in    |

## Returns

```ts
{
    from: number;
    to: number;
}
```

The range of the element, or null if the adjacent text is editable

| Name   | Type     | Defined in                                                                                                                                                                  |
| ------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `from` | `number` | [uneditable-inline.ts:21](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/selection-util/src/selection/uneditable-inline.ts#L21) |
| `to`   | `number` | [uneditable-inline.ts:21](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/selection-util/src/selection/uneditable-inline.ts#L21) |
