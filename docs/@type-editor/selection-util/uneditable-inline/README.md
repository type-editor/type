[**Type Editor**](../../../README.md)

---

[Type Editor](../../../index.md) / [@type-editor/selection-util](../README.md) / uneditable-inline

# uneditable-inline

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

[findUneditableInlineRange](functions/findUneditableInlineRange.md)

</td>
<td>

Finds the document range of an inline `contenteditable="false"` element
(e.g. a mark rendered with that attribute) that contains the text next to
the given position in the given direction.

</td>
</tr>
<tr>
<td>

[marksOutsideUneditableInline](functions/marksOutsideUneditableInline.md)

</td>
<td>

When the position is directly before or after an inline `contenteditable="false"`
element, returns the marks that text inserted there should get so that it does not
become part of that element: the marks of the editable neighbour on the other side.

</td>
</tr>
</tbody>
</table>
