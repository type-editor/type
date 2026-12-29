[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menubar/MenuItem](../README.md) / MenuItem

# Class: MenuItem

Defined in: [packages/menu/src/menubar/MenuItem.ts:15](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/MenuItem.ts#L15)

An icon or label that, when clicked, executes a command.

## Implements

- [`MenuElement`](../../../types/MenuElement/interfaces/MenuElement.md)

## Constructors

### Constructor

```ts
new MenuItem(spec): MenuItem;
```

Defined in: [packages/menu/src/menubar/MenuItem.ts:23](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/MenuItem.ts#L23)

Create a menu item.

#### Parameters

| Parameter | Type                                                                     | Description                        |
| --------- | ------------------------------------------------------------------------ | ---------------------------------- |
| `spec`    | [`MenuItemSpec`](../../../types/MenuItemSpec/interfaces/MenuItemSpec.md) | The spec used to create this item. |

#### Returns

`MenuItem`

## Accessors

### spec

#### Get Signature

```ts
get spec(): MenuItemSpec;
```

Defined in: [packages/menu/src/menubar/MenuItem.ts:27](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/MenuItem.ts#L27)

##### Returns

[`MenuItemSpec`](../../../types/MenuItemSpec/interfaces/MenuItemSpec.md)

## Methods

### render()

```ts
render(
   view,
   showLabel?,
   isLegacy?,
   parentMenuElement?,
   updateReturnEnabledState?
): {
  dom: HTMLElement;
  update: (state) => boolean;
};
```

Defined in: [packages/menu/src/menubar/MenuItem.ts:43](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/MenuItem.ts#L43)

Renders the menu element according to its [display
spec](#menu.MenuItemSpec.display), and adds an event handler which
executes the command when the representation is clicked.

#### Parameters

| Parameter                   | Type                                                                                    | Default value | Description                                                                                   |
| --------------------------- | --------------------------------------------------------------------------------------- | ------------- | --------------------------------------------------------------------------------------------- |
| `view`                      | `PmEditorView`                                                                          | `undefined`   | The editor view instance                                                                      |
| `showLabel?`                | `boolean`                                                                               | `false`       | Whether to show the label (if applicable)                                                     |
| `isLegacy?`                 | `boolean`                                                                               | `false`       | Backward compatibility mode                                                                   |
| `parentMenuElement?`        | [`ParentMenuElement`](../../../types/ParentMenuElement/interfaces/ParentMenuElement.md) | `undefined`   | The parent menu element to notify of updates of child elements (especially in dropdown menus) |
| `updateReturnEnabledState?` | `boolean`                                                                               | `false`       | Whether to update and return the enabled state                                                |

#### Returns

```ts
{
    dom: HTMLElement;
    update: (state) => boolean;
}
```

An object containing the DOM element and an update function

| Name       | Type                   | Defined in                                                                                                                                                              |
| ---------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dom`      | `HTMLElement`          | [packages/menu/src/menubar/MenuItem.ts:47](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/MenuItem.ts#L47) |
| `update()` | (`state`) => `boolean` | [packages/menu/src/menubar/MenuItem.ts:47](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/MenuItem.ts#L47) |

#### Implementation of

[`MenuElement`](../../../types/MenuElement/interfaces/MenuElement.md).[`render`](../../../types/MenuElement/interfaces/MenuElement.md#render)
