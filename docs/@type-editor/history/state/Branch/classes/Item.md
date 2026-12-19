[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/history](../../../README.md) / [state/Branch](../README.md) / Item

# Class: Item

Defined in: [state/Branch.ts:24](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/Branch.ts#L24)

Represents a single item in the history branch.

An item can contain a step (an actual change), a position map (for tracking position changes),
and optionally a selection bookmark (marking the start of an event).

## Constructors

### Constructor

```ts
new Item(
   map,
   step?,
   selection?,
   mirrorOffset?
): Item;
```

Defined in: [state/Branch.ts:41](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/Branch.ts#L41)

Creates a new history item.

#### Parameters

| Parameter       | Type                | Description                                                                                                                                                            |
| --------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `map`           | `PmStepMap`         | The (forward) step map for this item                                                                                                                                   |
| `step?`         | `PmStep`            | The inverted step (optional)                                                                                                                                           |
| `selection?`    | `SelectionBookmark` | If non-null, this item is the start of a group, and this selection is the starting selection for the group (the one that was active before the first step was applied) |
| `mirrorOffset?` | `number`            | If this item is the inverse of a previous mapping on the stack, this points at the inverse's offset                                                                    |

#### Returns

`Item`

## Accessors

### map

#### Get Signature

```ts
get map(): PmStepMap;
```

Defined in: [state/Branch.ts:54](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/Branch.ts#L54)

Gets the position map for this item.

##### Returns

`PmStepMap`

---

### mirrorOffset

#### Get Signature

```ts
get mirrorOffset(): number;
```

Defined in: [state/Branch.ts:75](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/Branch.ts#L75)

Gets the mirror offset for this item, if any.

##### Returns

`number`

---

### selection

#### Get Signature

```ts
get selection(): SelectionBookmark;
```

Defined in: [state/Branch.ts:68](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/Branch.ts#L68)

Gets the selection bookmark for this item, if any.

##### Returns

`SelectionBookmark`

---

### step

#### Get Signature

```ts
get step(): PmStep;
```

Defined in: [state/Branch.ts:61](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/Branch.ts#L61)

Gets the step (change) for this item, if any.

##### Returns

`PmStep`

## Methods

### merge()

```ts
merge(other): Item;
```

Defined in: [state/Branch.ts:88](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/history/src/state/Branch.ts#L88)

Attempts to merge this item with another item.

Two items can be merged if both have steps, and the other item doesn't mark
the start of a new event (no selection).

#### Parameters

| Parameter | Type   | Description            |
| --------- | ------ | ---------------------- |
| `other`   | `Item` | The item to merge with |

#### Returns

`Item`

A new merged item, or undefined if merging is not possible
