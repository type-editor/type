[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/transform](../../../README.md) / [change-steps/MarkStepFactory](../README.md) / pushMarkStep

# Function: pushMarkStep()

```ts
function pushMarkStep(kind, from, to, mark, target): void;
```

Defined in: [packages/transform/src/change-steps/MarkStepFactory.ts:20](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/transform/src/change-steps/MarkStepFactory.ts#L20)

Appends an add/remove mark step to `target`, extending the last step
instead if it is of the same kind, has an equal mark and ends where the
new range starts.

## Parameters

| Parameter | Type                                                                 | Description                                        |
| --------- | -------------------------------------------------------------------- | -------------------------------------------------- |
| `kind`    | `"add"` \| `"remove"`                                                | Whether to push an AddMarkStep or a RemoveMarkStep |
| `from`    | `number`                                                             | Start of the range                                 |
| `to`      | `number`                                                             | End of the range                                   |
| `mark`    | `Mark`                                                               | The mark                                           |
| `target`  | [`MarkRangeStep`](../../MarkSetStep/type-aliases/MarkRangeStep.md)[] | The list of steps to append to                     |

## Returns

`void`
