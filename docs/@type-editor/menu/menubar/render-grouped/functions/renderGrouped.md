[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [menubar/render-grouped](../README.md) / renderGrouped

# Function: renderGrouped()

```ts
function renderGrouped(
    view,
    content,
    showLabel?,
    isLegacy?,
    hideIfItemsDisabled?
): {
    dom: DocumentFragment;
    menuItems: HTMLElement[];
    update: (state) => boolean;
};
```

Defined in: [packages/menu/src/menubar/render-grouped.ts:22](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/render-grouped.ts#L22)

Render the given, possibly nested, array of menu elements into a
document fragment, placing separators between them (and ensuring no
superfluous separators appear when some of the groups turn out to
be empty).

## Parameters

| Parameter              | Type                                                                                          | Default value | Description                                                                                              |
| ---------------------- | --------------------------------------------------------------------------------------------- | ------------- | -------------------------------------------------------------------------------------------------------- |
| `view`                 | `PmEditorView`                                                                                | `undefined`   | The editor view instance                                                                                 |
| `content`              | readonly (readonly [`MenuElement`](../../../types/MenuElement/interfaces/MenuElement.md)[])[] | `undefined`   | A nested array of menu element groups to render                                                          |
| `showLabel?`           | `boolean`                                                                                     | `false`       | Whether to show labels for menu items (if applicable, e.g. in DropdownMenu)                              |
| `isLegacy?`            | `boolean`                                                                                     | `false`       | Backward compatibility mode                                                                              |
| `hideIfItemsDisabled?` | readonly `boolean`[]                                                                          | `[]`          | Per group (same index as `content`): hide the group (non-legacy only) while any of its items is disabled |

## Returns

```ts
{
  dom: DocumentFragment;
  menuItems: HTMLElement[];
  update: (state) => boolean;
}
```

An object containing the document fragment and an update function

| Name        | Type                   | Defined in                                                                                                                                                                          |
| ----------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dom`       | `DocumentFragment`     | [packages/menu/src/menubar/render-grouped.ts:26](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/render-grouped.ts#L26) |
| `menuItems` | `HTMLElement`[]        | [packages/menu/src/menubar/render-grouped.ts:26](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/render-grouped.ts#L26) |
| `update()`  | (`state`) => `boolean` | [packages/menu/src/menubar/render-grouped.ts:26](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/menubar/render-grouped.ts#L26) |
