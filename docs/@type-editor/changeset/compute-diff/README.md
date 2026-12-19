[**Type Editor**](../../../README.md)

---

[Type Editor](../../../index.md) / [@type-editor/changeset](../README.md) / compute-diff

# compute-diff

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

[computeDiff](functions/computeDiff.md)

</td>
<td>

Compute the difference between two documents using Myers' diff algorithm.

This implementation optimizes by first scanning from both ends to eliminate
unchanged content, then applies the Myers algorithm to the remaining content.
For performance reasons, the diff computation is limited by `maxSize`.
When a changed range exceeds four times that many positions on either side,
tokenizing it is skipped in favour of a cheap prefix/suffix scan.

</td>
</tr>
</tbody>
</table>
