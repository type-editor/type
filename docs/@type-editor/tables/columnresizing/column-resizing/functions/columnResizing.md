[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/tables](../../../README.md) / [columnresizing/column-resizing](../README.md) / columnResizing

# Function: columnResizing()

```ts
function columnResizing(columnResizingOptions?): PmPlugin;
```

Defined in: [tables/src/columnresizing/column-resizing.ts:56](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/tables/src/columnresizing/column-resizing.ts#L56)

Creates a plugin that allows users to resize table columns by dragging the edges
of column cells. The plugin provides visual feedback via decorations and updates
the column width attributes in the document.

## Parameters

| Parameter                | Type                                                                                                               | Description                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| `columnResizingOptions?` | [`ColumnResizingOptions`](../../../types/columnresizing/ColumnResizingOptions/interfaces/ColumnResizingOptions.md) | Configuration options for the column resizing behavior. |

## Returns

`PmPlugin`

A ProseMirror plugin that handles column resizing.

## Example

```typescript
const plugins = [
    columnResizing({
        handleWidth: 5,
        cellMinWidth: 25,
        lastColumnResizable: true,
    }),
    // ... other plugins
];
```
