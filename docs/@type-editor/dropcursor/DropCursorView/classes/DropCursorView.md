[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/dropcursor](../../README.md) / [DropCursorView](../README.md) / DropCursorView

# Class: DropCursorView

Defined in: [DropCursorView.ts:31](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/dropcursor/src/DropCursorView.ts#L31)

View implementation for the drop cursor plugin.
Manages the visual drop cursor element and handles drag-and-drop events.

## Constructors

### Constructor

```ts
new DropCursorView(editorView, options): DropCursorView;
```

Defined in: [DropCursorView.ts:69](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/dropcursor/src/DropCursorView.ts#L69)

Creates a new drop cursor view.

#### Parameters

| Parameter    | Type                                                                                 | Description                                 |
| ------------ | ------------------------------------------------------------------------------------ | ------------------------------------------- |
| `editorView` | `PmEditorView`                                                                       | The ProseMirror editor view instance        |
| `options`    | [`DropCursorOptions`](../../types/DropCursorOptions/interfaces/DropCursorOptions.md) | Configuration options for cursor appearance |

#### Returns

`DropCursorView`

## Properties

| Property                                      | Modifier   | Type           | Description                          | Defined in                                                                                                                                              |
| --------------------------------------------- | ---------- | -------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-editorview"></a> `editorView` | `readonly` | `PmEditorView` | The ProseMirror editor view instance | [DropCursorView.ts:69](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/dropcursor/src/DropCursorView.ts#L69) |

## Methods

### destroy()

```ts
destroy(): void;
```

Defined in: [DropCursorView.ts:82](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/dropcursor/src/DropCursorView.ts#L82)

Cleans up the drop cursor view by removing event listeners and DOM elements.
Called automatically when the plugin is destroyed.

#### Returns

`void`

---

### update()

```ts
update(editorView, prevState): void;
```

Defined in: [DropCursorView.ts:99](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/dropcursor/src/DropCursorView.ts#L99)

Updates the drop cursor when the editor state changes.
Removes the cursor if its position becomes invalid, or updates its visual position.

#### Parameters

| Parameter    | Type           | Description                                 |
| ------------ | -------------- | ------------------------------------------- |
| `editorView` | `PmEditorView` | The updated editor view                     |
| `prevState`  | `EditorState`  | The previous editor state before the update |

#### Returns

`void`
