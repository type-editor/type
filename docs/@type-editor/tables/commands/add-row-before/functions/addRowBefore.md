[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/tables](../../../README.md) / [commands/add-row-before](../README.md) / addRowBefore

# Function: addRowBefore()

```ts
function addRowBefore(state, dispatch?): boolean;
```

Defined in: [tables/src/commands/add-row-before.ts:17](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/tables/src/commands/add-row-before.ts#L17)

Command to add a table row before the selection.

## Parameters

| Parameter   | Type               | Description                                       |
| ----------- | ------------------ | ------------------------------------------------- |
| `state`     | `PmEditorState`    | The current editor state                          |
| `dispatch?` | `DispatchFunction` | Optional dispatch function to execute the command |

## Returns

`boolean`

True if the command is applicable, false otherwise
