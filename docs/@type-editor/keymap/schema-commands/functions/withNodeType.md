[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/keymap](../../README.md) / [schema-commands](../README.md) / withNodeType

# Function: withNodeType()

```ts
function withNodeType(name, create): Command;
```

Defined in: [schema-commands.ts:11](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/keymap/src/schema-commands.ts#L11)

Creates a command that resolves the named node type from the schema of the
current editor state, so the key bindings also work with extended schemas.
The command does nothing if the schema doesn't define the node type.

## Parameters

| Parameter | Type                      |
| --------- | ------------------------- |
| `name`    | `string`                  |
| `create`  | (`nodeType`) => `Command` |

## Returns

`Command`
