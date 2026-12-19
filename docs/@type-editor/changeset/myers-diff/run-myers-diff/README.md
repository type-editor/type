[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/changeset](../../README.md) / myers-diff/run-myers-diff

# myers-diff/run-myers-diff

## Variables

<table>
<thead>
<tr>
<th>Variable</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[MAX\_DIFF\_SIZE](variables/MAX_DIFF_SIZE.md)

</td>
<td>

The default number of insertions or deletions above which no diff is
computed. This is a safeguard against runaway computations.

</td>
</tr>
</tbody>
</table>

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

[runMyersDiff](functions/runMyersDiff.md)

</td>
<td>

Run Myers' diff algorithm to find the optimal sequence of changes.

Myers' algorithm uses dynamic programming to find the shortest edit script
between two sequences. It explores diagonals in the edit graph, maintaining
a frontier of the furthest reaching paths.

See: https://neil.fraser.name/writing/diff/myers.pdf
See: https://blog.jcoglan.com/2017/02/12/the-myers-diff-algorithm-part-1/

</td>
</tr>
</tbody>
</table>
