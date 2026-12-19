[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/util/leave-composition](../README.md) / leaveComposition

# Function: leaveComposition()

```ts
function leaveComposition(view, sync?): void;
```

Defined in: [input-handler/util/leave-composition.ts:14](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/input-handler/util/leave-composition.ts#L14)

Marks the current composition as ended and processes or schedules the
handling of any pending DOM changes.

## Parameters

| Parameter | Type           | Default value | Description                                                             |
| --------- | -------------- | ------------- | ----------------------------------------------------------------------- |
| `view`    | `PmEditorView` | `undefined`   | The editor view                                                         |
| `sync?`   | `boolean`      | `false`       | If true, end the composition immediately instead of after a short delay |

## Returns

`void`
