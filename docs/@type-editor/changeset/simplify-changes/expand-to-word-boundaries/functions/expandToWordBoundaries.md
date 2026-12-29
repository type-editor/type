[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/changeset](../../../README.md) / [simplify-changes/expand-to-word-boundaries](../README.md) / expandToWordBoundaries

# Function: expandToWordBoundaries()

```ts
function expandToWordBoundaries(
    text,
    textStart,
    textEnd,
    fromPos,
    toPos,
    segments?
): [number, number];
```

Defined in: [simplify-changes/expand-to-word-boundaries.ts:19](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/changeset/src/simplify-changes/expand-to-word-boundaries.ts#L19)

Expands a position range to word boundaries.

If the range starts or ends within a word, expands it to include the entire word.
This ensures that changes don't split words in confusing ways.

## Parameters

| Parameter   | Type                                               | Description                                                      |
| ----------- | -------------------------------------------------- | ---------------------------------------------------------------- |
| `text`      | `string`                                           | The text to analyze.                                             |
| `textStart` | `number`                                           | The offset where the analyzed text starts in the document.       |
| `textEnd`   | `number`                                           | The end of the text context.                                     |
| `fromPos`   | `number`                                           | The start position to expand.                                    |
| `toPos`     | `number`                                           | The end position to expand.                                      |
| `segments?` | [`Segment`](../../segment/interfaces/Segment.md)[] | Optional word segments of `text`, used instead of letter checks. |

## Returns

\[`number`, `number`\]

A tuple with the expanded [from, to] positions.
