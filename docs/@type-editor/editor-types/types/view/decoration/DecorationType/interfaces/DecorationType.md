[**Type Editor**](../../../../../../../README.md)

---

[Type Editor](../../../../../../../index.md) / [@type-editor/editor-types](../../../../../README.md) / [types/view/decoration/DecorationType](../README.md) / DecorationType

# Interface: DecorationType

Defined in: [packages/editor-types/src/types/view/decoration/DecorationType.ts:12](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/decoration/DecorationType.ts#L12)

Interface representing the different types of decorations that can be applied to the editor.
Each decoration type defines how it is mapped, validated, compared, and destroyed.

## Properties

| Property                          | Type                                                                    | Description                                                                 | Defined in                                                                                                                                                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-spec"></a> `spec` | [`DecorationSpec`](../../DecorationSpec/type-aliases/DecorationSpec.md) | The specification object containing configuration for this decoration type. | [packages/editor-types/src/types/view/decoration/DecorationType.ts:15](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/decoration/DecorationType.ts#L15) |

## Methods

### destroy()

```ts
destroy(dom): void;
```

Defined in: [packages/editor-types/src/types/view/decoration/DecorationType.ts:47](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/decoration/DecorationType.ts#L47)

Performs cleanup when the decoration is removed.

#### Parameters

| Parameter | Type   | Description                                  |
| --------- | ------ | -------------------------------------------- |
| `dom`     | `Node` | The DOM node associated with the decoration. |

#### Returns

`void`

---

### eq()

```ts
eq(other): boolean;
```

Defined in: [packages/editor-types/src/types/view/decoration/DecorationType.ts:41](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/decoration/DecorationType.ts#L41)

Checks if this decoration type is equal to another.

#### Parameters

| Parameter | Type             | Description                                |
| --------- | ---------------- | ------------------------------------------ |
| `other`   | `DecorationType` | The other decoration type to compare with. |

#### Returns

`boolean`

True if the decoration types are equal, false otherwise.

---

### map()

```ts
map(
   mapping,
   span,
   offset,
   oldOffset
): PmDecoration;
```

Defined in: [packages/editor-types/src/types/view/decoration/DecorationType.ts:25](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/decoration/DecorationType.ts#L25)

Maps this decoration type through a change in the document.

#### Parameters

| Parameter   | Type                                                                | Description                             |
| ----------- | ------------------------------------------------------------------- | --------------------------------------- |
| `mapping`   | [`Mappable`](../../../../transform/Mappable/interfaces/Mappable.md) | The mapping to apply to the decoration. |
| `span`      | [`PmDecoration`](../../PmDecoration/interfaces/PmDecoration.md)     | The decoration to map.                  |
| `offset`    | `number`                                                            | The current offset in the document.     |
| `oldOffset` | `number`                                                            | The offset before the change.           |

#### Returns

[`PmDecoration`](../../PmDecoration/interfaces/PmDecoration.md)

The mapped decoration, or null if it should be removed.

---

### valid()

```ts
valid(
   node,
   span,
   cursor
): boolean;
```

Defined in: [packages/editor-types/src/types/view/decoration/DecorationType.ts:34](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/decoration/DecorationType.ts#L34)

Validates that this decoration is still valid for the given node.

#### Parameters

| Parameter | Type                                                                  | Description                                                                                              |
| --------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `node`    | `Node_2`                                                              | The node to validate against.                                                                            |
| `span`    | [`PmDecoration`](../../PmDecoration/interfaces/PmDecoration.md)       | The decoration to validate.                                                                              |
| `cursor`  | [`FragmentCursor`](../../FragmentCursor/interfaces/FragmentCursor.md) | Forward-only cursor over the node's children; decorations must be validated in ascending position order. |

#### Returns

`boolean`

True if the decoration is valid, false otherwise.
