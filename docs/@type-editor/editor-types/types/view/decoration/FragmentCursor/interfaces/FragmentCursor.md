[**Type Editor**](../../../../../../../README.md)

---

[Type Editor](../../../../../../../index.md) / [@type-editor/editor-types](../../../../../README.md) / [types/view/decoration/FragmentCursor](../README.md) / FragmentCursor

# Interface: FragmentCursor

Defined in: [packages/editor-types/src/types/view/decoration/FragmentCursor.ts:8](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/editor-types/src/types/view/decoration/FragmentCursor.ts#L8)

Forward-only cursor over the children of a node. Used to validate
decorations that are visited in ascending position order without
repeating a child lookup for each of them.

## Methods

### nodeAt()

```ts
nodeAt(offset): Node_2;
```

Defined in: [packages/editor-types/src/types/view/decoration/FragmentCursor.ts:13](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/editor-types/src/types/view/decoration/FragmentCursor.ts#L13)

Returns the child starting exactly at the given offset, or null if
there is none. Offsets must be requested in ascending order.

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `offset`  | `number` |

#### Returns

`Node_2`
