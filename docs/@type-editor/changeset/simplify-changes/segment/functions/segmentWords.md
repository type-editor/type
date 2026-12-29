[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/changeset](../../../README.md) / [simplify-changes/segment](../README.md) / segmentWords

# Function: segmentWords()

```ts
function segmentWords(text): Segment[];
```

Defined in: [simplify-changes/segment.ts:14](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/changeset/src/simplify-changes/segment.ts#L14)

Splits text into words using `Intl.Segmenter`, if supported by the runtime.
This handles scripts without spaces between words (e.g. Chinese).

## Parameters

| Parameter | Type     | Description          |
| --------- | -------- | -------------------- |
| `text`    | `string` | The text to segment. |

## Returns

[`Segment`](../interfaces/Segment.md)[]

The word segments, or undefined if `Intl.Segmenter` is unavailable.
