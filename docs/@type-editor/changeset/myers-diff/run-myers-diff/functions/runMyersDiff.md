[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/changeset](../../../README.md) / [myers-diff/run-myers-diff](../README.md) / runMyersDiff

# Function: runMyersDiff()

```ts
function runMyersDiff<T>(
    tokensA,
    tokensB,
    range,
    compareTokens,
    changeRange,
    maxSize?
): Change<any>[];
```

Defined in: [myers-diff/run-myers-diff.ts:40](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/changeset/src/myers-diff/run-myers-diff.ts#L40)

Run Myers' diff algorithm to find the optimal sequence of changes.

Myers' algorithm uses dynamic programming to find the shortest edit script
between two sequences. It explores diagonals in the edit graph, maintaining
a frontier of the furthest reaching paths.

See: https://neil.fraser.name/writing/diff/myers.pdf
See: https://blog.jcoglan.com/2017/02/12/the-myers-diff-algorithm-part-1/

## Type Parameters

| Type Parameter                    |
| --------------------------------- |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter       | Type                                                                     | Default value   | Description                                               |
| --------------- | ------------------------------------------------------------------------ | --------------- | --------------------------------------------------------- |
| `tokensA`       | `T`[]                                                                    | `undefined`     | The first token sequence.                                 |
| `tokensB`       | `T`[]                                                                    | `undefined`     | The second token sequence.                                |
| `range`         | [`TrimmedRange`](../../../types/TrimmedRange/interfaces/TrimmedRange.md) | `undefined`     | The trimmed range to process.                             |
| `compareTokens` | (`a`, `b`) => `boolean`                                                  | `undefined`     | The function to compare tokens for equality.              |
| `changeRange`   | [`Change`](../../../Change/classes/Change.md)                            | `undefined`     | The original change range for creating result changes.    |
| `maxSize?`      | `number`                                                                 | `MAX_DIFF_SIZE` | The maximum number of insertions or deletions to explore. |

## Returns

[`Change`](../../../Change/classes/Change.md)&lt;`any`&gt;[]

An array of changes, or null if the algorithm exceeded maxSize.
