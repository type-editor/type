[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/bullet-list-item](../README.md) / bulletListItem

# Function: bulletListItem()

```ts
function bulletListItem(title?, ulNodeType?, olNodeType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/bullet-list-item.ts:19](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/bullet-list-item.ts#L19)

Menu item for the `bulletList` command.

## Parameters

| Parameter     | Type       | Default value   | Description                                                 |
| ------------- | ---------- | --------------- | ----------------------------------------------------------- |
| `title?`      | `string`   | `'Bullet List'` | -                                                           |
| `ulNodeType?` | `NodeType` | `undefined`     | Defaults to the `bullet_list` node of the editor's schema.  |
| `olNodeType?` | `NodeType` | `undefined`     | Defaults to the `ordered_list` node of the editor's schema. |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)
