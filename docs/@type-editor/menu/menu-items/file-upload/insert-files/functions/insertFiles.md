[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/menu](../../../../README.md) / [menu-items/file-upload/insert-files](../README.md) / insertFiles

# Function: insertFiles()

```ts
function insertFiles(files, editorView, fileType): Promise<void>;
```

Defined in: [packages/menu/src/menu-items/file-upload/insert-files.ts:131](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/file-upload/insert-files.ts#L131)

Inserts file links into the editor at the current selection.

For empty selections:

- Generates a thumbnail preview if possible (for images and PDFs)
- Inserts an image node with the file mark if a preview is available
- Otherwise, inserts a text node with the filename and file mark

For non-empty selections:

- Applies the file mark to the selected text range

## Parameters

| Parameter    | Type                   | Description                                  |
| ------------ | ---------------------- | -------------------------------------------- |
| `files`      | `File`[] \| `FileList` | Array of File objects or FileList to insert. |
| `editorView` | `PmEditorView`         | The editor view to insert file links into.   |
| `fileType`   | `MarkType`             | The mark type for file links.                |

## Returns

`Promise`&lt;`void`&gt;
