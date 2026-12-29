[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/model](../../../README.md) / [schema/ValidationError](../README.md) / ValidationError

# Class: ValidationError

Defined in: [packages/model/src/schema/ValidationError.ts:4](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/ValidationError.ts#L4)

The type of error that indicates a failed attribute validation.

## Extends

- `Error`

## Constructors

### Constructor

```ts
new ValidationError(message, cause?): ValidationError;
```

Defined in: [packages/model/src/schema/ValidationError.ts:18](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/ValidationError.ts#L18)

Creates a validation error.

#### Parameters

| Parameter | Type     | Description                                   |
| --------- | -------- | --------------------------------------------- |
| `message` | `string` | The error message                             |
| `cause?`  | `Error`  | The wrapped exception of another type, if any |

#### Returns

`ValidationError`

#### Overrides

`Error.constructor`

## Properties

| Property                                | Modifier          | Type     | Description                                                                         | Overrides     | Inherited from  | Defined in                                                                                                                                                                            |
| --------------------------------------- | ----------------- | -------- | ----------------------------------------------------------------------------------- | ------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-cause"></a> `cause?`    | `public readonly` | `Error`  | If this error wraps an exception of another type, it is available in this property. | `Error.cause` | -               | [packages/model/src/schema/ValidationError.ts:10](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/model/src/schema/ValidationError.ts#L10) |
| <a id="property-message"></a> `message` | `public`          | `string` | -                                                                                   | -             | `Error.message` | node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1075                                                                                                   |
| <a id="property-name"></a> `name`       | `public`          | `string` | -                                                                                   | -             | `Error.name`    | node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1074                                                                                                   |
| <a id="property-stack"></a> `stack?`    | `public`          | `string` | -                                                                                   | -             | `Error.stack`   | node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1076                                                                                                   |

## Methods

### isError()

```ts
static isError(error): error is Error;
```

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.esnext.error.d.ts:21

Indicates whether the argument provided is a built-in Error instance or not.

#### Parameters

| Parameter | Type      |
| --------- | --------- |
| `error`   | `unknown` |

#### Returns

`error is Error`

#### Inherited from

`Error.isError`
