[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/transform](../../../README.md) / [change-steps/RemoveNodeMarkStep](../README.md) / RemoveNodeMarkStep

# Class: RemoveNodeMarkStep

Defined in: [packages/transform/src/change-steps/RemoveNodeMarkStep.ts:23](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/RemoveNodeMarkStep.ts#L23)

A step that removes a mark from a specific node (not its content, but the node itself).

This step is used to remove marks from block-level nodes or other non-inline nodes.
Unlike RemoveMarkStep which affects inline content within a range, this step
targets a single node at a specific position and removes a mark from that node.

## Example

```typescript
// Remove a mark from the node at position 10
const step = new RemoveNodeMarkStep(10, schema.marks.highlight.create());
```

## Extends

- [`Step`](../../Step/classes/Step.md)

## Constructors

### Constructor

```ts
new RemoveNodeMarkStep(pos, mark): RemoveNodeMarkStep;
```

Defined in: [packages/transform/src/change-steps/RemoveNodeMarkStep.ts:34](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/RemoveNodeMarkStep.ts#L34)

Create a mark-removing step.

#### Parameters

| Parameter | Type     | Description                                      |
| --------- | -------- | ------------------------------------------------ |
| `pos`     | `number` | The position of the target node in the document. |
| `mark`    | `Mark`   | The mark to remove from the node.                |

#### Returns

`RemoveNodeMarkStep`

#### Overrides

[`Step`](../../Step/classes/Step.md).[`constructor`](../../Step/classes/Step.md#constructor)

## Methods

### apply()

```ts
apply(doc): StepResult;
```

Defined in: [packages/transform/src/change-steps/RemoveNodeMarkStep.ts:73](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/RemoveNodeMarkStep.ts#L73)

Apply this step to a document, removing the mark from the node at the stored position.

Creates a new version of the target node with the mark removed from its mark set,
then replaces the original node with the unmarked version using a slice-based replacement.

#### Parameters

| Parameter | Type     | Description                        |
| --------- | -------- | ---------------------------------- |
| `doc`     | `Node_2` | The document to apply the step to. |

#### Returns

[`StepResult`](../../StepResult/classes/StepResult.md)

A StepResult indicating success (with the modified document) or failure (with error message).

#### Overrides

[`Step`](../../Step/classes/Step.md).[`apply`](../../Step/classes/Step.md#apply)

---

### getMap()

```ts
getMap(): StepMap;
```

Defined in: [packages/transform/src/change-steps/Step.ts:86](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/Step.ts#L86)

Get the step map that represents the changes made by this step,
and which can be used to transform between positions in the old
and the new document.

#### Returns

[`StepMap`](../../../change-map/StepMap/classes/StepMap.md)

A StepMap describing the position changes, or StepMap.empty if no changes.

#### Inherited from

[`Step`](../../Step/classes/Step.md).[`getMap`](../../Step/classes/Step.md#getmap)

---

### invert()

```ts
invert(doc): Step;
```

Defined in: [packages/transform/src/change-steps/RemoveNodeMarkStep.ts:106](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/RemoveNodeMarkStep.ts#L106)

Create an inverted version of this step that adds the mark back.

Used for undo operations to revert the mark removal. If the mark wasn't present
on the node in the original document, the inversion is still to add it back
(since applying this step would be a no-op, inverting it should also be a no-op
when applied, which happens when adding a mark that creates no change).

#### Parameters

| Parameter | Type     | Description                               |
| --------- | -------- | ----------------------------------------- |
| `doc`     | `Node_2` | The document before the step was applied. |

#### Returns

[`Step`](../../Step/classes/Step.md)

An AddNodeMarkStep that undoes this step.

#### Throws

When there is no node at the stored position.

#### Overrides

[`Step`](../../Step/classes/Step.md).[`invert`](../../Step/classes/Step.md#invert)

---

### map()

```ts
map(mapping): Step;
```

Defined in: [packages/transform/src/change-steps/RemoveNodeMarkStep.ts:125](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/RemoveNodeMarkStep.ts#L125)

Map this step through a mappable object, adjusting the position.

Used in collaborative editing to adjust the step position when other changes
have been made to the document. Returns null if the target node was deleted.

#### Parameters

| Parameter | Type       | Description                                             |
| --------- | ---------- | ------------------------------------------------------- |
| `mapping` | `Mappable` | The mappable to apply (typically a StepMap or Mapping). |

#### Returns

[`Step`](../../Step/classes/Step.md)

A new RemoveNodeMarkStep with the mapped position, or null if the position was deleted.

#### Overrides

[`Step`](../../Step/classes/Step.md).[`map`](../../Step/classes/Step.md#map)

---

### mapFragment()

```ts
protected mapFragment(
   fragment,
   callbackFunc,
   parent
): Fragment;
```

Defined in: [packages/transform/src/change-steps/Step.ts:157](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/Step.ts#L157)

Recursively map over inline nodes in a fragment, applying a callback function.

This function walks through all nodes in a fragment and its nested content,
applying the callback function to inline nodes. Non-inline nodes are processed
recursively to handle their content, but the callback is only applied to inline nodes.

#### Parameters

| Parameter      | Type                                 | Description                                                                                                                                |
| -------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `fragment`     | `Fragment`                           | The fragment to map over.                                                                                                                  |
| `callbackFunc` | (`child`, `parent`, `i`) => `Node_2` | Function to apply to each inline node. Receives the child node, parent node, and child index as parameters and returns a transformed node. |
| `parent`       | `Node_2`                             | The parent node context for the fragment.                                                                                                  |

#### Returns

`Fragment`

A new fragment with transformed nodes, preserving the structure.

#### Inherited from

[`Step`](../../Step/classes/Step.md).[`mapFragment`](../../Step/classes/Step.md#mapfragment)

---

### merge()

```ts
merge(_other): Step;
```

Defined in: [packages/transform/src/change-steps/Step.ts:130](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/Step.ts#L130)

Try to merge this step with another one, to be applied directly
after it. Returns the merged step when possible, null if the
steps can't be merged.

#### Parameters

| Parameter | Type                                 | Description             |
| --------- | ------------------------------------ | ----------------------- |
| `_other`  | [`Step`](../../Step/classes/Step.md) | The step to merge with. |

#### Returns

[`Step`](../../Step/classes/Step.md)

The merged step, or null if the steps can't be merged.

#### Inherited from

[`Step`](../../Step/classes/Step.md).[`merge`](../../Step/classes/Step.md#merge)

---

### toJSON()

```ts
toJSON(): StepJSON;
```

Defined in: [packages/transform/src/change-steps/RemoveNodeMarkStep.ts:137](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/RemoveNodeMarkStep.ts#L137)

Serialize this step to JSON for storage or transmission.

The resulting JSON object can be deserialized using [RemoveNodeMarkStep.fromJSON](#fromjson).

#### Returns

`StepJSON`

The JSON representation of this step including stepType, pos, and mark properties.

#### Overrides

[`Step`](../../Step/classes/Step.md).[`toJSON`](../../Step/classes/Step.md#tojson)

---

### touchedMap()

```ts
touchedMap(): StepMap;
```

Defined in: [packages/transform/src/change-steps/RemoveNodeMarkStep.ts:90](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/RemoveNodeMarkStep.ts#L90)

Get a map that describes which ranges of the document this step
affects. This includes non-destructively affected ranges (such as
those with mark or attribute changes), which are not included by
[getMap](../../Step/classes/Step.md#getmap). Maps returned by this method should not be used for
position mapping, only for inspecting affected regions.

#### Returns

[`StepMap`](../../../change-map/StepMap/classes/StepMap.md)

A StepMap describing the touched ranges.

#### Overrides

[`Step`](../../Step/classes/Step.md).[`touchedMap`](../../Step/classes/Step.md#touchedmap)

---

### fromJSON()

```ts
static fromJSON(schema, json): RemoveNodeMarkStep;
```

Defined in: [packages/transform/src/change-steps/RemoveNodeMarkStep.ts:51](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/RemoveNodeMarkStep.ts#L51)

Deserialize a RemoveNodeMarkStep from its JSON representation.

Validates that the JSON contains a valid non-negative position and a mark
specification before creating the step.

#### Parameters

| Parameter | Type       | Description                                                                |
| --------- | ---------- | -------------------------------------------------------------------------- |
| `schema`  | `Schema`   | The schema to use for deserializing the mark.                              |
| `json`    | `StepJSON` | The JSON representation of the step, must include pos and mark properties. |

#### Returns

`RemoveNodeMarkStep`

A new RemoveNodeMarkStep instance constructed from the JSON data.

#### Throws

When the JSON is invalid, position is negative, or mark is missing.

#### Overrides

[`Step`](../../Step/classes/Step.md).[`fromJSON`](../../Step/classes/Step.md#fromjson)

---

### registerStep()

```ts
static registerStep(jsonId, stepClass): void;
```

Defined in: [packages/transform/src/change-steps/Step.ts:61](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/transform/src/change-steps/Step.ts#L61)

To be able to serialize steps to JSON, each step needs a string
ID to attach to its JSON representation. Use this method to
register an ID for your step classes. Try to pick something
that's unlikely to clash with steps from other modules.

#### Parameters

| Parameter   | Type                                                                | Description                                   |
| ----------- | ------------------------------------------------------------------- | --------------------------------------------- |
| `jsonId`    | `string`                                                            | -                                             |
| `stepClass` | [`StepImplementation`](../../Step/interfaces/StepImplementation.md) | The step class with a fromJSON static method. |

#### Returns

`void`

#### Throws

If the ID is already registered.

#### Inherited from

[`Step`](../../Step/classes/Step.md).[`registerStep`](../../Step/classes/Step.md#registerstep)
