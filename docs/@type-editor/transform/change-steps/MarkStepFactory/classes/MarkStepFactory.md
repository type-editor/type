[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/transform](../../../README.md) / [change-steps/MarkStepFactory](../README.md) / MarkStepFactory

# Class: MarkStepFactory

Defined in: [packages/transform/src/change-steps/MarkStepFactory.ts:34](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/transform/src/change-steps/MarkStepFactory.ts#L34)

## Constructors

### Constructor

```ts
new MarkStepFactory(): MarkStepFactory;
```

#### Returns

`MarkStepFactory`

## Methods

### createAddMarkStep()

```ts
static createAddMarkStep(
   from,
   to,
   mark
): AddMarkStep;
```

Defined in: [packages/transform/src/change-steps/MarkStepFactory.ts:36](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/transform/src/change-steps/MarkStepFactory.ts#L36)

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `from`    | `number` |
| `to`      | `number` |
| `mark`    | `Mark`   |

#### Returns

[`AddMarkStep`](../../AddMarkStep/classes/AddMarkStep.md)

---

### createAddNodeMarkStep()

```ts
static createAddNodeMarkStep(pos, mark): AddNodeMarkStep;
```

Defined in: [packages/transform/src/change-steps/MarkStepFactory.ts:44](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/transform/src/change-steps/MarkStepFactory.ts#L44)

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `pos`     | `number` |
| `mark`    | `Mark`   |

#### Returns

[`AddNodeMarkStep`](../../AddNodeMarkStep/classes/AddNodeMarkStep.md)

---

### createRemoveMarkStep()

```ts
static createRemoveMarkStep(
   from,
   to,
   mark
): RemoveMarkStep;
```

Defined in: [packages/transform/src/change-steps/MarkStepFactory.ts:40](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/transform/src/change-steps/MarkStepFactory.ts#L40)

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `from`    | `number` |
| `to`      | `number` |
| `mark`    | `Mark`   |

#### Returns

[`RemoveMarkStep`](../../RemoveMarkStep/classes/RemoveMarkStep.md)

---

### createRemoveNodeMarkStep()

```ts
static createRemoveNodeMarkStep(pos, mark): RemoveNodeMarkStep;
```

Defined in: [packages/transform/src/change-steps/MarkStepFactory.ts:48](https://github.com/type-editor/type/blob/cdef553b76f7ca11016bd5af2f00d3910aad8a35/packages/transform/src/change-steps/MarkStepFactory.ts#L48)

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `pos`     | `number` |
| `mark`    | `Mark`   |

#### Returns

[`RemoveNodeMarkStep`](../../RemoveNodeMarkStep/classes/RemoveNodeMarkStep.md)
