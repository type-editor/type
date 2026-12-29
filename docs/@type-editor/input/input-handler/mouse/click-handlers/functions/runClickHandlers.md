[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/mouse/click-handlers](../README.md) / runClickHandlers

# Function: runClickHandlers()

```ts
function runClickHandlers(view, type, pos, inside, event, selectNode): boolean;
```

Defined in: [input-handler/mouse/click-handlers.ts:168](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/input-handler/mouse/click-handlers.ts#L168)

Runs the custom click handlers matching the given click type.

## Parameters

| Parameter    | Type                                        |
| ------------ | ------------------------------------------- |
| `view`       | `PmEditorView`                              |
| `type`       | [`ClickType`](../type-aliases/ClickType.md) |
| `pos`        | `number`                                    |
| `inside`     | `number`                                    |
| `event`      | `MouseEvent`                                |
| `selectNode` | `boolean`                                   |

## Returns

`boolean`

True if a handler (or default node-selection behavior) handled the click
