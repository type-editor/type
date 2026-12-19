[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/state](../../../README.md) / [selection/Selection](../README.md) / JSONToSelectionDeserializer

# Interface: JSONToSelectionDeserializer

Defined in: [state/src/selection/Selection.ts:29](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/state/src/selection/Selection.ts#L29)

## Constructors

### Constructor

```ts
new JSONToSelectionDeserializer(...args): any;
```

Defined in: [state/src/selection/Selection.ts:31](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/state/src/selection/Selection.ts#L31)

#### Parameters

| Parameter | Type    |
| --------- | ------- |
| ...`args` | `any`[] |

#### Returns

`any`

## Methods

### fromJSON()

```ts
fromJSON(doc, json?): PmSelection;
```

Defined in: [state/src/selection/Selection.ts:32](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/state/src/selection/Selection.ts#L32)

#### Parameters

| Parameter | Type            |
| --------- | --------------- |
| `doc`     | `Node_2`        |
| `json?`   | `SelectionJSON` |

#### Returns

`PmSelection`
