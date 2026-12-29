[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/menu](../../../../README.md) / [menubar/util/combine-updates](../README.md) / combineUpdates

# Function: combineUpdates()

```ts
function combineUpdates(updates, nodes): (state) => boolean;
```

Defined in: [packages/menu/src/menubar/util/combine-updates.ts:11](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/menu/src/menubar/util/combine-updates.ts#L11)

Combines multiple update functions into a single update function.
Each update function controls the visibility of its corresponding node.

## Parameters

| Parameter | Type                                | Description                                              |
| --------- | ----------------------------------- | -------------------------------------------------------- |
| `updates` | readonly ((`state`) => `boolean`)[] | Array of update functions to combine                     |
| `nodes`   | readonly `HTMLElement`[]            | Array of DOM nodes corresponding to each update function |

## Returns

A combined update function that returns true if any item is visible

(`state`) => `boolean`
