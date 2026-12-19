[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/commands](../../../README.md) / [util/is-code-block](../README.md) / isCodeBlock

# Function: isCodeBlock()

```ts
function isCodeBlock(state, codeNodeType?): boolean;
```

Defined in: [util/is-code-block.ts:14](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/commands/src/util/is-code-block.ts#L14)

Checks if the current selection is within a code block.

## Parameters

| Parameter       | Type            | Default value             | Description              |
| --------------- | --------------- | ------------------------- | ------------------------ |
| `state`         | `PmEditorState` | `undefined`               | The current editor state |
| `codeNodeType?` | `NodeType`      | `schema.nodes.code_block` | -                        |

## Returns

`boolean`

`true` if the selection's parent node is a code block, `false` otherwise
