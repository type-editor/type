[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/image-item](../README.md) / imageItem

# Function: imageItem()

```ts
function imageItem(title?, explicitImgType?, explicitFigureType?, codeBlockNodeType?): MenuItem;
```

Defined in: [packages/menu/src/menu-items/image-item.ts:92](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/image-item.ts#L92)

Creates a menu item for inserting and editing images in the editor.

This menu item provides functionality to:

- Insert new images via file picker or drag-and-drop
- Edit existing image properties (caption, size, text flow)
- Handle conversion between paragraph and figure nodes based on caption presence

## Parameters

| Parameter             | Type       | Default value | Description                                                                                       |
| --------------------- | ---------- | ------------- | ------------------------------------------------------------------------------------------------- |
| `title?`              | `string`   | `'Image'`     | Display title for the menu item (default: 'Image')                                                |
| `explicitImgType?`    | `NodeType` | `undefined`   | -                                                                                                 |
| `explicitFigureType?` | `NodeType` | `undefined`   | -                                                                                                 |
| `codeBlockNodeType?`  | `NodeType` | `undefined`   | used to identify code blocks where image insertion is disabled (default: schema.nodes.code_block) |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)

A configured MenuItem instance
