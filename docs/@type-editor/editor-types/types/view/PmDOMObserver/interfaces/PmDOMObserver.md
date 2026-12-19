[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/editor-types](../../../../README.md) / [types/view/PmDOMObserver](../README.md) / PmDOMObserver

# Interface: PmDOMObserver

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:3](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L3)

## Properties

| Property                                                            | Modifier   | Type                                                                        | Defined in                                                                                                                                                                                            |
| ------------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-currentselection"></a> `currentSelection`           | `readonly` | [`PmSelectionState`](../../PmSelectionState/interfaces/PmSelectionState.md) | [packages/editor-types/src/types/view/PmDOMObserver.ts:6](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L6) |
| <a id="property-flushingsoon"></a> `flushingSoon`                   | `readonly` | `number`                                                                    | [packages/editor-types/src/types/view/PmDOMObserver.ts:4](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L4) |
| <a id="property-lastchangedtextnode"></a> `lastChangedTextNode`     | `readonly` | `Text`                                                                      | [packages/editor-types/src/types/view/PmDOMObserver.ts:5](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L5) |
| <a id="property-requiresgeckohacknode"></a> `requiresGeckoHackNode` | `readonly` | `boolean`                                                                   | [packages/editor-types/src/types/view/PmDOMObserver.ts:7](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L7) |

## Methods

### connectSelection()

```ts
connectSelection(): void;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:43](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L43)

Starts listening to selection change events.

#### Returns

`void`

---

### disconnectSelection()

```ts
disconnectSelection(): void;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:48](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L48)

Stops listening to selection change events.

#### Returns

`void`

---

### flush()

```ts
flush(): void;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:71](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L71)

Processes all pending mutations and synchronizes the editor state.
This is the main entry point for DOM change handling.

#### Returns

`void`

---

### flushSoon()

```ts
flushSoon(): void;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:13](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L13)

Schedules a flush operation to process pending mutations after a short delay.
This helps batch multiple rapid changes together for better performance.

#### Returns

`void`

---

### forceFlush()

```ts
forceFlush(always?): void;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:20](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L20)

Cancels any pending flush and immediately processes all mutations.

#### Parameters

| Parameter | Type      | Description                                      |
| --------- | --------- | ------------------------------------------------ |
| `always?` | `boolean` | If true, flush even when no flush was scheduled. |

#### Returns

`void`

---

### pendingRecords()

```ts
pendingRecords(): MutationRecord[];
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:65](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L65)

Retrieves all pending mutation records and returns the current queue.

#### Returns

`MutationRecord`[]

Array of pending mutation records

---

### setCurSelection()

```ts
setCurSelection(): void;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:59](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L59)

Updates the cached current selection from the DOM.

#### Returns

`void`

---

### start()

```ts
start(): void;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:26](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L26)

Starts observing DOM and selection changes.
This should be called when the editor becomes active.

#### Returns

`void`

---

### stop()

```ts
stop(): void;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:32](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L32)

Stops observing DOM and selection changes.
Any pending mutations are flushed asynchronously.

#### Returns

`void`

---

### stopped()

```ts
stopped<T>(f): T;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:38](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L38)

Runs the given function with the observer stopped, restarting it
afterwards. Runs the function directly when the observer isn't started.

#### Type Parameters

| Type Parameter                    |
| --------------------------------- |
| <a id="type-parameter-t"></a> `T` |

#### Parameters

| Parameter | Type      |
| --------- | --------- |
| `f`       | () => `T` |

#### Returns

`T`

---

### suppressSelectionUpdates()

```ts
suppressSelectionUpdates(): void;
```

Defined in: [packages/editor-types/src/types/view/PmDOMObserver.ts:54](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/editor-types/src/types/view/PmDOMObserver.ts#L54)

Temporarily suppresses selection updates for 50ms.
This is useful when programmatically changing the selection.

#### Returns

`void`
