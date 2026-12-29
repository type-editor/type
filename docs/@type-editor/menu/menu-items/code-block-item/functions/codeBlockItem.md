[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/code-block-item](../README.md) / codeBlockItem

# Function: codeBlockItem()

```ts
function codeBlockItem(title?, nodeType?, unwrapNodeType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/code-block-item.ts:18](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/code-block-item.ts#L18)

Menu item for the `code block` command.

## Parameters

| Parameter         | Type       | Default value  | Description                                               |
| ----------------- | ---------- | -------------- | --------------------------------------------------------- |
| `title?`          | `string`   | `'Code Block'` | -                                                         |
| `nodeType?`       | `NodeType` | `undefined`    | Defaults to the `code_block` node of the editor's schema. |
| `unwrapNodeType?` | `NodeType` | `undefined`    | Defaults to the `paragraph` node of the editor's schema.  |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)
