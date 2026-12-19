[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/changeset](../../README.md) / [compute-diff](../README.md) / computeDiff

# Function: computeDiff()

```ts
function computeDiff<T>(docA, docB, range, encoder?, maxSize?): Change<any>[];
```

Defined in: [compute-diff.ts:27](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/changeset/src/compute-diff.ts#L27)

Compute the difference between two documents using Myers' diff algorithm.

This implementation optimizes by first scanning from both ends to eliminate
unchanged content, then applies the Myers algorithm to the remaining content.
For performance reasons, the diff computation is limited by `maxSize`.
When a changed range exceeds four times that many positions on either side,
tokenizing it is skipped in favour of a cheap prefix/suffix scan.

## Type Parameters

| Type Parameter                    |
| --------------------------------- |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter  | Type                                                                             | Default value   | Description                                                                               |
| ---------- | -------------------------------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------- |
| `docA`     | `Node_2`                                                                         | `undefined`     | The first document to compare.                                                            |
| `docB`     | `Node_2`                                                                         | `undefined`     | The second document to compare.                                                           |
| `range`    | [`Change`](../../Change/classes/Change.md)                                       | `undefined`     | The change range to analyze.                                                              |
| `encoder?` | [`TokenEncoder`](../../types/TokenEncoder/interfaces/TokenEncoder.md)&lt;`T`&gt; | `...`           | The encoder to use for tokenization (defaults to DefaultEncoder).                         |
| `maxSize?` | `number`                                                                         | `MAX_DIFF_SIZE` | The number of insertions or deletions above which no diff is computed (defaults to 2500). |

## Returns

[`Change`](../../Change/classes/Change.md)&lt;`any`&gt;[]

An array of Change objects representing the differences.
