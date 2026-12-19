[**Type Editor**](../../../../../../../README.md)

---

[Type Editor](../../../../../../../index.md) / [@type-editor/editor-types](../../../../../README.md) / [types/view/input-handler/PmMouseDown](../README.md) / PmMouseDown

# Interface: PmMouseDown

Defined in: [packages/editor-types/src/types/view/input-handler/PmMouseDown.ts:3](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/input-handler/PmMouseDown.ts#L3)

## Properties

| Property                                    | Modifier   | Type                                                                                             | Description                                                                                                                                                                              | Defined in                                                                                                                                                                                                                      |
| ------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-mightdrag"></a> `mightDrag` | `readonly` | \| `boolean` \| \{ `addAttr`: `boolean`; `elt`: `Element`; `node`: `Node_2`; `pos`: `number`; \} | Information about a node that this mouse press may start dragging, `true` if the press is inside the current selection (and may start dragging it), or `false` when no drag is possible. | [packages/editor-types/src/types/view/input-handler/PmMouseDown.ts:10](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/input-handler/PmMouseDown.ts#L10) |

## Methods

### done()

```ts
done(): void;
```

Defined in: [packages/editor-types/src/types/view/input-handler/PmMouseDown.ts:16](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/input-handler/PmMouseDown.ts#L16)

Cleans up the mouse down state, removing event listeners and
restoring DOM attributes that were modified for dragging.

#### Returns

`void`
