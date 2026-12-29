[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [input-handler/mouse/MouseDown](../README.md) / MouseDown

# Class: MouseDown

Defined in: [input-handler/mouse/MouseDown.ts:40](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/input/src/input-handler/mouse/MouseDown.ts#L40)

Manages a mouse press in the editor. Creates the editor selection for the
pressed position (and for the positions the mouse is dragged over), unless
the press may start dragging a node or the selected content.

## Implements

- `PmMouseDown`

## Constructors

### Constructor

```ts
new MouseDown(
   view,
   startPos,
   event,
   type
): MouseDown;
```

Defined in: [input-handler/mouse/MouseDown.ts:75](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/input/src/input-handler/mouse/MouseDown.ts#L75)

#### Parameters

| Parameter  | Type                                                          | Description                                          |
| ---------- | ------------------------------------------------------------- | ---------------------------------------------------- |
| `view`     | `PmEditorView`                                                | The editor view                                      |
| `startPos` | [`MousePos`](../interfaces/MousePos.md)                       | The document position where the mouse press occurred |
| `event`    | `MouseEvent`                                                  | The mousedown event                                  |
| `type`     | [`ClickType`](../../click-handlers/type-aliases/ClickType.md) | Whether this is a single, double, or triple click    |

#### Returns

`MouseDown`

## Accessors

### mightDrag

#### Get Signature

```ts
get mightDrag(): boolean | DragInfo;
```

Defined in: [input-handler/mouse/MouseDown.ts:113](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/input/src/input-handler/mouse/MouseDown.ts#L113)

Information about a potential drag operation

##### Returns

`boolean` \| `DragInfo`

#### Implementation of

`PmMouseDown.mightDrag`

## Methods

### done()

```ts
done(): void;
```

Defined in: [input-handler/mouse/MouseDown.ts:121](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/input/src/input-handler/mouse/MouseDown.ts#L121)

Cleans up the mouse down state, removing event listeners and
restoring DOM attributes that were modified for dragging.

#### Returns

`void`

#### Implementation of

`PmMouseDown.done`
