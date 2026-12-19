[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/dom-util](../../README.md) / [has-node-desc](../README.md) / hasNodeDesc

# Function: hasNodeDesc()

```ts
function hasNodeDesc(dom): boolean;
```

Defined in: [has-node-desc.ts:10](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/dom-util/src/dom/has-node-desc.ts#L10)

Checks if a DOM element is the DOM or content DOM of a ViewDesc that
represents a document node (of any kind, not only blocks).

## Parameters

| Parameter | Type   | Description           |
| --------- | ------ | --------------------- |
| `dom`     | `Node` | The DOM node to check |

## Returns

`boolean`

True if the node belongs to a node view desc
