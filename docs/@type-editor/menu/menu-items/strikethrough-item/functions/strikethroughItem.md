[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/strikethrough-item](../README.md) / strikethroughItem

# Function: strikethroughItem()

```ts
function strikethroughItem(title?, markType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/strikethrough-item.ts:17](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/strikethrough-item.ts#L17)

Menu item for the `strikethrough` command.

## Parameters

| Parameter   | Type       | Default value     | Description                                                  |
| ----------- | ---------- | ----------------- | ------------------------------------------------------------ |
| `title?`    | `string`   | `'Strikethrough'` | -                                                            |
| `markType?` | `MarkType` | `undefined`       | Defaults to the `strikethrough` mark of the editor's schema. |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)
