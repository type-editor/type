[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/collab](../../../README.md) / [types/ReceiveTransactionOptions](../README.md) / ReceiveTransactionOptions

# Interface: ReceiveTransactionOptions

Defined in: [types/ReceiveTransactionOptions.ts:5](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/collab/src/types/ReceiveTransactionOptions.ts#L5)

Configuration options for receiving transactions from the central authority.

## Properties

| Property                                                           | Type      | Description                                                                                                                                                                                                                                                                                                          | Defined in                                                                                                                                                                            |
| ------------------------------------------------------------------ | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-mapselectionbackward"></a> `mapSelectionBackward?` | `boolean` | When enabled (the default is `false`), if the current selection is a TextSelection, its sides are mapped with a negative bias for this transaction, so that content inserted at the cursor ends up after the cursor. Users usually prefer this, but it isn't done by default for reasons of backwards compatibility. | [types/ReceiveTransactionOptions.ts:14](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/collab/src/types/ReceiveTransactionOptions.ts#L14) |
