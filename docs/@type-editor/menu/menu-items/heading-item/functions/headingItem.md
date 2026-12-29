[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/heading-item](../README.md) / headingItem

# Function: headingItem()

```ts
function headingItem(level?, title?, nodeType?, codeBlockNodeType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/heading-item.ts:19](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/heading-item.ts#L19)

Menu item for the `heading` command.

## Parameters

| Parameter            | Type                                               | Default value | Description                                               |
| -------------------- | -------------------------------------------------- | ------------- | --------------------------------------------------------- |
| `level?`             | `"1"` \| `"2"` \| `"3"` \| `"4"` \| `"5"` \| `"6"` | `'1'`         | -                                                         |
| `title?`             | `string`                                           | `...`         | -                                                         |
| `nodeType?`          | `NodeType`                                         | `undefined`   | Defaults to the `heading` node of the editor's schema.    |
| `codeBlockNodeType?` | `NodeType`                                         | `undefined`   | Defaults to the `code_block` node of the editor's schema. |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)
