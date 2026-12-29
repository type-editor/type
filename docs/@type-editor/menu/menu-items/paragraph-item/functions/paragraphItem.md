[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/paragraph-item](../README.md) / paragraphItem

# Function: paragraphItem()

```ts
function paragraphItem(title?, nodeType?, ulNodeType?, olNodeType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/paragraph-item.ts:20](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/paragraph-item.ts#L20)

Menu item for the `paragraph` command.

## Parameters

| Parameter     | Type       | Default value | Description                                                 |
| ------------- | ---------- | ------------- | ----------------------------------------------------------- |
| `title?`      | `string`   | `'Normal'`    | -                                                           |
| `nodeType?`   | `NodeType` | `undefined`   | Defaults to the `paragraph` node of the editor's schema.    |
| `ulNodeType?` | `NodeType` | `undefined`   | Defaults to the `bullet_list` node of the editor's schema.  |
| `olNodeType?` | `NodeType` | `undefined`   | Defaults to the `ordered_list` node of the editor's schema. |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)
