[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/horizontal-rule-item](../README.md) / horizontalRuleItem

# Function: horizontalRuleItem()

```ts
function horizontalRuleItem(title?, nodeType?, codeBlockNodeType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/horizontal-rule-item.ts:15](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/horizontal-rule-item.ts#L15)

Menu item for the `horizontal rule` command.

## Parameters

| Parameter            | Type       | Default value       | Description                                                    |
| -------------------- | ---------- | ------------------- | -------------------------------------------------------------- |
| `title?`             | `string`   | `'Horizontal Rule'` | -                                                              |
| `nodeType?`          | `NodeType` | `undefined`         | Defaults to the `horizontal_rule` node of the editor's schema. |
| `codeBlockNodeType?` | `NodeType` | `undefined`         | Defaults to the `code_block` node of the editor's schema.      |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)
