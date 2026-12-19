[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/touch/touch-start-handler](../README.md) / touchStartHandler

# Function: touchStartHandler()

```ts
function touchStartHandler(view, event): boolean;
```

Defined in: [input-handler/touch/touch-start-handler.ts:10](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/input/src/input-handler/touch/touch-start-handler.ts#L10)

Handles touchstart events, ending composition and tracking the touch so
a following mousedown can be recognized as a tap.

## Parameters

| Parameter | Type           |
| --------- | -------------- |
| `view`    | `PmEditorView` |
| `event`   | `TouchEvent`   |

## Returns

`boolean`
