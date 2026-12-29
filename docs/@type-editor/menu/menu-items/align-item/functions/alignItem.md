[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menu-items/align-item](../README.md) / alignItem

# Function: alignItem()

```ts
function alignItem(
    align?,
    title?,
    codeBlockNodeType?,
    paragraphType?,
    figureType?,
    ulNodeType?,
    olNodeType?
): MenuItem;
```

Defined in: [packages/menu/src/menu-items/align-item.ts:16](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menu-items/align-item.ts#L16)

Menu item for the `align` command.

Node types default to the matching nodes of the editor's schema.

## Parameters

| Parameter            | Type                                               | Default value |
| -------------------- | -------------------------------------------------- | ------------- |
| `align?`             | `"center"` \| `"left"` \| `"right"` \| `"justify"` | `'left'`      |
| `title?`             | `"center"` \| `"left"` \| `"right"` \| `"justify"` | `align`       |
| `codeBlockNodeType?` | `NodeType`                                         | `undefined`   |
| `paragraphType?`     | `NodeType`                                         | `undefined`   |
| `figureType?`        | `NodeType`                                         | `undefined`   |
| `ulNodeType?`        | `NodeType`                                         | `undefined`   |
| `olNodeType?`        | `NodeType`                                         | `undefined`   |

## Returns

[`MenuItem`](../../../menubar/MenuItem/classes/MenuItem.md)
