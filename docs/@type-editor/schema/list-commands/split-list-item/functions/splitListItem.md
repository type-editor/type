[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/schema](../../../README.md) / [list-commands/split-list-item](../README.md) / splitListItem

# Function: splitListItem()

```ts
function splitListItem(itemType, itemAttrs?): Command;
```

Defined in: [list-commands/split-list-item.ts:23](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/schema/src/list-commands/split-list-item.ts#L23)

Build a command that splits a list item at the current selection position.

This command handles two scenarios:

1. Regular list item split: Splits the list item at the cursor position,
   creating a new list item below with the content after the cursor.
   The new item gets the same type as the item that was split.
2. Empty nested list item: When pressing enter in an empty nested list item,
   it lifts the item out of the nested list structure.

## Parameters

| Parameter    | Type                                | Description                                                                                             |
| ------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `itemType`   | `NodeType` \| readonly `NodeType`[] | The node type of the list item to split, or an array of types when several node types act as list items |
| `itemAttrs?` | `Attrs`                             | Optional attributes to apply to the newly created list item                                             |

## Returns

`Command`

A command function that can be dispatched to the editor state
