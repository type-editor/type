[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/schema](../../../README.md) / [list-commands/is-list-item-type](../README.md) / isListItemType

# Function: isListItemType()

```ts
function isListItemType(itemType, type): boolean;
```

Defined in: [list-commands/is-list-item-type.ts:10](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/schema/src/list-commands/is-list-item-type.ts#L10)

Checks whether a node type is one of the given list item types.

## Parameters

| Parameter  | Type                                | Description                                  |
| ---------- | ----------------------------------- | -------------------------------------------- |
| `itemType` | `NodeType` \| readonly `NodeType`[] | A single list item type or an array of types |
| `type`     | `NodeType`                          | The node type to check                       |

## Returns

`boolean`

True if `type` is (one of) the list item type(s)
