[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/transform](../../README.md) / mark-changes/add-mark

# mark-changes/add-mark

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

[addMark](functions/addMark.md)

</td>
<td>

Add a mark to all inline content between two positions.

Marks that are excluded by the new mark are dropped when the step is
applied (via `Mark.addToSet`), and restored when the step is inverted.
Consecutive ranges are merged into a single step.

**Throws**

When from is greater than to.

</td>
</tr>
</tbody>
</table>
