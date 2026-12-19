[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/input](../../README.md) / [InputState](../README.md) / InputState

# Class: InputState

Defined in: [InputState.ts:35](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L35)

Tracks the current input state of the editor, including keyboard, mouse,
composition events, and selection state.

## Implements

- `PmInputState`

## Constructors

### Constructor

```ts
new InputState(view): InputState;
```

Defined in: [InputState.ts:142](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L142)

#### Parameters

| Parameter | Type           |
| --------- | -------------- |
| `view`    | `PmEditorView` |

#### Returns

`InputState`

## Properties

| Property                                                                        | Modifier          | Type                                                                    | Default value | Description                                                               | Defined in                                                                                                                                   |
| ------------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-activetouch"></a> `activeTouch`                                 | `public`          | \{ `left`: `number`; `start`: `number`; `top`: `number`; \}             | `null`        | Details of the touch that may turn out to be a tap                        | [InputState.ts:106](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L106) |
| `activeTouch.left`                                                              | `public`          | `number`                                                                | `undefined`   | -                                                                         | [InputState.ts:106](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L106) |
| `activeTouch.start`                                                             | `public`          | `number`                                                                | `undefined`   | -                                                                         | [InputState.ts:106](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L106) |
| `activeTouch.top`                                                               | `public`          | `number`                                                                | `undefined`   | -                                                                         | [InputState.ts:106](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L106) |
| <a id="property-altkey"></a> `altKey`                                           | `public`          | `boolean`                                                               | `false`       | -                                                                         | [InputState.ts:90](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L90)   |
| <a id="property-composing"></a> `composing`                                     | `public`          | `boolean`                                                               | `false`       | Whether composition is currently in progress                              | [InputState.ts:122](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L122) |
| <a id="property-composingtimeout"></a> `composingTimeout`                       | `public`          | `number`                                                                | `-1`          | Timeout ID for composition end detection                                  | [InputState.ts:126](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L126) |
| <a id="property-compositionendedat"></a> `compositionEndedAt`                   | `public`          | `number`                                                                | `0`           | Timestamp (Date.now()) when composition ended                             | [InputState.ts:130](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L130) |
| <a id="property-compositionid"></a> `compositionID`                             | `public`          | `number`                                                                | `1`           | Incrementing ID for tracking composition sessions                         | [InputState.ts:132](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L132) |
| <a id="property-compositionnode"></a> `compositionNode`                         | `public`          | `Text`                                                                  | `null`        | The DOM text node currently being composed in                             | [InputState.ts:124](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L124) |
| <a id="property-compositionnodes"></a> `compositionNodes`                       | `public readonly` | `ViewDesc`[]                                                            | `[]`          | List of view descriptors affected by current composition                  | [InputState.ts:128](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L128) |
| <a id="property-compositionpendingchanges"></a> `compositionPendingChanges`     | `public`          | `number`                                                                | `0`           | Set to a composition ID when there are pending changes at compositionend  | [InputState.ts:134](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L134) |
| <a id="property-ctlkey"></a> `ctlKey`                                           | `public`          | `boolean`                                                               | `false`       | -                                                                         | [InputState.ts:89](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L89)   |
| <a id="property-domchangecount"></a> `domChangeCount`                           | `public`          | `number`                                                                | `0`           | Counter for DOM changes, used to detect when changes occur                | [InputState.ts:136](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L136) |
| <a id="property-hideselectionguard"></a> `hideSelectionGuard`                   | `public`          | () => `void`                                                            | `null`        | Function to call to remove the selection hiding guard                     | [InputState.ts:138](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L138) |
| <a id="property-lastchromedelete"></a> `lastChromeDelete`                       | `public`          | `number`                                                                | `0`           | Timestamp of last Chrome delete operation                                 | [InputState.ts:120](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L120) |
| <a id="property-lasteventtype"></a> `lastEventType`                             | `public`          | `string`                                                                | `null`        | The type of the last event processed                                      | [InputState.ts:140](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L140) |
| <a id="property-lastfocus"></a> `lastFocus`                                     | `public`          | `number`                                                                | `0`           | Timestamp of last focus event                                             | [InputState.ts:116](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L116) |
| <a id="property-lastiosenter"></a> `lastIOSEnter`                               | `public`          | `number`                                                                | `0`           | Timestamp of last Enter key press on iOS                                  | [InputState.ts:112](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L112) |
| <a id="property-lastiosenterfallbacktimeout"></a> `lastIOSEnterFallbackTimeout` | `public`          | `number`                                                                | `-1`          | Timeout ID for iOS Enter key fallback handling                            | [InputState.ts:114](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L114) |
| <a id="property-lastkey"></a> `lastKey`                                         | `public`          | `string`                                                                | `null`        | The last key that was pressed                                             | [InputState.ts:98](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L98)   |
| <a id="property-lastkeycode"></a> `lastKeyCode`                                 | `public`          | `number`                                                                | `null`        | @deprecated('Use lastKey instead')                                        | [InputState.ts:96](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L96)   |
| <a id="property-lastkeycodetime"></a> `lastKeyCodeTime`                         | `public`          | `number`                                                                | `0`           | Timestamp of the last keydown event                                       | [InputState.ts:100](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L100) |
| <a id="property-lastkeydispatched"></a> `lastKeyDispatched`                     | `public`          | `boolean`                                                               | `false`       | Whether a synthetic key event was already dispatched for the last keydown | [InputState.ts:102](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L102) |
| <a id="property-lastselectionorigin"></a> `lastSelectionOrigin`                 | `public`          | `string`                                                                | `null`        | Origin of the last selection change (e.g., 'key', 'pointer')              | [InputState.ts:108](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L108) |
| <a id="property-lastselectiontime"></a> `lastSelectionTime`                     | `public`          | `number`                                                                | `0`           | Timestamp of the last selection change                                    | [InputState.ts:110](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L110) |
| <a id="property-lasttouch"></a> `lastTouch`                                     | `public`          | `number`                                                                | `0`           | Timestamp of last touch event                                             | [InputState.ts:118](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L118) |
| <a id="property-metakey"></a> `metaKey`                                         | `public`          | `boolean`                                                               | `false`       | -                                                                         | [InputState.ts:91](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L91)   |
| <a id="property-mousedown"></a> `mouseDown`                                     | `public`          | [`MouseDown`](../../input-handler/mouse/MouseDown/classes/MouseDown.md) | `null`        | Current mouse down operation, if any                                      | [InputState.ts:93](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L93)   |
| <a id="property-mouseselecting"></a> `mouseSelecting`                           | `public`          | \{ `affinity`: `-1` \| `0` \| `1`; `pos`: `number`; \}                  | `null`        | Set during a selection change originated by mouse handling                | [InputState.ts:104](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L104) |
| `mouseSelecting.affinity`                                                       | `public`          | `-1` \| `0` \| `1`                                                      | `undefined`   | -                                                                         | [InputState.ts:104](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L104) |
| `mouseSelecting.pos`                                                            | `public`          | `number`                                                                | `undefined`   | -                                                                         | [InputState.ts:104](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L104) |
| <a id="property-shiftkey"></a> `shiftKey`                                       | `public`          | `boolean`                                                               | `false`       | Whether the Shift key is currently pressed                                | [InputState.ts:88](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L88)   |

## Methods

### destroyInput()

```ts
destroyInput(): void;
```

Defined in: [InputState.ts:204](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L204)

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

Defined in: [InputState.ts:237](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L237)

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

Defined in: [InputState.ts:217](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L217)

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

Defined in: [InputState.ts:150](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/InputState.ts#L150)

Initializes input handling for an editor view by registering all necessary
event handlers on the editor's DOM element.

#### Returns

`void`

#### Implementation of

`PmInputState.initInput`
