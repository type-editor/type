[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/history](../../../README.md) / [state/HistoryState](../README.md) / HistoryState

# Class: HistoryState

Defined in: [state/HistoryState.ts:28](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L28)

Represents the complete undo/redo history state for an editor.

This tracks both the undo (done) and redo (undone) branches, as well as
metadata about the previous transaction for determining event grouping.
Will be stored in the plugin state when the history plugin is active.

## Constructors

### Constructor

```ts
new HistoryState(
   done,
   undone,
   prevRanges,
   prevTime,
   prevComposition,
   selectionMoved
): HistoryState;
```

Defined in: [state/HistoryState.ts:46](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L46)

Creates a new history state.

#### Parameters

| Parameter         | Type                                       | Description                                                      |
| ----------------- | ------------------------------------------ | ---------------------------------------------------------------- |
| `done`            | [`Branch`](../../Branch/classes/Branch.md) | The undo history branch                                          |
| `undone`          | [`Branch`](../../Branch/classes/Branch.md) | The redo history branch                                          |
| `prevRanges`      | readonly `number`[]                        | The position ranges of the previous transaction                  |
| `prevTime`        | `number`                                   | The timestamp of the previous transaction                        |
| `prevComposition` | `number`                                   | The composition ID of the previous transaction                   |
| `selectionMoved`  | `boolean`                                  | Whether the selection was explicitly moved since the last change |

#### Returns

`HistoryState`

## Accessors

### done

#### Get Signature

```ts
get done(): Branch;
```

Defined in: [state/HistoryState.ts:72](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L72)

Gets the undo history branch.

##### Returns

[`Branch`](../../Branch/classes/Branch.md)

#### Set Signature

```ts
set done(branch): void;
```

Defined in: [state/HistoryState.ts:79](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L79)

Sets the undo history branch.

##### Parameters

| Parameter | Type                                       |
| --------- | ------------------------------------------ |
| `branch`  | [`Branch`](../../Branch/classes/Branch.md) |

##### Returns

`void`

---

### prevComposition

#### Get Signature

```ts
get prevComposition(): number;
```

Defined in: [state/HistoryState.ts:107](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L107)

Gets the composition ID of the previous transaction.

##### Returns

`number`

---

### prevRanges

#### Get Signature

```ts
get prevRanges(): readonly number[];
```

Defined in: [state/HistoryState.ts:93](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L93)

Gets the position ranges from the previous transaction.

##### Returns

readonly `number`[]

---

### prevTime

#### Get Signature

```ts
get prevTime(): number;
```

Defined in: [state/HistoryState.ts:100](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L100)

Gets the timestamp of the previous transaction.

##### Returns

`number`

---

### selectionMoved

#### Get Signature

```ts
get selectionMoved(): boolean;
```

Defined in: [state/HistoryState.ts:65](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L65)

Whether the selection was explicitly moved since the last change.
When it wasn't, undo/redo derive the selection bookmark for the
opposite branch from the changes instead of the current selection.

##### Returns

`boolean`

---

### undone

#### Get Signature

```ts
get undone(): Branch;
```

Defined in: [state/HistoryState.ts:86](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L86)

Gets the redo history branch.

##### Returns

[`Branch`](../../Branch/classes/Branch.md)

## Methods

### createClosed()

```ts
static createClosed(
   done,
   undone,
   selectionMoved?
): HistoryState;
```

Defined in: [state/HistoryState.ts:129](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L129)

Creates a closed history state, which prevents grouping with previous changes.
This is used when the history should start a new group for the next transaction.

#### Parameters

| Parameter         | Type                                       | Default value | Description                                           |
| ----------------- | ------------------------------------------ | ------------- | ----------------------------------------------------- |
| `done`            | [`Branch`](../../Branch/classes/Branch.md) | `undefined`   | The undo history branch to preserve                   |
| `undone`          | [`Branch`](../../Branch/classes/Branch.md) | `undefined`   | The redo history branch to preserve                   |
| `selectionMoved?` | `boolean`                                  | `false`       | Whether the selection was moved since the last change |

#### Returns

`HistoryState`

A new HistoryState with reset metadata to prevent grouping

---

### createEmpty()

```ts
static createEmpty(): HistoryState;
```

Defined in: [state/HistoryState.ts:116](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/HistoryState.ts#L116)

Creates an empty history state with no undo or redo history.

#### Returns

`HistoryState`

A new HistoryState with empty branches and initial metadata
