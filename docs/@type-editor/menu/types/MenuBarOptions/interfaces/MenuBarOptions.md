[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [types/MenuBarOptions](../README.md) / MenuBarOptions

# Interface: MenuBarOptions

Defined in: [packages/menu/src/types/MenuBarOptions.ts:6](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuBarOptions.ts#L6)

Configuration options for the menu bar plugin.

## Properties

| Property                                                         | Type                                                                                 | Description                                                                                                                                                  | Defined in                                                                                                                                                                      |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-content"></a> `content`                          | readonly (readonly [`MenuElement`](../../MenuElement/interfaces/MenuElement.md)[])[] | Provides the content of the menu, as a nested array to be passed to `renderGrouped`.                                                                         | [packages/menu/src/types/MenuBarOptions.ts:11](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuBarOptions.ts#L11) |
| <a id="property-floating"></a> `floating?`                       | `boolean`                                                                            | Determines whether the menu floats, i.e. whether it sticks to the top of the viewport when the editor is partially scrolled out of view. **Default** `false` | [packages/menu/src/types/MenuBarOptions.ts:26](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuBarOptions.ts#L26) |
| <a id="property-hideifitemsdisabled"></a> `hideIfItemsDisabled?` | readonly `boolean`[]                                                                 | Per-group flags (same index as `content`). If `true`, the group is hidden while any of its menu items is disabled.                                           | [packages/menu/src/types/MenuBarOptions.ts:17](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuBarOptions.ts#L17) |
| <a id="property-islegacy"></a> `isLegacy?`                       | `boolean`                                                                            | Backward compatibility flag to enable legacy menu rendering.                                                                                                 | [packages/menu/src/types/MenuBarOptions.ts:36](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuBarOptions.ts#L36) |
| <a id="property-showlabel"></a> `showLabel?`                     | `boolean`                                                                            | Determines whether to show labels for menu items (if applicable, e.g. in DropdownMenu).                                                                      | [packages/menu/src/types/MenuBarOptions.ts:31](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/types/MenuBarOptions.ts#L31) |
