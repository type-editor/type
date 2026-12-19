[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/transform](../../README.md) / [Transform](../README.md) / TransformError

# Class: TransformError

Defined in: [packages/transform/src/Transform.ts:39](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/transform/src/Transform.ts#L39)

Error thrown when a transformation step fails.

## Extends

- `Error`

## Constructors

### Constructor

```ts
new TransformError(message): TransformError;
```

Defined in: [packages/transform/src/Transform.ts:45](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/transform/src/Transform.ts#L45)

Creates a new TransformError.

#### Parameters

| Parameter | Type     | Description                                                 |
| --------- | -------- | ----------------------------------------------------------- |
| `message` | `string` | The error message describing why the transformation failed. |

#### Returns

`TransformError`

#### Overrides

`Error.constructor`

## Properties

| Property                                | Type      | Inherited from  | Defined in                                                                                 |
| --------------------------------------- | --------- | --------------- | ------------------------------------------------------------------------------------------ |
| <a id="property-cause"></a> `cause?`    | `unknown` | `Error.cause`   | node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es2022.error.d.ts:24 |
| <a id="property-message"></a> `message` | `string`  | `Error.message` | node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1075        |
| <a id="property-name"></a> `name`       | `string`  | `Error.name`    | node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1074        |
| <a id="property-stack"></a> `stack?`    | `string`  | `Error.stack`   | node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1076        |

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
