[**Type Editor**](../../../../../../../README.md)

---

[Type Editor](../../../../../../../index.md) / [@type-editor/input](../../../../../README.md) / [input-handler/keyboard/util/find-direction](../README.md) / findDirection

# Function: findDirection()

```ts
function findDirection(view, pos): 'rtl' | 'ltr';
```

Defined in: [input-handler/keyboard/util/find-direction.ts:16](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/input-handler/keyboard/util/find-direction.ts#L16)

Determines the text direction (LTR or RTL) at a specific position in the document.

Uses coordinate-based detection on browsers other than Chrome/Windows to handle
bidirectional text correctly. Falls back to the CSS direction of the closest block node.

## Parameters

| Parameter | Type           | Description                    |
| --------- | -------------- | ------------------------------ |
| `view`    | `PmEditorView` | The EditorView instance        |
| `pos`     | `number`       | The document position to check |

## Returns

`"rtl"` \| `"ltr"`

'ltr' for left-to-right, 'rtl' for right-to-left
