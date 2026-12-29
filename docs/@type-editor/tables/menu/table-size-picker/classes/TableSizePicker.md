[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/tables](../../../README.md) / [menu/table-size-picker](../README.md) / TableSizePicker

# Class: TableSizePicker

Defined in: [tables/src/menu/table-size-picker.ts:94](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/tables/src/menu/table-size-picker.ts#L94)

A popup that lets the user choose the number of columns and rows of a new table
by hovering a grid of squares or by using the keyboard (arrow keys, Enter, Escape).
The grid grows when the pointer or the keyboard reaches its last column or row.

## Constructors

### Constructor

```ts
new TableSizePicker(
   view,
   anchor,
   onSelect,
   onCancel?
): TableSizePicker;
```

Defined in: [tables/src/menu/table-size-picker.ts:114](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/tables/src/menu/table-size-picker.ts#L114)

#### Parameters

| Parameter     | Type                                        |
| ------------- | ------------------------------------------- |
| `view`        | `PmEditorView`                              |
| `anchor`      | \{ `item`: `DOMRect`; `menu`: `DOMRect`; \} |
| `anchor.item` | `DOMRect`                                   |
| `anchor.menu` | `DOMRect`                                   |
| `onSelect`    | (`columns`, `rows`) => `void`               |
| `onCancel?`   | () => `void`                                |

#### Returns

`TableSizePicker`

## Accessors

### isOpen

#### Get Signature

```ts
get isOpen(): boolean;
```

Defined in: [tables/src/menu/table-size-picker.ts:155](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/tables/src/menu/table-size-picker.ts#L155)

##### Returns

`boolean`

## Methods

### close()

```ts
close(): void;
```

Defined in: [tables/src/menu/table-size-picker.ts:159](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/tables/src/menu/table-size-picker.ts#L159)

#### Returns

`void`
