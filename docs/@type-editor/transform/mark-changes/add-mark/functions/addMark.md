[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/transform](../../../README.md) / [mark-changes/add-mark](../README.md) / addMark

# Function: addMark()

```ts
function addMark(transform, from, to, mark): void;
```

Defined in: [packages/transform/src/mark-changes/add-mark.ts:20](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/transform/src/mark-changes/add-mark.ts#L20)

Add a mark to all inline content between two positions.

Marks that are excluded by the new mark are dropped when the step is
applied (via `Mark.addToSet`), and restored when the step is inverted.
Consecutive ranges are merged into a single step.

## Parameters

| Parameter   | Type                | Description                        |
| ----------- | ------------------- | ---------------------------------- |
| `transform` | `TransformDocument` | The transform to add steps to.     |
| `from`      | `number`            | The start position of the range.   |
| `to`        | `number`            | The end position of the range.     |
| `mark`      | `Mark`              | The mark to add to inline content. |

## Returns

`void`

## Throws

When from is greater than to.
