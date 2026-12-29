[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/menu](../../../../README.md) / [menubar/dropdown/Dropdown](../README.md) / Dropdown

# Class: Dropdown

Defined in: [packages/menu/src/menubar/dropdown/Dropdown.ts:19](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L19)

A drop-down menu, displayed as a label with a downwards-pointing
triangle to the right of it.

## Implements

- [`MenuElement`](../../../../types/MenuElement/interfaces/MenuElement.md)
- [`ParentMenuElement`](../../../../types/ParentMenuElement/interfaces/ParentMenuElement.md)

## Constructors

### Constructor

```ts
new Dropdown(content, options?): Dropdown;
```

Defined in: [packages/menu/src/menubar/dropdown/Dropdown.ts:46](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L46)

Create a dropdown wrapping the elements.

#### Parameters

| Parameter  | Type                                                                                                                                                               | Description                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `content`  | \| [`MenuElement`](../../../../types/MenuElement/interfaces/MenuElement.md) \| readonly [`MenuElement`](../../../../types/MenuElement/interfaces/MenuElement.md)[] | A single menu element or array of menu elements to display in the dropdown |
| `options?` | [`DropdownMenuOptions`](../../../../types/DropdownMenuOptions/interfaces/DropdownMenuOptions.md)                                                                   | Configuration options for the dropdown appearance and behavior             |

#### Returns

`Dropdown`

## Properties

| Property                            | Modifier             | Type                                                                                | Defined in                                                                                                                                                                                |
| ----------------------------------- | -------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-items"></a> `items` | `protected readonly` | readonly [`MenuElement`](../../../../types/MenuElement/interfaces/MenuElement.md)[] | [packages/menu/src/menubar/dropdown/Dropdown.ts:21](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L21) |

## Accessors

### content

#### Get Signature

```ts
get content(): readonly MenuElement[];
```

Defined in: [packages/menu/src/menubar/dropdown/Dropdown.ts:52](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L52)

##### Returns

readonly [`MenuElement`](../../../../types/MenuElement/interfaces/MenuElement.md)[]

---

### options

#### Get Signature

```ts
get options(): DropdownMenuOptions;
```

Defined in: [packages/menu/src/menubar/dropdown/Dropdown.ts:56](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L56)

##### Returns

[`DropdownMenuOptions`](../../../../types/DropdownMenuOptions/interfaces/DropdownMenuOptions.md)

## Methods

### destroy()

```ts
destroy(): void;
```

Defined in: [packages/menu/src/menubar/dropdown/Dropdown.ts:157](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L157)

Clean up event listeners and references to prevent memory leaks.
Should be called when the dropdown is no longer needed.

#### Returns

`void`

---

### notifySubElementIsActive()

```ts
notifySubElementIsActive(menuItemSpec): void;
```

Defined in: [packages/menu/src/menubar/dropdown/Dropdown.ts:137](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L137)

#### Parameters

| Parameter      | Type                                                                        |
| -------------- | --------------------------------------------------------------------------- |
| `menuItemSpec` | [`MenuItemSpec`](../../../../types/MenuItemSpec/interfaces/MenuItemSpec.md) |

#### Returns

`void`

#### Implementation of

[`ParentMenuElement`](../../../../types/ParentMenuElement/interfaces/ParentMenuElement.md).[`notifySubElementIsActive`](../../../../types/ParentMenuElement/interfaces/ParentMenuElement.md#notifysubelementisactive)

---

### render()

```ts
render(editorView): {
  dom: HTMLElement;
  update: (state) => boolean;
};
```

Defined in: [packages/menu/src/menubar/dropdown/Dropdown.ts:66](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L66)

Render the dropdown menu and sub-items.

#### Parameters

| Parameter    | Type           | Description              |
| ------------ | -------------- | ------------------------ |
| `editorView` | `PmEditorView` | The editor view instance |

#### Returns

```ts
{
    dom: HTMLElement;
    update: (state) => boolean;
}
```

An object containing the DOM element and an update function

| Name       | Type                   | Defined in                                                                                                                                                                                  |
| ---------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dom`      | `HTMLElement`          | [packages/menu/src/menubar/dropdown/Dropdown.ts:132](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L132) |
| `update()` | (`state`) => `boolean` | [packages/menu/src/menubar/dropdown/Dropdown.ts:133](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/dropdown/Dropdown.ts#L133) |

#### Implementation of

[`MenuElement`](../../../../types/MenuElement/interfaces/MenuElement.md).[`render`](../../../../types/MenuElement/interfaces/MenuElement.md#render)
