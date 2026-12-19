[**Type Editor**](../../../../../../../README.md)

---

[Type Editor](../../../../../../../index.md) / [@type-editor/editor-types](../../../../../README.md) / [types/view/decoration/FragmentCursor](../README.md) / FragmentCursor

# Interface: FragmentCursor

Defined in: [packages/editor-types/src/types/view/decoration/FragmentCursor.ts:8](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/editor-types/src/types/view/decoration/FragmentCursor.ts#L8)

Forward-only cursor over the children of a node. Used to validate
decorations that are visited in ascending position order without
repeating a child lookup for each of them.

## Methods

### nodeAt()

```ts
nodeAt(offset): Node_2;
```

Defined in: [packages/editor-types/src/types/view/decoration/FragmentCursor.ts:13](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/editor-types/src/types/view/decoration/FragmentCursor.ts#L13)

Returns the child starting exactly at the given offset, or null if
there is none. Offsets must be requested in ascending order.

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `offset`  | `number` |

#### Returns

`Node_2`
