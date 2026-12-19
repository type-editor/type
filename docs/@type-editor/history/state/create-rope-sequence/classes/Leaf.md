[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/history](../../../README.md) / [state/create-rope-sequence](../README.md) / Leaf

# Class: Leaf&lt;T&gt;

Defined in: [state/create-rope-sequence.ts:280](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L280)

Leaf node in the rope sequence tree structure.
Contains an array of actual elements with no child nodes.

## Extends

- `AbstractRopeSequence`&lt;`T`&gt;

## Type Parameters

| Type Parameter                    | Description                              |
| --------------------------------- | ---------------------------------------- |
| <a id="type-parameter-t"></a> `T` | The type of elements stored in this leaf |

## Implements

- [`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

## Constructors

### Constructor

```ts
new Leaf<T>(values): Leaf<T>;
```

Defined in: [state/create-rope-sequence.ts:299](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L299)

Create a new leaf node with the given values.

#### Parameters

| Parameter | Type  | Description                                 |
| --------- | ----- | ------------------------------------------- |
| `values`  | `T`[] | The array of elements to store in this leaf |

#### Returns

`Leaf`&lt;`T`&gt;

#### Overrides

`AbstractRopeSequence<T>.constructor`

## Properties

| Property                                              | Modifier                    | Type                | Default value | Description                                                                                                                                     | Overrides                                                                                                                                                                              | Inherited from                        | Defined in                                                                                                                                                                     |
| ----------------------------------------------------- | --------------------------- | ------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| <a id="property-depth"></a> `depth`                   | `public readonly`           | `0`                 | `0`           | The depth of the tree structure. Leaf nodes have depth 0, internal nodes have depth max(left.depth, right.depth) + 1.                           | [`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`depth`](../../../types/RopeSequence/interfaces/RopeSequence.md#property-depth) `AbstractRopeSequence.depth` | -                                     | [state/create-rope-sequence.ts:288](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L288) |
| <a id="property-empty"></a> `EMPTY`                   | `public static readonly`    | `Leaf`&lt;`any`&gt; | `...`         | A shared empty leaf instance for optimization purposes. Used to avoid creating multiple empty leaf objects.                                     | -                                                                                                                                                                                      | -                                     | [state/create-rope-sequence.ts:286](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L286) |
| <a id="property-good_leaf_size"></a> `GOOD_LEAF_SIZE` | `protected static readonly` | `200`               | `200`         | The maximum size for a leaf node before it should be split into an internal node. This value balances between memory efficiency and tree depth. | -                                                                                                                                                                                      | `AbstractRopeSequence.GOOD_LEAF_SIZE` | [state/create-rope-sequence.ts:23](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L23)   |

## Accessors

### length

#### Get Signature

```ts
get length(): number;
```

Defined in: [state/create-rope-sequence.ts:304](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L304)

The total number of elements in this rope sequence.

##### Returns

`number`

The total number of elements in this rope sequence.

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`length`](../../../types/RopeSequence/interfaces/RopeSequence.md#property-length)

#### Overrides

`AbstractRopeSequence.length`

## Methods

### append()

```ts
append(other): RopeSequence<T>;
```

Defined in: [state/create-rope-sequence.ts:46](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L46)

Append an array or other rope to this one, returning a new rope.

This operation is optimized to reuse existing structure when possible and only
creates new nodes as necessary. If the current rope is empty, returns the other rope.
Attempts to perform leaf-level merging before creating internal nodes.

#### Parameters

| Parameter | Type                                                                                            | Description                          |
| --------- | ----------------------------------------------------------------------------------------------- | ------------------------------------ |
| `other`   | \| `T`[] \| [`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt; | The array or rope sequence to append |

#### Returns

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

A new rope sequence containing all elements from this rope followed by elements from other

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`append`](../../../types/RopeSequence/interfaces/RopeSequence.md#append)

#### Inherited from

`AbstractRopeSequence.append`

---

### appendInner()

```ts
appendInner(other): RopeSequence<T>;
```

Defined in: [state/create-rope-sequence.ts:103](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L103)

Internal method to create an Append node combining two ropes.
Can be overridden by subclasses to implement balancing strategies.

#### Parameters

| Parameter | Type                                                                                | Description                 |
| --------- | ----------------------------------------------------------------------------------- | --------------------------- |
| `other`   | [`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt; | The rope sequence to append |

#### Returns

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

A new rope sequence combining this and other

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`appendInner`](../../../types/RopeSequence/interfaces/RopeSequence.md#appendinner)

#### Inherited from

`AbstractRopeSequence.appendInner`

---

### flatten()

```ts
flatten(): T[];
```

Defined in: [state/create-rope-sequence.ts:313](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L313)

Returns the underlying array directly since this is already a leaf node.

#### Returns

`T`[]

The array of elements in this leaf

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`flatten`](../../../types/RopeSequence/interfaces/RopeSequence.md#flatten)

#### Overrides

`AbstractRopeSequence.flatten`

---

### forEach()

```ts
forEach(
   callbackFunc,
   from?,
   to?
): void;
```

Defined in: [state/create-rope-sequence.ts:152](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L152)

Call the given function for each element between the given indices.

This is more efficient than looping over indices and calling `get`, because it doesn't
have to descend the tree for every element. The callback can return false to stop iteration early.

When from \> to, iterates in reverse order.

#### Parameters

| Parameter      | Type                              | Default value | Description                                                                    |
| -------------- | --------------------------------- | ------------- | ------------------------------------------------------------------------------ |
| `callbackFunc` | (`element`, `index`) => `boolean` | `undefined`   | Callback function to execute for each element. Return false to stop iteration. |
| `from?`        | `number`                          | `0`           | The start index (inclusive), defaults to 0                                     |
| `to?`          | `number`                          | `...`         | The end index (exclusive), defaults to the length of the rope                  |

#### Returns

`void`

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`forEach`](../../../types/RopeSequence/interfaces/RopeSequence.md#foreach)

#### Inherited from

`AbstractRopeSequence.forEach`

---

### forEachInner()

```ts
forEachInner(
   callbackFunc,
   from,
   to,
   start
): boolean;
```

Defined in: [state/create-rope-sequence.ts:317](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L317)

Internal implementation of forward forEach operation.

#### Parameters

| Parameter      | Type                              | Description                                            |
| -------------- | --------------------------------- | ------------------------------------------------------ |
| `callbackFunc` | (`element`, `index`) => `boolean` | -                                                      |
| `from`         | `number`                          | The start index within this subtree (inclusive)        |
| `to`           | `number`                          | The end index within this subtree (exclusive)          |
| `start`        | `number`                          | The offset to add to indices when calling the callback |

#### Returns

`boolean`

False if iteration was stopped early, undefined otherwise

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`forEachInner`](../../../types/RopeSequence/interfaces/RopeSequence.md#foreachinner)

#### Overrides

`AbstractRopeSequence.forEachInner`

---

### forEachInvertedInner()

```ts
forEachInvertedInner(
   callbackFunc,
   from,
   to,
   start
): boolean;
```

Defined in: [state/create-rope-sequence.ts:329](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L329)

Internal implementation of reverse forEach operation.

#### Parameters

| Parameter      | Type                              | Description                                            |
| -------------- | --------------------------------- | ------------------------------------------------------ |
| `callbackFunc` | (`element`, `index`) => `boolean` | -                                                      |
| `from`         | `number`                          | The start index within this subtree (inclusive)        |
| `to`           | `number`                          | The end index within this subtree (exclusive)          |
| `start`        | `number`                          | The offset to add to indices when calling the callback |

#### Returns

`boolean`

False if iteration was stopped early, undefined otherwise

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`forEachInvertedInner`](../../../types/RopeSequence/interfaces/RopeSequence.md#foreachinvertedinner)

#### Overrides

`AbstractRopeSequence.forEachInvertedInner`

---

### from()

```ts
protected from(values): RopeSequence<T>;
```

Defined in: [state/create-rope-sequence.ts:391](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L391)

Create a rope representing the given array, or return the rope
itself if a rope was given.

#### Parameters

| Parameter | Type                                                                                            | Description                           |
| --------- | ----------------------------------------------------------------------------------------------- | ------------------------------------- |
| `values`  | \| `T`[] \| [`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt; | The array or rope sequence to convert |

#### Returns

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

A rope sequence

#### Overrides

`AbstractRopeSequence.from`

---

### get()

```ts
get(i): T;
```

Defined in: [state/create-rope-sequence.ts:133](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L133)

Retrieve the element at the given position from this rope.

This operation has O(log n) time complexity as it needs to traverse
the tree structure to find the element.

#### Parameters

| Parameter | Type     | Description                                    |
| --------- | -------- | ---------------------------------------------- |
| `i`       | `number` | The index of the element to retrieve (0-based) |

#### Returns

`T`

The element at the specified index, or undefined if the index is out of bounds

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`get`](../../../types/RopeSequence/interfaces/RopeSequence.md#get)

#### Inherited from

`AbstractRopeSequence.get`

---

### getEmptySequence()

```ts
protected getEmptySequence(): RopeSequence<T>;
```

Defined in: [state/create-rope-sequence.ts:379](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L379)

Get an empty rope sequence of the same type.

#### Returns

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

An empty rope sequence

#### Overrides

`AbstractRopeSequence.getEmptySequence`

---

### getInner()

```ts
protected getInner(i): T;
```

Defined in: [state/create-rope-sequence.ts:375](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L375)

Retrieves an element by index directly from the values array.

#### Parameters

| Parameter | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| `i`       | `number` | The index of the element to retrieve |

#### Returns

`T`

The element at the specified index

#### Overrides

`AbstractRopeSequence.getInner`

---

### leafAppend()

```ts
leafAppend(other): RopeSequence<T>;
```

Defined in: [state/create-rope-sequence.ts:341](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L341)

Try to append another rope to this one at the leaf level.

This is an optimization that attempts to merge small sequences without creating
additional tree nodes. Returns undefined if merging is not possible.

#### Parameters

| Parameter | Type                                                                                | Description                 |
| --------- | ----------------------------------------------------------------------------------- | --------------------------- |
| `other`   | [`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt; | The rope sequence to append |

#### Returns

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

A new merged rope sequence, or undefined if leaf-level append is not possible

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`leafAppend`](../../../types/RopeSequence/interfaces/RopeSequence.md#leafappend)

#### Overrides

`AbstractRopeSequence.leafAppend`

---

### leafPrepend()

```ts
leafPrepend(other): RopeSequence<T>;
```

Defined in: [state/create-rope-sequence.ts:348](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L348)

Try to prepend another rope to this one at the leaf level.

This is an optimization that attempts to merge small sequences without creating
additional tree nodes. Returns undefined if merging is not possible.

#### Parameters

| Parameter | Type                                                                                | Description                  |
| --------- | ----------------------------------------------------------------------------------- | ---------------------------- |
| `other`   | [`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt; | The rope sequence to prepend |

#### Returns

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

A new merged rope sequence, or undefined if leaf-level prepend is not possible

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`leafPrepend`](../../../types/RopeSequence/interfaces/RopeSequence.md#leafprepend)

#### Overrides

`AbstractRopeSequence.leafPrepend`

---

### map()

```ts
map<U>(
   callbackFunc,
   from?,
   to?
): U[];
```

Defined in: [state/create-rope-sequence.ts:174](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L174)

Map the given function over the elements of the rope, producing a flat array.

Creates a new array by applying the callback function to each element in the
specified range of the rope sequence.

#### Type Parameters

| Type Parameter                    | Description                                 |
| --------------------------------- | ------------------------------------------- |
| <a id="type-parameter-u"></a> `U` | The type of elements in the resulting array |

#### Parameters

| Parameter      | Type                        | Default value | Description                                                   |
| -------------- | --------------------------- | ------------- | ------------------------------------------------------------- |
| `callbackFunc` | (`element`, `index`) => `U` | `undefined`   | Function to apply to each element                             |
| `from?`        | `number`                    | `0`           | The start index (inclusive), defaults to 0                    |
| `to?`          | `number`                    | `...`         | The end index (exclusive), defaults to the length of the rope |

#### Returns

`U`[]

A new array containing the transformed elements

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`map`](../../../types/RopeSequence/interfaces/RopeSequence.md#map)

#### Inherited from

`AbstractRopeSequence.map`

---

### prepend()

```ts
prepend(other): RopeSequence<T>;
```

Defined in: [state/create-rope-sequence.ts:88](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L88)

Prepend an array or other rope to this one, returning a new rope.

This is implemented by converting the input to a rope and appending the current rope to it.

#### Parameters

| Parameter | Type                                                                                            | Description                           |
| --------- | ----------------------------------------------------------------------------------------------- | ------------------------------------- |
| `other`   | \| `T`[] \| [`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt; | The array or rope sequence to prepend |

#### Returns

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

A new rope sequence containing all elements from other followed by elements from this rope

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`prepend`](../../../types/RopeSequence/interfaces/RopeSequence.md#prepend)

#### Inherited from

`AbstractRopeSequence.prepend`

---

### slice()

```ts
slice(from?, to?): RopeSequence<T>;
```

Defined in: [state/create-rope-sequence.ts:117](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L117)

Create a rope representing a sub-sequence of this rope.

Returns a new rope containing only the elements between the specified indices.
Indices are clamped to valid bounds automatically.

#### Parameters

| Parameter | Type     | Default value | Description                                                   |
| --------- | -------- | ------------- | ------------------------------------------------------------- |
| `from?`   | `number` | `0`           | The start index (inclusive), defaults to 0                    |
| `to?`     | `number` | `...`         | The end index (exclusive), defaults to the length of the rope |

#### Returns

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

A new rope sequence containing elements from [from, to)

#### Implementation of

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md).[`slice`](../../../types/RopeSequence/interfaces/RopeSequence.md#slice)

#### Inherited from

`AbstractRopeSequence.slice`

---

### sliceInner()

```ts
protected sliceInner(from, to): RopeSequence<T>;
```

Defined in: [state/create-rope-sequence.ts:362](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/history/src/state/create-rope-sequence.ts#L362)

Creates a slice of this leaf node.

#### Parameters

| Parameter | Type     | Description                 |
| --------- | -------- | --------------------------- |
| `from`    | `number` | The start index (inclusive) |
| `to`      | `number` | The end index (exclusive)   |

#### Returns

[`RopeSequence`](../../../types/RopeSequence/interfaces/RopeSequence.md)&lt;`T`&gt;

A new leaf containing the sliced elements, or this leaf if the range matches exactly

#### Overrides

`AbstractRopeSequence.sliceInner`
