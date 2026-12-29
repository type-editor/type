[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/blockquote-item](../README.md) / blockquoteItem

# Function: blockquoteItem()

```ts
function blockquoteItem(title?, nodeType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/blockquote-item.ts:18](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/blockquote-item.ts#L18)

Menu item for the `blockquote` command.

## Parameters

| Parameter   | Type       | Default value  | Description                                               |
| ----------- | ---------- | -------------- | --------------------------------------------------------- |
| `title?`    | `string`   | `'Blockquote'` | -                                                         |
| `nodeType?` | `NodeType` | `undefined`    | Defaults to the `blockquote` node of the editor's schema. |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)
