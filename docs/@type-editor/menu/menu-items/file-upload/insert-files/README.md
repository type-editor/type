[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / menu-items/file-upload/insert-files

# menu-items/file-upload/insert-files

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

[createFileAttrs](functions/createFileAttrs.md)

</td>
<td>

Creates the file attributes object from a File.

</td>
</tr>
<tr>
<td>

[insertFiles](functions/insertFiles.md)

</td>
<td>

Inserts file links into the editor at the current selection.

For empty selections:

- Generates a thumbnail preview if possible (for images and PDFs)
- Inserts an image node with the file mark if a preview is available
- Otherwise, inserts a text node with the filename and file mark

For non-empty selections:

- Applies the file mark to the selected text range

</td>
</tr>
</tbody>
</table>
