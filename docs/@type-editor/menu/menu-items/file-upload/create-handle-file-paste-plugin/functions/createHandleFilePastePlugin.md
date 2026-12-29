[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/menu](../../../../README.md) / [menu-items/file-upload/create-handle-file-paste-plugin](../README.md) / createHandleFilePastePlugin

# Function: createHandleFilePastePlugin()

```ts
function createHandleFilePastePlugin(fileType): Plugin_2;
```

Defined in: [packages/menu/src/menu-items/file-upload/create-handle-file-paste-plugin.ts:17](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/file-upload/create-handle-file-paste-plugin.ts#L17)

Creates a plugin that inserts files pasted from the OS (e.g. copied in the file explorer)
the same way the file upload dialog does: as file-marked thumbnails or links.

Only pastes containing at least one non-image file are handled here; image-only
pastes are left to the image paste handler.

## Parameters

| Parameter  | Type       | Description                             |
| ---------- | ---------- | --------------------------------------- |
| `fileType` | `MarkType` | The mark type used for file attachments |

## Returns

`Plugin_2`

A plugin handling pasted files
