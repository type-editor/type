[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/tables](../../../README.md) / [commands/insert-table](../README.md) / insertTable

# Function: insertTable()

```ts
function insertTable(columns, rows): Command;
```

Defined in: [tables/src/commands/insert-table.ts:15](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/tables/src/commands/insert-table.ts#L15)

Creates a command that inserts an empty table with the given size at the selection.

## Parameters

| Parameter | Type     | Description                     |
| --------- | -------- | ------------------------------- |
| `columns` | `number` | Number of columns (at least 1). |
| `rows`    | `number` | Number of rows (at least 1).    |

## Returns

`Command`

A command that returns false if a table cannot be inserted at the selection.
