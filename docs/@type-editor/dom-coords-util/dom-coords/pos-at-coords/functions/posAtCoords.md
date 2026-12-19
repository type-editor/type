[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/dom-coords-util](../../../README.md) / [dom-coords/pos-at-coords](../README.md) / posAtCoords

# Function: posAtCoords()

```ts
function posAtCoords(
    view,
    coords
): {
    affinity: Affinity;
    inside: number;
    pos: number;
};
```

Defined in: [dom-coords/pos-at-coords.ts:49](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/dom-coords-util/src/dom-coords/pos-at-coords.ts#L49)

Given x,y coordinates on the editor, get the corresponding position in the document.
This function handles various browser quirks and edge cases to accurately determine
the document position from screen coordinates.

## Parameters

| Parameter | Type                                                              | Description                       |
| --------- | ----------------------------------------------------------------- | --------------------------------- |
| `view`    | `PmEditorView`                                                    | The editor view                   |
| `coords`  | [`Coords`](../../../types/dom-coords/Coords/interfaces/Coords.md) | The screen coordinates to convert |

## Returns

```ts
{
    affinity: Affinity;
    inside: number;
    pos: number;
}
```

Object containing the document position, the inside information and the
affinity (which side of a line boundary the coordinates are on), or null if outside editor

| Name       | Type       | Defined in                                                                                                                                                                       |
| ---------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `affinity` | `Affinity` | [dom-coords/pos-at-coords.ts:49](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/dom-coords-util/src/dom-coords/pos-at-coords.ts#L49) |
| `inside`   | `number`   | [dom-coords/pos-at-coords.ts:49](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/dom-coords-util/src/dom-coords/pos-at-coords.ts#L49) |
| `pos`      | `number`   | [dom-coords/pos-at-coords.ts:49](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/dom-coords-util/src/dom-coords/pos-at-coords.ts#L49) |
