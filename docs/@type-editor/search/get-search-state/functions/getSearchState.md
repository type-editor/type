[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/search](../../README.md) / [get-search-state](../README.md) / getSearchState

# Function: getSearchState()

```ts
function getSearchState(state): SearchState;
```

Defined in: [get-search-state.ts:12](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/search/src/get-search-state.ts#L12)

Get the current active search query and searched range.

## Parameters

| Parameter | Type            | Description                                    |
| --------- | --------------- | ---------------------------------------------- |
| `state`   | `PmEditorState` | The editor state to retrieve search state from |

## Returns

[`SearchState`](../../SearchState/classes/SearchState.md)

The current search state, or `undefined` if the search plugin isn't active
