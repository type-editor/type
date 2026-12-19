[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/commands](../../../README.md) / [util/is-code-block](../README.md) / isCodeBlock

# Function: isCodeBlock()

```ts
function isCodeBlock(state, codeNodeType?): boolean;
```

Defined in: [util/is-code-block.ts:14](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/commands/src/util/is-code-block.ts#L14)

Checks if the current selection is within a code block.

## Parameters

| Parameter       | Type            | Default value             | Description              |
| --------------- | --------------- | ------------------------- | ------------------------ |
| `state`         | `PmEditorState` | `undefined`               | The current editor state |
| `codeNodeType?` | `NodeType`      | `schema.nodes.code_block` | -                        |

## Returns

`boolean`

`true` if the selection's parent node is a code block, `false` otherwise
