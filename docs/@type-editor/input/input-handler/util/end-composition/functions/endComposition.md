[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/util/end-composition](../README.md) / endComposition

# Function: endComposition()

```ts
function endComposition(view, restarting?): boolean;
```

Defined in: [input-handler/util/end-composition.ts:15](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/input/src/input-handler/util/end-composition.ts#L15)

Ends the current composition, flushing any pending DOM changes and
updating the editor state as necessary.

## Parameters

| Parameter     | Type           | Default value | Description                                                |
| ------------- | -------------- | ------------- | ---------------------------------------------------------- |
| `view`        | `PmEditorView` | `undefined`   | The editor view                                            |
| `restarting?` | `boolean`      | `false`       | Whether composition is being restarted (for mark handling) |

## Returns

`boolean`

True if the editor state was updated
