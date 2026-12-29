[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/tables](../../../README.md) / [commands/delete-table](../README.md) / deleteTable

# Function: deleteTable()

```ts
function deleteTable(state, dispatch?): boolean;
```

Defined in: [tables/src/commands/delete-table.ts:15](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/tables/src/commands/delete-table.ts#L15)

Deletes the table containing the current selection.

Traverses up the document structure to find and delete the enclosing table.

## Parameters

| Parameter   | Type               | Description                                       |
| ----------- | ------------------ | ------------------------------------------------- |
| `state`     | `PmEditorState`    | The current editor state                          |
| `dispatch?` | `DispatchFunction` | Optional dispatch function to execute the command |

## Returns

`boolean`

True if a table was found and deleted, false otherwise
