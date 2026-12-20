[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/touch/touch-start-handler](../README.md) / touchStartHandler

# Function: touchStartHandler()

```ts
function touchStartHandler(view, event): boolean;
```

Defined in: [input-handler/touch/touch-start-handler.ts:10](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/input/src/input-handler/touch/touch-start-handler.ts#L10)

Handles touchstart events, ending composition and tracking the touch so
a following mousedown can be recognized as a tap.

## Parameters

| Parameter | Type           |
| --------- | -------------- |
| `view`    | `PmEditorView` |
| `event`   | `TouchEvent`   |

## Returns

`boolean`
