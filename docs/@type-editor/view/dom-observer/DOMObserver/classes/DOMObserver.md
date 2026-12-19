[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/view](../../../README.md) / [dom-observer/DOMObserver](../README.md) / DOMObserver

# Class: DOMObserver

Defined in: [dom-observer/DOMObserver.ts:19](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L19)

Observes DOM changes and selection changes in a ProseMirror editor view.
This class bridges between native browser events and ProseMirror's state management,
ensuring that external DOM modifications are properly synchronized with the editor state.

## Implements

- `PmDOMObserver`

## Constructors

### Constructor

```ts
new DOMObserver(view, handleDOMChange): DOMObserver;
```

Defined in: [dom-observer/DOMObserver.ts:53](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L53)

Creates a new DOM observer.

#### Parameters

| Parameter         | Type                                                      | Description                                    |
| ----------------- | --------------------------------------------------------- | ---------------------------------------------- |
| `view`            | [`EditorView`](../../../EditorView/classes/EditorView.md) | The editor view to observe                     |
| `handleDOMChange` | (`from`, `to`, `typeOver`, `added`) => `void`             | Callback invoked when DOM changes are detected |

#### Returns

`DOMObserver`

## Accessors

### currentSelection

#### Get Signature

```ts
get currentSelection(): SelectionState;
```

Defined in: [dom-observer/DOMObserver.ts:84](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L84)

Gets the current cached selection state.

##### Returns

[`SelectionState`](../../SelectionState/classes/SelectionState.md)

The current selection state

#### Implementation of

`PmDOMObserver.currentSelection`

---

### flushingSoon

#### Get Signature

```ts
get flushingSoon(): number;
```

Defined in: [dom-observer/DOMObserver.ts:68](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L68)

Gets the timeout ID for pending flush operation.

##### Returns

`number`

The timeout ID, or -1 if no flush is scheduled

#### Implementation of

`PmDOMObserver.flushingSoon`

---

### lastChangedTextNode

#### Get Signature

```ts
get lastChangedTextNode(): Text;
```

Defined in: [dom-observer/DOMObserver.ts:76](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L76)

Gets the last text node that was modified.

##### Returns

`Text`

The last changed text node or null

#### Implementation of

`PmDOMObserver.lastChangedTextNode`

---

### requiresGeckoHackNode

#### Get Signature

```ts
get requiresGeckoHackNode(): boolean;
```

Defined in: [dom-observer/DOMObserver.ts:88](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L88)

##### Returns

`boolean`

#### Implementation of

`PmDOMObserver.requiresGeckoHackNode`

## Methods

### connectSelection()

```ts
connectSelection(): void;
```

Defined in: [dom-observer/DOMObserver.ts:212](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L212)

Starts listening to selection change events.

#### Returns

`void`

#### Implementation of

`PmDOMObserver.connectSelection`

---

### disconnectSelection()

```ts
disconnectSelection(): void;
```

Defined in: [dom-observer/DOMObserver.ts:220](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L220)

Stops listening to selection change events.

#### Returns

`void`

#### Implementation of

`PmDOMObserver.disconnectSelection`

---

### flush()

```ts
flush(): void;
```

Defined in: [dom-observer/DOMObserver.ts:265](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L265)

Processes all pending mutations and synchronizes the editor state.
This is the main entry point for DOM change handling.

#### Returns

`void`

#### Implementation of

`PmDOMObserver.flush`

---

### flushSoon()

```ts
flushSoon(): void;
```

Defined in: [dom-observer/DOMObserver.ts:96](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L96)

Schedules a flush operation to process pending mutations after a short delay.
This helps batch multiple rapid changes together for better performance.

#### Returns

`void`

#### Implementation of

`PmDOMObserver.flushSoon`

---

### forceFlush()

```ts
forceFlush(always?): void;
```

Defined in: [dom-observer/DOMObserver.ts:112](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L112)

Cancels any pending flush and immediately processes all mutations.

#### Parameters

| Parameter | Type      | Default value | Description                                      |
| --------- | --------- | ------------- | ------------------------------------------------ |
| `always?` | `boolean` | `false`       | If true, flush even when no flush was scheduled. |

#### Returns

`void`

#### Implementation of

`PmDOMObserver.forceFlush`

---

### pendingRecords()

```ts
pendingRecords(): MutationRecord[];
```

Defined in: [dom-observer/DOMObserver.ts:253](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L253)

Retrieves all pending mutation records and returns the current queue.

#### Returns

`MutationRecord`[]

Array of pending mutation records

#### Implementation of

`PmDOMObserver.pendingRecords`

---

### setCurSelection()

```ts
setCurSelection(): void;
```

Defined in: [dom-observer/DOMObserver.ts:245](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L245)

Updates the cached current selection from the DOM.

#### Returns

`void`

#### Implementation of

`PmDOMObserver.setCurSelection`

---

### start()

```ts
start(): void;
```

Defined in: [dom-observer/DOMObserver.ts:126](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L126)

Starts observing DOM and selection changes.
This should be called when the editor becomes active.

#### Returns

`void`

#### Implementation of

`PmDOMObserver.start`

---

### stop()

```ts
stop(): void;
```

Defined in: [dom-observer/DOMObserver.ts:177](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L177)

Stops observing DOM and selection changes.
Any pending mutations are flushed asynchronously.

#### Returns

`void`

#### Implementation of

`PmDOMObserver.stop`

---

### stopped()

```ts
stopped<T>(f): T;
```

Defined in: [dom-observer/DOMObserver.ts:161](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L161)

Runs the given function with the observer stopped, restarting it afterwards.
Does nothing special when the observer isn't currently running.

#### Type Parameters

| Type Parameter                    |
| --------------------------------- |
| <a id="type-parameter-t"></a> `T` |

#### Parameters

| Parameter | Type      | Description                                              |
| --------- | --------- | -------------------------------------------------------- |
| `f`       | () => `T` | The function to run while mutation observation is paused |

#### Returns

`T`

The return value of `f`

#### Implementation of

`PmDOMObserver.stopped`

---

### suppressSelectionUpdates()

```ts
suppressSelectionUpdates(): void;
```

Defined in: [dom-observer/DOMObserver.ts:229](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/view/src/dom-observer/DOMObserver.ts#L229)

Temporarily suppresses selection updates for 50ms.
This is useful when programmatically changing the selection.

#### Returns

`void`

#### Implementation of

`PmDOMObserver.suppressSelectionUpdates`
