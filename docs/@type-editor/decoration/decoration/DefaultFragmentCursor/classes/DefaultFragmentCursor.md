[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/decoration](../../../README.md) / [decoration/DefaultFragmentCursor](../README.md) / DefaultFragmentCursor

# Class: DefaultFragmentCursor

Defined in: [decoration/DefaultFragmentCursor.ts:7](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/decoration/src/decoration/DefaultFragmentCursor.ts#L7)

Forward-only cursor over the children of a fragment.

## Implements

- `FragmentCursor`

## Constructors

### Constructor

```ts
new DefaultFragmentCursor(frag): DefaultFragmentCursor;
```

Defined in: [decoration/DefaultFragmentCursor.ts:12](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/decoration/src/decoration/DefaultFragmentCursor.ts#L12)

#### Parameters

| Parameter | Type       |
| --------- | ---------- |
| `frag`    | `Fragment` |

#### Returns

`DefaultFragmentCursor`

## Methods

### nodeAt()

```ts
nodeAt(offset): Node_2;
```

Defined in: [decoration/DefaultFragmentCursor.ts:14](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/decoration/src/decoration/DefaultFragmentCursor.ts#L14)

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `offset`  | `number` |

#### Returns

`Node_2`

#### Implementation of

`FragmentCursor.nodeAt`
