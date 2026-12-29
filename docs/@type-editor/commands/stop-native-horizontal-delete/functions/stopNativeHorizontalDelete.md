[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/commands](../../README.md) / [stop-native-horizontal-delete](../README.md) / stopNativeHorizontalDelete

# Function: stopNativeHorizontalDelete()

```ts
function stopNativeHorizontalDelete(view, direction): boolean;
```

Defined in: [stop-native-horizontal-delete.ts:33](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/commands/src/stop-native-horizontal-delete.ts#L33)

Prevents native browser delete behavior when deleting non-text nodes.

Handles deletion of atomic nodes (like images, widgets) by creating a proper
transaction instead of letting the browser handle it natively.

## Parameters

| Parameter   | Type           | Description                                                                |
| ----------- | -------------- | -------------------------------------------------------------------------- |
| `view`      | `PmEditorView` | The EditorView instance                                                    |
| `direction` | `Direction`    | Direction of deletion: -1 for backward (backspace), 1 for forward (delete) |

## Returns

`boolean`

True if deletion was handled, false to allow native behavior
