[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/keymap](../../README.md) / [schema-commands](../README.md) / withMarkType

# Function: withMarkType()

```ts
function withMarkType(name, create): Command;
```

Defined in: [schema-commands.ts:23](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/keymap/src/schema-commands.ts#L23)

Creates a command that resolves the named mark type from the schema of the
current editor state, so the key bindings also work with extended schemas.
The command does nothing if the schema doesn't define the mark type.

## Parameters

| Parameter | Type                      |
| --------- | ------------------------- |
| `name`    | `string`                  |
| `create`  | (`markType`) => `Command` |

## Returns

`Command`
