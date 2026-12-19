[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/mouse/get-word-at](../README.md) / getWordAt

# Function: getWordAt()

```ts
function getWordAt(doc, pos): PmSelection;
```

Defined in: [input-handler/mouse/get-word-at.ts:29](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/input/src/input-handler/mouse/get-word-at.ts#L29)

Finds the word around the given position in an inline-content node and
returns a text selection covering it. When the position isn't inside a
word, the surrounding run of non-space (or space) characters is selected.

## Parameters

| Parameter | Type     | Description                      |
| --------- | -------- | -------------------------------- |
| `doc`     | `Node_2` | The document                     |
| `pos`     | `number` | The position to find the word at |

## Returns

`PmSelection`

A text selection, or null when the position isn't in inline content
