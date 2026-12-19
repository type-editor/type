[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/schema](../../README.md) / [schema-list](../README.md) / orderedList

# Variable: orderedList

```ts
const orderedList: NodeSpec;
```

Defined in: [schema-list.ts:10](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/schema/src/schema-list.ts#L10)

An ordered list [node spec](#model.NodeSpec). Has a single
attribute, `order`, which determines the number at which the list
starts counting, and defaults to 1. Represented as an `<ol>`
element.
