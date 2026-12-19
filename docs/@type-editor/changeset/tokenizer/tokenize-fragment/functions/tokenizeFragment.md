[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/changeset](../../../README.md) / [tokenizer/tokenize-fragment](../README.md) / tokenizeFragment

# Function: tokenizeFragment()

```ts
function tokenizeFragment<T>(fragment, encoder, start, end, target): T[];
```

Defined in: [tokenizer/tokenize-fragment.ts:19](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/changeset/src/tokenizer/tokenize-fragment.ts#L19)

Convert the given range of a fragment to tokens for diff comparison.
Recursively processes the fragment tree, encoding text characters and node boundaries.

## Type Parameters

| Type Parameter                    |
| --------------------------------- |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter  | Type                                                                                | Description                                                       |
| ---------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `fragment` | `Fragment`                                                                          | The fragment to tokenize.                                         |
| `encoder`  | [`TokenEncoder`](../../../types/TokenEncoder/interfaces/TokenEncoder.md)&lt;`T`&gt; | The encoder to use for converting nodes and characters to tokens. |
| `start`    | `number`                                                                            | The start offset within the fragment.                             |
| `end`      | `number`                                                                            | The end offset within the fragment.                               |
| `target`   | `T`[]                                                                               | The array to append tokens to.                                    |

## Returns

`T`[]

The target array with all tokens appended.
