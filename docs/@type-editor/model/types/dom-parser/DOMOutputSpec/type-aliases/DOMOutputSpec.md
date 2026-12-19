[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/model](../../../../README.md) / [types/dom-parser/DOMOutputSpec](../README.md) / DOMOutputSpec

# Type Alias: DOMOutputSpec

```ts
type DOMOutputSpec =
    | Element
    | {
          contentDOM?: Element;
          dom: Element;
      }
    | DOMOutputSpecArray;
```

Defined in: [packages/model/src/types/dom-parser/DOMOutputSpec.ts:23](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/model/src/types/dom-parser/DOMOutputSpec.ts#L23)

A description of a DOM structure. Can be either a DOM element, a
`{dom, contentDOM}` object, or an array.

An array describes a DOM element. The first value in the array
should be of type string and is the name of the DOM element, optionally
prefixed by a namespace URL and a space. If the second element is
plain object, it is interpreted as a set of attributes for the
element. Any elements after that (including the 2nd if it's not an
attribute object) are interpreted as children of the DOM elements,
and must either be valid `DOMOutputSpec` values, strings (for text
nodes), or the number zero.

The number zero (pronounced "hole") is used to indicate the place
where a node's child nodes should be inserted. If it occurs in an
output spec, it should be the only child element in its parent
node.
