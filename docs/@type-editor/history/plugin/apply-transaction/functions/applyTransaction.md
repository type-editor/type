[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/history](../../../README.md) / [plugin/apply-transaction](../README.md) / applyTransaction

# Function: applyTransaction()

```ts
function applyTransaction(history, state, transaction, options): HistoryState;
```

Defined in: [plugin/apply-transaction.ts:40](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/plugin/apply-transaction.ts#L40)

Applies a transaction to the history state, updating the undo/redo stacks appropriately.

## Parameters

| Parameter     | Type                                                                                             | Description                   |
| ------------- | ------------------------------------------------------------------------------------------------ | ----------------------------- |
| `history`     | [`HistoryState`](../../../state/HistoryState/classes/HistoryState.md)                            | The current history state     |
| `state`       | `PmEditorState`                                                                                  | The current editor state      |
| `transaction` | `PmTransaction`                                                                                  | The transaction to apply      |
| `options`     | `Required`&lt;[`HistoryOptions`](../../../types/HistoryOptions/interfaces/HistoryOptions.md)&gt; | History configuration options |

## Returns

[`HistoryState`](../../../state/HistoryState/classes/HistoryState.md)

The updated history state
