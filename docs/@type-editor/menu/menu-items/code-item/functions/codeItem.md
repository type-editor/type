[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/code-item](../README.md) / codeItem

# Function: codeItem()

```ts
function codeItem(title?, markType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/code-item.ts:17](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/code-item.ts#L17)

Menu item for the `code` command.

## Parameters

| Parameter   | Type       | Default value | Description                                         |
| ----------- | ---------- | ------------- | --------------------------------------------------- |
| `title?`    | `string`   | `'Code'`      | -                                                   |
| `markType?` | `MarkType` | `undefined`   | Defaults to the `code` mark of the editor's schema. |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)
