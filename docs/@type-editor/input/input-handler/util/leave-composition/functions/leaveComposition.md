[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/util/leave-composition](../README.md) / leaveComposition

# Function: leaveComposition()

```ts
function leaveComposition(view, sync?): void;
```

Defined in: [input-handler/util/leave-composition.ts:14](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/input-handler/util/leave-composition.ts#L14)

Marks the current composition as ended and processes or schedules the
handling of any pending DOM changes.

## Parameters

| Parameter | Type           | Default value | Description                                                             |
| --------- | -------------- | ------------- | ----------------------------------------------------------------------- |
| `view`    | `PmEditorView` | `undefined`   | The editor view                                                         |
| `sync?`   | `boolean`      | `false`       | If true, end the composition immediately instead of after a short delay |

## Returns

`void`
