[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/dom-util](../../README.md) / [is-equivalent-position](../README.md) / isEquivalentPosition

# Function: isEquivalentPosition()

```ts
function isEquivalentPosition(node, off, targetNode, targetOff, ignoreSep?): boolean;
```

Defined in: [is-equivalent-position.ts:41](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/dom-util/src/dom/is-equivalent-position.ts#L41)

Checks if two DOM positions are equivalent.

Scans forward and backward through DOM positions to determine if two positions
refer to the same location in the document. This is useful for handling cases
like a position after a text node vs. at the end of that text node.

## Parameters

| Parameter    | Type      | Default value | Description                                                                                                |
| ------------ | --------- | ------------- | ---------------------------------------------------------------------------------------------------------- |
| `node`       | `Node`    | `undefined`   | The starting DOM node                                                                                      |
| `off`        | `number`  | `undefined`   | The offset within the starting node                                                                        |
| `targetNode` | `Node`    | `undefined`   | The target DOM node to compare against                                                                     |
| `targetOff`  | `number`  | `undefined`   | The offset within the target node                                                                          |
| `ignoreSep?` | `boolean` | `false`       | When true, atomic/non-editable `img` elements without a `src` (separator hack images) don't block the scan |

## Returns

`boolean`

True if the positions are equivalent, false otherwise

## Example

```typescript
const textNode = document.createTextNode('Hello');
const parent = textNode.parentNode;
// Position after text node vs. at end of text node
const equivalent = isEquivalentPosition(parent, 1, textNode, 5);
```
