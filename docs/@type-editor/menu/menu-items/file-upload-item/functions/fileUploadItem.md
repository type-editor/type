[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/file-upload-item](../README.md) / fileUploadItem

# Function: fileUploadItem()

```ts
function fileUploadItem(title?, explicitFileType?, codeBlockNodeType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/file-upload-item.ts:84](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/file-upload-item.ts#L84)

Creates a menu item for uploading and managing file attachments in the editor.

This menu item provides functionality to:

- Upload new files via file picker or drag-and-drop
- Generate thumbnail previews for supported file types (images, PDFs)
- Update existing file attachments
- Download attached files

When the selection is empty, files are inserted as thumbnail previews (if available)
or as text links. When text is selected, the file mark is applied to the selection.

## Parameters

| Parameter            | Type       | Default value   | Description                                                                                                     |
| -------------------- | ---------- | --------------- | --------------------------------------------------------------------------------------------------------------- |
| `title?`             | `string`   | `'File Upload'` | The display title for the menu item. Defaults to 'File Upload'.                                                 |
| `explicitFileType?`  | `MarkType` | `undefined`     | -                                                                                                               |
| `codeBlockNodeType?` | `NodeType` | `undefined`     | The node type for code blocks (used to disable the item in code blocks). Defaults to `schema.nodes.code_block`. |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)

A configured MenuItem instance for file uploads.

## Example

```typescript
import { fileUploadItem } from '@type-editor/menu';

const menuItem = fileUploadItem('Attach File');
```
