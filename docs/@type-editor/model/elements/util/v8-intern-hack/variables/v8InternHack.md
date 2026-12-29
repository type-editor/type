[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/model](../../../../README.md) / [elements/util/v8-intern-hack](../README.md) / v8InternHack

# Variable: v8InternHack

```ts
const v8InternHack: (s) => string;
```

Defined in: [packages/model/src/elements/util/v8-intern-hack.ts:8](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/model/src/elements/util/v8-intern-hack.ts#L8)

V8 can leak big strings if you take a slice from them and hang on to
the slice (https://issues.chromium.org/issues/41480525). If it looks
like we're on V8 (by stack trace pattern), use such strings as an
index to an object first to intern them, avoiding leaking memory in,
for example, inverted steps stored in history.

## Parameters

| Parameter | Type     |
| --------- | -------- |
| `s`       | `string` |

## Returns

`string`
