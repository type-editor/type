[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/menu](../../../../README.md) / [menu-items/util/schema-bound-item](../README.md) / schemaBoundItem

# Function: schemaBoundItem()

```ts
function schemaBoundItem(staticSpec, bind): MenuItem;
```

Defined in: [packages/menu/src/menu-items/util/schema-bound-item.ts:18](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/util/schema-bound-item.ts#L18)

Creates a menu item whose behavior is resolved against the schema of the editor it is used in,
so that extended or custom schemas work without passing node/mark types explicitly.

## Parameters

| Parameter    | Type                      | Description                                                                                                                |
| ------------ | ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `staticSpec` | `StaticSpec`              | Schema independent parts of the menu item.                                                                                 |
| `bind`       | (`schema`) => `BoundSpec` | Builds the behavior for a schema. Return `null` if the schema lacks required types; the item is then permanently disabled. |

## Returns

[`MenuItem`](../../../../menubar/MenuItem/classes/MenuItem.md)
