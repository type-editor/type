[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/menu](../../../README.md) / [icons/get-icon](../README.md) / getIcon

# Function: getIcon()

```ts
function getIcon(root, icon, title, showLabel?, isLegacy?): HTMLElement;
```

Defined in: [packages/menu/src/icons/get-icon.ts:38](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/menu/src/icons/get-icon.ts#L38)

Creates an HTML element representation of an icon.
Supports three icon types: SVG-based, DOM-based, and text-based.

## Parameters

| Parameter    | Type                                               | Default value | Description                                                                 |
| ------------ | -------------------------------------------------- | ------------- | --------------------------------------------------------------------------- |
| `root`       | `Document` \| `ShadowRoot`                         | `undefined`   | The root element (Document or ShadowRoot) where the icon will be created    |
| `icon`       | [`Icon`](../../../types/Icon/type-aliases/Icon.md) | `undefined`   | The icon configuration object                                               |
| `title`      | `string`                                           | `undefined`   | The title attribute for accessibility                                       |
| `showLabel?` | `boolean`                                          | `false`       | Whether to show the label (title) alongside the icon (e.g. in DropdownMenu) |
| `isLegacy?`  | `boolean`                                          | `false`       | Backward compatibility mode                                                 |

## Returns

`HTMLElement`

An HTMLElement containing the rendered icon
