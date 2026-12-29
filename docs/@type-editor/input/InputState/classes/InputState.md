[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/input](../../README.md) / [InputState](../README.md) / InputState

# Class: InputState

Defined in: [InputState.ts:35](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L35)

Tracks the current input state of the editor, including keyboard, mouse,
composition events, and selection state.

## Implements

- `PmInputState`

## Constructors

### Constructor

```ts
new InputState(view): InputState;
```

Defined in: [InputState.ts:143](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L143)

#### Parameters

| Parameter | Type           |
| --------- | -------------- |
| `view`    | `PmEditorView` |

#### Returns

`InputState`

## Properties

| Property                                                                        | Modifier          | Type                                                                    | Default value | Description                                                               | Defined in                                                                                                                                   |
| ------------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-activetouch"></a> `activeTouch`                                 | `public`          | \{ `left`: `number`; `start`: `number`; `top`: `number`; \}             | `null`        | Details of the touch that may turn out to be a tap                        | [InputState.ts:107](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L107) |
| `activeTouch.left`                                                              | `public`          | `number`                                                                | `undefined`   | -                                                                         | [InputState.ts:107](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L107) |
| `activeTouch.start`                                                             | `public`          | `number`                                                                | `undefined`   | -                                                                         | [InputState.ts:107](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L107) |
| `activeTouch.top`                                                               | `public`          | `number`                                                                | `undefined`   | -                                                                         | [InputState.ts:107](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L107) |
| <a id="property-altkey"></a> `altKey`                                           | `public`          | `boolean`                                                               | `false`       | -                                                                         | [InputState.ts:91](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L91)   |
| <a id="property-composing"></a> `composing`                                     | `public`          | `boolean`                                                               | `false`       | Whether composition is currently in progress                              | [InputState.ts:123](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L123) |
| <a id="property-composingtimeout"></a> `composingTimeout`                       | `public`          | `number`                                                                | `-1`          | Timeout ID for composition end detection                                  | [InputState.ts:127](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L127) |
| <a id="property-compositionendedat"></a> `compositionEndedAt`                   | `public`          | `number`                                                                | `0`           | Timestamp (Date.now()) when composition ended                             | [InputState.ts:131](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L131) |
| <a id="property-compositionid"></a> `compositionID`                             | `public`          | `number`                                                                | `1`           | Incrementing ID for tracking composition sessions                         | [InputState.ts:133](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L133) |
| <a id="property-compositionnode"></a> `compositionNode`                         | `public`          | `Text`                                                                  | `null`        | The DOM text node currently being composed in                             | [InputState.ts:125](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L125) |
| <a id="property-compositionnodes"></a> `compositionNodes`                       | `public readonly` | `ViewDesc`[]                                                            | `[]`          | List of view descriptors affected by current composition                  | [InputState.ts:129](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L129) |
| <a id="property-compositionpendingchanges"></a> `compositionPendingChanges`     | `public`          | `number`                                                                | `0`           | Set to a composition ID when there are pending changes at compositionend  | [InputState.ts:135](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L135) |
| <a id="property-ctlkey"></a> `ctlKey`                                           | `public`          | `boolean`                                                               | `false`       | -                                                                         | [InputState.ts:90](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L90)   |
| <a id="property-domchangecount"></a> `domChangeCount`                           | `public`          | `number`                                                                | `0`           | Counter for DOM changes, used to detect when changes occur                | [InputState.ts:137](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L137) |
| <a id="property-hideselectionguard"></a> `hideSelectionGuard`                   | `public`          | () => `void`                                                            | `null`        | Function to call to remove the selection hiding guard                     | [InputState.ts:139](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L139) |
| <a id="property-lastchromedelete"></a> `lastChromeDelete`                       | `public`          | `number`                                                                | `0`           | Timestamp of last Chrome delete operation                                 | [InputState.ts:121](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L121) |
| <a id="property-lasteventtype"></a> `lastEventType`                             | `public`          | `string`                                                                | `null`        | The type of the last event processed                                      | [InputState.ts:141](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L141) |
| <a id="property-lastfocus"></a> `lastFocus`                                     | `public`          | `number`                                                                | `0`           | Timestamp of last focus event                                             | [InputState.ts:117](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L117) |
| <a id="property-lastiosenter"></a> `lastIOSEnter`                               | `public`          | `number`                                                                | `0`           | Timestamp of last Enter key press on iOS                                  | [InputState.ts:113](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L113) |
| <a id="property-lastiosenterfallbacktimeout"></a> `lastIOSEnterFallbackTimeout` | `public`          | `number`                                                                | `-1`          | Timeout ID for iOS Enter key fallback handling                            | [InputState.ts:115](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L115) |
| <a id="property-lastkey"></a> `lastKey`                                         | `public`          | `string`                                                                | `null`        | The last key that was pressed                                             | [InputState.ts:99](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L99)   |
| <a id="property-lastkeycode"></a> `lastKeyCode`                                 | `public`          | `number`                                                                | `null`        | @deprecated('Use lastKey instead')                                        | [InputState.ts:97](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L97)   |
| <a id="property-lastkeycodetime"></a> `lastKeyCodeTime`                         | `public`          | `number`                                                                | `0`           | Timestamp of the last keydown event                                       | [InputState.ts:101](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L101) |
| <a id="property-lastkeydispatched"></a> `lastKeyDispatched`                     | `public`          | `boolean`                                                               | `false`       | Whether a synthetic key event was already dispatched for the last keydown | [InputState.ts:103](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L103) |
| <a id="property-lastselectionorigin"></a> `lastSelectionOrigin`                 | `public`          | `string`                                                                | `null`        | Origin of the last selection change (e.g., 'key', 'pointer')              | [InputState.ts:109](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L109) |
| <a id="property-lastselectiontime"></a> `lastSelectionTime`                     | `public`          | `number`                                                                | `0`           | Timestamp of the last selection change                                    | [InputState.ts:111](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L111) |
| <a id="property-lasttouch"></a> `lastTouch`                                     | `public`          | `number`                                                                | `0`           | Timestamp of last touch event                                             | [InputState.ts:119](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L119) |
| <a id="property-metakey"></a> `metaKey`                                         | `public`          | `boolean`                                                               | `false`       | -                                                                         | [InputState.ts:92](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L92)   |
| <a id="property-mousedown"></a> `mouseDown`                                     | `public`          | [`MouseDown`](../../input-handler/mouse/MouseDown/classes/MouseDown.md) | `null`        | Current mouse down operation, if any                                      | [InputState.ts:94](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L94)   |
| <a id="property-mouseselecting"></a> `mouseSelecting`                           | `public`          | \{ `affinity`: `-1` \| `0` \| `1`; `pos`: `number`; \}                  | `null`        | Set during a selection change originated by mouse handling                | [InputState.ts:105](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L105) |
| `mouseSelecting.affinity`                                                       | `public`          | `-1` \| `0` \| `1`                                                      | `undefined`   | -                                                                         | [InputState.ts:105](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L105) |
| `mouseSelecting.pos`                                                            | `public`          | `number`                                                                | `undefined`   | -                                                                         | [InputState.ts:105](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L105) |
| <a id="property-shiftkey"></a> `shiftKey`                                       | `public`          | `boolean`                                                               | `false`       | Whether the Shift key is currently pressed                                | [InputState.ts:89](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L89)   |

## Methods

### destroyInput()

```ts
destroyInput(): void;
```

Defined in: [InputState.ts:205](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L205)

Cleans up all input-related resources and event listeners when destroying a view.

#### Returns

`void`

#### Implementation of

`PmInputState.destroyInput`

---

### dispatchEvent()

```ts
dispatchEvent(event): void;
```

Defined in: [InputState.ts:238](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L238)

Dispatches a DOM event to the appropriate handler. First checks custom
handlers, then falls back to default handlers if the view is editable.

#### Parameters

| Parameter | Type    | Description               |
| --------- | ------- | ------------------------- |
| `event`   | `Event` | The DOM event to dispatch |

#### Returns

`void`

#### Implementation of

`PmInputState.dispatchEvent`

---

### ensureListeners()

```ts
ensureListeners(): void;
```

Defined in: [InputState.ts:218](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L218)

Ensures that any custom event handlers defined via handleDOMEvents prop
are properly registered on the editor's DOM element.

#### Returns

`void`

#### Implementation of

`PmInputState.ensureListeners`

---

### initInput()

```ts
initInput(): void;
```

Defined in: [InputState.ts:151](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/input/src/InputState.ts#L151)

Initializes input handling for an editor view by registering all necessary
event handlers on the editor's DOM element.

#### Returns

`void`

#### Implementation of

`PmInputState.initInput`
