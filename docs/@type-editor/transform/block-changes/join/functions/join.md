[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/transform](../../../README.md) / [block-changes/join](../README.md) / join

# Function: join()

```ts
function join(transform, pos, depth): TransformDocument;
```

Defined in: [packages/transform/src/block-changes/join.ts:17](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/block-changes/join.ts#L17)

Join two blocks at the given position and depth.

## Parameters

| Parameter   | Type                | Description                         |
| ----------- | ------------------- | ----------------------------------- |
| `transform` | `TransformDocument` | The transform to apply the join to. |
| `pos`       | `number`            | The position where the join occurs. |
| `depth`     | `number`            | The depth of the join.              |

## Returns

`TransformDocument`

The transform with the join applied.
