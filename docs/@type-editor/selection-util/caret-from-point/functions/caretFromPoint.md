[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/selection-util](../../README.md) / [caret-from-point](../README.md) / caretFromPoint

# Function: caretFromPoint()

```ts
function caretFromPoint(
    doc,
    root,
    x,
    y
): {
    node: Node;
    offset: number;
};
```

Defined in: [caret-from-point.ts:34](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/selection-util/src/selection/caret-from-point.ts#L34)

Gets the caret position from a point in the document.

This function tries browser-specific methods to determine the DOM position
(node and offset) at the given screen coordinates. It handles both Firefox's
`caretPositionFromPoint` and Chrome/Safari's `caretRangeFromPoint`.

The offset is clipped to the node size to handle edge cases where browsers
might return invalid offsets (e.g., text offsets into \<input\> nodes).

## Parameters

| Parameter | Type                       | Description                                     |
| --------- | -------------------------- | ----------------------------------------------- |
| `doc`     | `Document`                 | The document to query                           |
| `root`    | `Document` \| `ShadowRoot` | The document or shadow root the editor lives in |
| `x`       | `number`                   | The X coordinate in viewport space              |
| `y`       | `number`                   | The Y coordinate in viewport space              |

## Returns

```ts
{
    node: Node;
    offset: number;
}
```

An object containing the node and offset at the point, or undefined if not found

| Name     | Type     | Defined in                                                                                                                                                                |
| -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `node`   | `Node`   | [caret-from-point.ts:37](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/selection-util/src/selection/caret-from-point.ts#L37) |
| `offset` | `number` | [caret-from-point.ts:37](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/selection-util/src/selection/caret-from-point.ts#L37) |

## Example

```typescript
const position = caretFromPoint(document, document, event.clientX, event.clientY);
if (position) {
    console.log('Caret is at:', position.node, position.offset);
}
```
