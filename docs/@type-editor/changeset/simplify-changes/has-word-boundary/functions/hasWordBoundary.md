[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/changeset](../../../README.md) / [simplify-changes/has-word-boundary](../README.md) / hasWordBoundary

# Function: hasWordBoundary()

```ts
function hasWordBoundary(
    text,
    textStart,
    last,
    lastIsInsertionOnly,
    next,
    nextIsEmpty,
    segments
): boolean;
```

Defined in: [simplify-changes/has-word-boundary.ts:21](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/changeset/src/simplify-changes/has-word-boundary.ts#L21)

Checks if there's a word boundary between two changes.

A boundary exists if the text between the changes contains a non-letter,
if either change touches a non-letter on its outer side, or (when segments
are available) if the segmenter places a word break between them.

## Parameters

| Parameter             | Type                                               | Description                                                         |
| --------------------- | -------------------------------------------------- | ------------------------------------------------------------------- |
| `text`                | `string`                                           | The text to analyze.                                                |
| `textStart`           | `number`                                           | The offset where the analyzed text starts in the document.          |
| `last`                | `number`                                           | The end of the earlier change (document position, `toB`).           |
| `lastIsInsertionOnly` | `boolean`                                          | True if the earlier change deletes nothing from B (`fromB == toB`). |
| `next`                | `number`                                           | The start of the later change (document position, `fromB`).         |
| `nextIsEmpty`         | `boolean`                                          | True if the later change is empty in B (`fromB == toB`).            |
| `segments`            | [`Segment`](../../segment/interfaces/Segment.md)[] | Optional word segments of `text`.                                   |

## Returns

`boolean`

True if a word boundary is found, false otherwise.
