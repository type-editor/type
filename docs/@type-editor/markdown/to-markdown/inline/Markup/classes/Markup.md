[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/markdown](../../../../README.md) / [to-markdown/inline/Markup](../README.md) / Markup

# Class: Markup

Defined in: [to-markdown/inline/Markup.ts:5](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/inline/Markup.ts#L5)

A mark delimiter recorded in the inline text buffer while serializing
inline content. Positions are offsets into the buffered text.

## Constructors

### Constructor

```ts
new Markup(
   from,
   to,
   open,
   expel
): Markup;
```

Defined in: [to-markdown/inline/Markup.ts:6](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/inline/Markup.ts#L6)

#### Parameters

| Parameter | Type      |
| --------- | --------- |
| `from`    | `number`  |
| `to`      | `number`  |
| `open`    | `boolean` |
| `expel`   | `boolean` |

#### Returns

`Markup`

## Properties

| Property                            | Modifier          | Type      | Defined in                                                                                                                                                                |
| ----------------------------------- | ----------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-expel"></a> `expel` | `public readonly` | `boolean` | [to-markdown/inline/Markup.ts:9](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/inline/Markup.ts#L9) |
| <a id="property-from"></a> `from`   | `public`          | `number`  | [to-markdown/inline/Markup.ts:6](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/inline/Markup.ts#L6) |
| <a id="property-open"></a> `open`   | `public readonly` | `boolean` | [to-markdown/inline/Markup.ts:8](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/inline/Markup.ts#L8) |
| <a id="property-to"></a> `to`       | `public`          | `number`  | [to-markdown/inline/Markup.ts:7](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/inline/Markup.ts#L7) |
