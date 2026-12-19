[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/model](../../README.md) / [replace](../README.md) / ReplaceError

# Class: ReplaceError

Defined in: [packages/model/src/replace.ts:29](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/model/src/replace.ts#L29)

Error type raised by [`Node.replace`](#model.Node.replace) when
given an invalid replacement.

This error is thrown when:

- The slice's open depth is deeper than the insertion position
- The open depths are inconsistent between start and end positions
- Attempting to join incompatible node types
- The range to remove or replace is not "flat" (spans incompatible node boundaries)

## Example

```typescript
try {
    node.replace(from, to, slice);
} catch (error) {
    if (error instanceof ReplaceError) {
        console.error('Invalid replacement:', error.message);
    }
}
```

## Extends

- `Error`

## Constructors

### Constructor

```ts
new ReplaceError(message?): ReplaceError;
```

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1080

#### Parameters

| Parameter  | Type     |
| ---------- | -------- |
| `message?` | `string` |

#### Returns

`ReplaceError`

#### Inherited from

`Error.constructor`

### Constructor

```ts
new ReplaceError(message?, options?): ReplaceError;
```

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1080

#### Parameters

| Parameter  | Type           |
| ---------- | -------------- |
| `message?` | `string`       |
| `options?` | `ErrorOptions` |

#### Returns

`ReplaceError`

#### Inherited from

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
