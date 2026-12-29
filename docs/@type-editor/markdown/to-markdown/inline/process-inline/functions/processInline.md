[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/markdown](../../../../README.md) / [to-markdown/inline/process-inline](../README.md) / processInline

# Function: processInline()

```ts
function processInline(inline): string;
```

Defined in: [to-markdown/inline/process-inline.ts:35](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/markdown/src/to-markdown/inline/process-inline.ts#L35)

Post-process buffered inline content: make sure emphasis delimiters flank
the right way (moving or introducing whitespace as needed), escape a `!`
directly before a link, and drop marks that ended up empty.

## Parameters

| Parameter | Type                                                                                              | Description                             |
| --------- | ------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `inline`  | `Pick`&lt;[`InlineContext`](../../Markup/interfaces/InlineContext.md), `"text"` \| `"markup"`&gt; | The buffered inline text and its markup |

## Returns

`string`

The final inline text
