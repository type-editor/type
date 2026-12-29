[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/model](../../../../README.md) / [types/schema/AttributeSpec](../README.md) / AttributeSpec

# Interface: AttributeSpec

Defined in: [packages/model/src/types/schema/AttributeSpec.ts:5](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/types/schema/AttributeSpec.ts#L5)

Used to [define](#model.NodeSpec.attrs) attributes on nodes or
marks.

## Properties

| Property                                   | Type                              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Defined in                                                                                                                                                                                    |
| ------------------------------------------ | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-default"></a> `default?`   | `any`                             | The default value for this attribute, to use when no explicit value is provided. Attributes that have no default must be provided whenever a node or mark of a type that has them is created.                                                                                                                                                                                                                                                                                                                                                    | [packages/model/src/types/schema/AttributeSpec.ts:12](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/types/schema/AttributeSpec.ts#L12) |
| <a id="property-validate"></a> `validate?` | `string` \| ((`value`) => `void`) | A function or type name used to validate values of this attribute. This will be used when initializing a node or mark with this attribute and when running [`Node.check`](#model.Node.check). When a function, it should raise an exception of type `ValidationError` if the value isn't of the expected type or shape. When a string, it should be a `\|`-separated string of primitive types (`"number"`, `"string"`, `"boolean"`, `"null"`, and `"undefined"`), and the library will raise an error when the value is not one of those types. | [packages/model/src/types/schema/AttributeSpec.ts:25](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/types/schema/AttributeSpec.ts#L25) |
