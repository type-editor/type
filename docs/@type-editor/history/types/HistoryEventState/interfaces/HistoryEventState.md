[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/history](../../../README.md) / [types/HistoryEventState](../README.md) / HistoryEventState

# Interface: HistoryEventState

Defined in: [types/HistoryEventState.ts:9](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/history/src/types/HistoryEventState.ts#L9)

Represents the state of a history event during undo/redo operations.

## Properties

| Property                                    | Type                                                | Description                                  | Defined in                                                                                                                                                             |
| ------------------------------------------- | --------------------------------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-remaining"></a> `remaining` | [`Branch`](../../../state/Branch/classes/Branch.md) | The remaining branch after popping the event | [types/HistoryEventState.ts:11](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/history/src/types/HistoryEventState.ts#L11) |
| <a id="property-selection"></a> `selection` | `SelectionBookmark`                                 | The selection bookmark to restore            | [types/HistoryEventState.ts:15](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/history/src/types/HistoryEventState.ts#L15) |
| <a id="property-transform"></a> `transform` | `PmTransaction`                                     | The transaction containing the event steps   | [types/HistoryEventState.ts:13](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/history/src/types/HistoryEventState.ts#L13) |
