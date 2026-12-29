[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [types/MenuElement](../README.md) / MenuElement

# Interface: MenuElement

Defined in: [packages/menu/src/types/MenuElement.ts:10](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuElement.ts#L10)

The types defined in this module aren't the only thing you can
display in your menu. Anything that conforms to this interface can
be put into a menu structure.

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

Defined in: [packages/menu/src/types/MenuElement.ts:25](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuElement.ts#L25)

Render the element for display in the menu. Must return a DOM
element and a function that can be used to update the element to
a new state. The `update` function must return false if the
update hid the entire element.

#### Parameters

| Parameter                   | Type                                                                           | Description                                                                                   |
| --------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `view`                      | `PmEditorView`                                                                 | The editor view instance                                                                      |
| `showLabel?`                | `boolean`                                                                      | Whether to show the label (if applicable, e.g. in DropdownMenu)                               |
| `isLegacy?`                 | `boolean`                                                                      | Backward compatibility mode                                                                   |
| `parentMenuElement?`        | [`ParentMenuElement`](../../ParentMenuElement/interfaces/ParentMenuElement.md) | The parent menu element to notify of updates of child elements (especially in dropdown menus) |
| `updateReturnEnabledState?` | `boolean`                                                                      | Whether to update and return the enabled state                                                |

#### Returns

```ts
{
    dom: HTMLElement;
    update: (state) => boolean;
}
```

An object containing the DOM element and an update function

| Name       | Type                   | Defined in                                                                                                                                                                |
| ---------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dom`      | `HTMLElement`          | [packages/menu/src/types/MenuElement.ts:29](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuElement.ts#L29) |
| `update()` | (`state`) => `boolean` | [packages/menu/src/types/MenuElement.ts:29](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuElement.ts#L29) |
