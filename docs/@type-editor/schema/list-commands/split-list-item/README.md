[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/schema](../../README.md) / list-commands/split-list-item

# list-commands/split-list-item

## Functions

<table>
<thead>
<tr>
<th>Function</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[splitListItem](functions/splitListItem.md)

</td>
<td>

Build a command that splits a list item at the current selection position.

This command handles two scenarios:

1. Regular list item split: Splits the list item at the cursor position,
   creating a new list item below with the content after the cursor.
   The new item gets the same type as the item that was split.
2. Empty nested list item: When pressing enter in an empty nested list item,
   it lifts the item out of the nested list structure.

</td>
</tr>
</tbody>
</table>
