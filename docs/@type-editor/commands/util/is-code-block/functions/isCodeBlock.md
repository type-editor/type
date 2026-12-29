[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/commands](../../../README.md) / [util/is-code-block](../README.md) / isCodeBlock

# Function: isCodeBlock()

```ts
function isCodeBlock(state, codeNodeType?): boolean;
```

Defined in: [util/is-code-block.ts:13](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/commands/src/util/is-code-block.ts#L13)

Checks if the current selection is within a code block.

## Parameters

| Parameter       | Type            | Default value                   | Description                                             |
| --------------- | --------------- | ------------------------------- | ------------------------------------------------------- |
| `state`         | `PmEditorState` | `undefined`                     | The current editor state                                |
| `codeNodeType?` | `NodeType`      | `state.schema.nodes.code_block` | Defaults to the `code_block` node of the state's schema |

## Returns

`boolean`

`true` if the selection's parent node is a code block, `false` otherwise
