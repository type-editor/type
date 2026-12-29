[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/model](../../../README.md) / [schema/Attribute](../README.md) / Attribute

# Class: Attribute

Defined in: [packages/model/src/schema/Attribute.ts:11](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/Attribute.ts#L11)

Represents an attribute descriptor for node and mark types.
Encapsulates attribute metadata including default values and validation logic.

## Constructors

### Constructor

```ts
new Attribute(
   typeName,
   attrName,
   options
): Attribute;
```

Defined in: [packages/model/src/schema/Attribute.ts:25](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/Attribute.ts#L25)

Creates a new Attribute descriptor.

#### Parameters

| Parameter  | Type                                                                                     | Description                                    |
| ---------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `typeName` | `string`                                                                                 | The name of the type this attribute belongs to |
| `attrName` | `string`                                                                                 | The name of this attribute                     |
| `options`  | [`PmAttributeSpec`](../../../types/schema/PmAttributeSpec/interfaces/PmAttributeSpec.md) | The attribute specification from the schema    |

#### Returns

`Attribute`

## Accessors

### default

#### Get Signature

```ts
get default(): string | number | boolean;
```

Defined in: [packages/model/src/schema/Attribute.ts:56](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/Attribute.ts#L56)

The default value for this attribute, or undefined if no default exists.

##### Returns

`string` \| `number` \| `boolean`

---

### excludeFromMarkupComparison

#### Get Signature

```ts
get excludeFromMarkupComparison(): boolean;
```

Defined in: [packages/model/src/schema/Attribute.ts:77](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/Attribute.ts#L77)

Indicates whether this attribute should be excluded from markup comparison.

##### Returns

`boolean`

---

### hasDefault

#### Get Signature

```ts
get hasDefault(): boolean;
```

Defined in: [packages/model/src/schema/Attribute.ts:63](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/Attribute.ts#L63)

Indicates whether this attribute has a default value.

##### Returns

`boolean`

---

### isRequired

#### Get Signature

```ts
get isRequired(): boolean;
```

Defined in: [packages/model/src/schema/Attribute.ts:49](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/Attribute.ts#L49)

Indicates whether this attribute is required (has no default value).

##### Returns

`boolean`

---

### validate

#### Get Signature

```ts
get validate(): (value) => void;
```

Defined in: [packages/model/src/schema/Attribute.ts:70](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/Attribute.ts#L70)

The validation function for this attribute, if any.

##### Returns

(`value`) => `void`
