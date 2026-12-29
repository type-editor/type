[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/state](../../README.md) / [Transaction](../README.md) / Transaction

# Class: Transaction

Defined in: [state/src/Transaction.ts:38](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L38)

An editor state transaction, which can be applied to a state to
create an updated state. Use
[`EditorState.tr`](#state.EditorState.tr) to create an instance.

Transactions track changes to the document (they are a subclass of
[`Transform`](#transform.Transform)), but also other state changes,
like selection updates and adjustments of the set of [stored
marks](#state.EditorState.storedMarks). In addition, you can store
metadata properties in a transaction, which are extra pieces of
information that client code or plugins can use to describe what a
transaction represents, so that they can update their [own
state](#state.StateField) accordingly.

The [editor view](#view.EditorView) uses a few metadata
properties: it will attach a property `'pointer'` with the value
`true` to selection transactions directly caused by mouse or touch
input, a `'composition'` property holding an ID identifying the
composition that caused it to transactions caused by composed DOM
input, and a `'uiEvent'` property of that may be `'paste'`,
`'cut'`, or `'drop'`, `"input"` (for transactions caused by DOM input).

## Extends

- `Transform`

## Implements

- `PmTransaction`

## Constructors

### Constructor

```ts
new Transaction(state): Transaction;
```

Defined in: [state/src/Transaction.ts:68](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L68)

#### Parameters

| Parameter | Type                                                                   |
| --------- | ---------------------------------------------------------------------- |
| `state`   | [`EditorState`](../../editor-state/EditorState/classes/EditorState.md) |

#### Returns

`Transaction`

#### Overrides

`Transform.constructor`

## Properties

| Property                          | Modifier    | Type     | Inherited from   | Defined in                    |
| --------------------------------- | ----------- | -------- | ---------------- | ----------------------------- |
| <a id="property-_doc"></a> `_doc` | `protected` | `Node_2` | `Transform._doc` | transform/dist/index.d.ts:289 |

## Accessors

### before

#### Get Signature

```ts
get before(): Node_2;
```

Defined in: transform/dist/index.d.ts:295

##### Returns

`Node_2`

#### Implementation of

`PmTransaction.before`

#### Inherited from

`Transform.before`

---

### doc

#### Get Signature

```ts
get doc(): Node_2;
```

Defined in: transform/dist/index.d.ts:291

##### Returns

`Node_2`

#### Implementation of

`PmTransaction.doc`

#### Inherited from

`Transform.doc`

---

### docChanged

#### Get Signature

```ts
get docChanged(): boolean;
```

Defined in: transform/dist/index.d.ts:296

##### Returns

`boolean`

#### Implementation of

`PmTransaction.docChanged`

#### Inherited from

`Transform.docChanged`

---

### docs

#### Get Signature

```ts
get docs(): readonly Node_2[];
```

Defined in: transform/dist/index.d.ts:293

##### Returns

readonly `Node_2`[]

#### Implementation of

`PmTransaction.docs`

#### Inherited from

`Transform.docs`

---

### isGeneric

#### Get Signature

```ts
get isGeneric(): boolean;
```

Defined in: [state/src/Transaction.ts:122](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L122)

Returns true if this transaction doesn't contain any metadata,
and can thus safely be extended.

##### Returns

`boolean`

#### Implementation of

`PmTransaction.isGeneric`

---

### mapping

#### Get Signature

```ts
get mapping(): Mapping;
```

Defined in: transform/dist/index.d.ts:294

##### Returns

`Mapping`

#### Implementation of

`PmTransaction.mapping`

#### Inherited from

`Transform.mapping`

---

### scrolledIntoView

#### Get Signature

```ts
get scrolledIntoView(): boolean;
```

Defined in: [state/src/Transaction.ts:129](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L129)

True when this transaction has had `scrollIntoView` called on it.

##### Returns

`boolean`

#### Implementation of

`PmTransaction.scrolledIntoView`

---

### selection

#### Get Signature

```ts
get selection(): Selection;
```

Defined in: [state/src/Transaction.ts:96](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L96)

The transaction's current selection. This defaults to the editor
selection [mapped](#state.Selection.map) through the steps in the
transaction, but can be overwritten with
[`setSelection`](#state.Transaction.setSelection).

##### Returns

[`Selection`](../../selection/Selection/classes/Selection.md)

#### Implementation of

`PmTransaction.selection`

---

### selectionSet

#### Get Signature

```ts
get selectionSet(): boolean;
```

Defined in: [state/src/Transaction.ts:107](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L107)

Whether the selection was explicitly updated by this transaction.

##### Returns

`boolean`

#### Implementation of

`PmTransaction.selectionSet`

---

### steps

#### Get Signature

```ts
get steps(): readonly Step[];
```

Defined in: transform/dist/index.d.ts:292

##### Returns

readonly `Step`[]

#### Implementation of

`PmTransaction.steps`

#### Inherited from

`Transform.steps`

---

### storedMarks

#### Get Signature

```ts
get storedMarks(): readonly Mark[];
```

Defined in: [state/src/Transaction.ts:78](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L78)

The stored marks set by this transaction, if any.

##### Returns

readonly `Mark`[]

#### Implementation of

`PmTransaction.storedMarks`

---

### storedMarksSet

#### Get Signature

```ts
get storedMarksSet(): boolean;
```

Defined in: [state/src/Transaction.ts:114](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L114)

Whether the stored marks were explicitly set for this transaction.

##### Returns

`boolean`

#### Implementation of

`PmTransaction.storedMarksSet`

---

### time

#### Get Signature

```ts
get time(): number;
```

Defined in: [state/src/Transaction.ts:86](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L86)

The timestamp associated with this transaction, in the same
format as `Date.now()`.

##### Returns

`number`

#### Implementation of

`PmTransaction.time`

## Methods

### addMark()

```ts
addMark(
   from,
   to,
   mark
): this;
```

Defined in: transform/dist/index.d.ts:327

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `from`    | `number` |
| `to`      | `number` |
| `mark`    | `Mark`   |

#### Returns

`this`

#### Implementation of

`PmTransaction.addMark`

#### Inherited from

`Transform.addMark`

---

### addNodeMark()

```ts
addNodeMark(position, mark): this;
```

Defined in: transform/dist/index.d.ts:321

#### Parameters

| Parameter  | Type     |
| ---------- | -------- |
| `position` | `number` |
| `mark`     | `Mark`   |

#### Returns

`this`

#### Implementation of

`PmTransaction.addNodeMark`

#### Inherited from

`Transform.addNodeMark`

---

### addStep()

```ts
addStep(step, doc): void;
```

Defined in: [state/src/Transaction.ts:184](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L184)

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `step`    | `PmStep` |
| `doc`     | `Node_2` |

#### Returns

`void`

#### Implementation of

`PmTransaction.addStep`

#### Overrides

`Transform.addStep`

---

### addStoredMark()

```ts
addStoredMark(mark): Transaction;
```

Defined in: [state/src/Transaction.ts:171](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L171)

Add a mark to the set of stored marks.

#### Parameters

| Parameter | Type   |
| --------- | ------ |
| `mark`    | `Mark` |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.addStoredMark`

---

### changedRange()

```ts
changedRange(): {
  from: number;
  to: number;
};
```

Defined in: transform/dist/index.d.ts:299

#### Returns

```ts
{
    from: number;
    to: number;
}
```

| Name   | Type     | Defined in                    |
| ------ | -------- | ----------------------------- |
| `from` | `number` | transform/dist/index.d.ts:300 |
| `to`   | `number` | transform/dist/index.d.ts:301 |

#### Implementation of

`PmTransaction.changedRange`

#### Inherited from

`Transform.changedRange`

---

### clearIncompatible()

```ts
clearIncompatible(
   position,
   parentType,
   match?
): this;
```

Defined in: transform/dist/index.d.ts:329

#### Parameters

| Parameter    | Type           |
| ------------ | -------------- |
| `position`   | `number`       |
| `parentType` | `NodeType`     |
| `match?`     | `ContentMatch` |

#### Returns

`this`

#### Implementation of

`PmTransaction.clearIncompatible`

#### Inherited from

`Transform.clearIncompatible`

---

### delete()

```ts
delete(from, to): this;
```

Defined in: transform/dist/index.d.ts:306

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `from`    | `number` |
| `to`      | `number` |

#### Returns

`this`

#### Implementation of

`PmTransaction.delete`

#### Inherited from

`Transform.delete`

---

### deleteRange()

```ts
deleteRange(from, to): this;
```

Defined in: transform/dist/index.d.ts:310

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `from`    | `number` |
| `to`      | `number` |

#### Returns

`this`

#### Implementation of

`PmTransaction.deleteRange`

#### Inherited from

`Transform.deleteRange`

---

### deleteSelection()

```ts
deleteSelection(): Transaction;
```

Defined in: [state/src/Transaction.ts:236](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L236)

Delete the selection.

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.deleteSelection`

---

### ensureMarks()

```ts
ensureMarks(marks): Transaction;
```

Defined in: [state/src/Transaction.ts:161](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L161)

Make sure the current stored marks or, if that is null, the marks
at the selection, match the given set of marks. Does nothing if
this is already the case.

#### Parameters

| Parameter | Type              |
| --------- | ----------------- |
| `marks`   | readonly `Mark`[] |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.ensureMarks`

---

### getMeta()

```ts
getMeta(key): any;
```

Defined in: [state/src/Transaction.ts:287](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L287)

Retrieve a metadata property for a given name or plugin.

#### Parameters

| Parameter | Type                                                              |
| --------- | ----------------------------------------------------------------- |
| `key`     | `string` \| `PmPlugin`&lt;`any`&gt; \| `PmPluginKey`&lt;`any`&gt; |

#### Returns

`any`

#### Implementation of

`PmTransaction.getMeta`

---

### getUpdated()

```ts
getUpdated(): number;
```

Defined in: [state/src/Transaction.ts:148](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L148)

#### Returns

`number`

#### Implementation of

`PmTransaction.getUpdated`

---

### insert()

```ts
insert(pos, content): this;
```

Defined in: transform/dist/index.d.ts:307

#### Parameters

| Parameter | Type                                          |
| --------- | --------------------------------------------- |
| `pos`     | `number`                                      |
| `content` | `Node_2` \| readonly `Node_2`[] \| `Fragment` |

#### Returns

`this`

#### Implementation of

`PmTransaction.insert`

#### Inherited from

`Transform.insert`

---

### insertText()

```ts
insertText(
   text,
   from?,
   to?
): Transaction;
```

Defined in: [state/src/Transaction.ts:245](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L245)

Replace the given range, or the selection if no range is given,
with a text node containing the given string.

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `text`    | `string` |
| `from?`   | `number` |
| `to?`     | `number` |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.insertText`

---

### join()

```ts
join(pos, depth?): this;
```

Defined in: transform/dist/index.d.ts:312

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `pos`     | `number` |
| `depth?`  | `number` |

#### Returns

`this`

#### Implementation of

`PmTransaction.join`

#### Inherited from

`Transform.join`

---

### lift()

```ts
lift(range, target): this;
```

Defined in: transform/dist/index.d.ts:311

#### Parameters

| Parameter | Type        |
| --------- | ----------- |
| `range`   | `NodeRange` |
| `target`  | `number`    |

#### Returns

`this`

#### Implementation of

`PmTransaction.lift`

#### Inherited from

`Transform.lift`

---

### maybeStep()

```ts
maybeStep(step): StepResult;
```

Defined in: transform/dist/index.d.ts:298

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `step`    | `PmStep` |

#### Returns

`StepResult`

#### Implementation of

`PmTransaction.maybeStep`

#### Inherited from

`Transform.maybeStep`

---

### removeMark()

```ts
removeMark(
   from,
   to,
   mark?
): this;
```

Defined in: transform/dist/index.d.ts:328

#### Parameters

| Parameter | Type                 |
| --------- | -------------------- |
| `from`    | `number`             |
| `to`      | `number`             |
| `mark?`   | `Mark` \| `MarkType` |

#### Returns

`this`

#### Implementation of

`PmTransaction.removeMark`

#### Inherited from

`Transform.removeMark`

---

### removeNodeMark()

```ts
removeNodeMark(position, mark): this;
```

Defined in: transform/dist/index.d.ts:322

#### Parameters

| Parameter  | Type                 |
| ---------- | -------------------- |
| `position` | `number`             |
| `mark`     | `Mark` \| `MarkType` |

#### Returns

`this`

#### Implementation of

`PmTransaction.removeNodeMark`

#### Inherited from

`Transform.removeNodeMark`

---

### removeStoredMark()

```ts
removeStoredMark(mark): Transaction;
```

Defined in: [state/src/Transaction.ts:179](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L179)

Remove a mark or mark type from the set of stored marks.

#### Parameters

| Parameter | Type                 |
| --------- | -------------------- |
| `mark`    | `Mark` \| `MarkType` |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.removeStoredMark`

---

### replace()

```ts
replace(
   from,
   to?,
   slice?
): this;
```

Defined in: transform/dist/index.d.ts:304

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `from`    | `number` |
| `to?`     | `number` |
| `slice?`  | `Slice`  |

#### Returns

`this`

#### Implementation of

`PmTransaction.replace`

#### Inherited from

`Transform.replace`

---

### replaceRange()

```ts
replaceRange(
   from,
   to,
   slice
): this;
```

Defined in: transform/dist/index.d.ts:308

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `from`    | `number` |
| `to`      | `number` |
| `slice`   | `Slice`  |

#### Returns

`this`

#### Implementation of

`PmTransaction.replaceRange`

#### Inherited from

`Transform.replaceRange`

---

### replaceRangeWith()

```ts
replaceRangeWith(
   from,
   to,
   node
): this;
```

Defined in: transform/dist/index.d.ts:309

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `from`    | `number` |
| `to`      | `number` |
| `node`    | `Node_2` |

#### Returns

`this`

#### Implementation of

`PmTransaction.replaceRangeWith`

#### Inherited from

`Transform.replaceRangeWith`

---

### replaceSelection()

```ts
replaceSelection(slice): Transaction;
```

Defined in: [state/src/Transaction.ts:203](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L203)

Replace the current selection with the given slice.

#### Parameters

| Parameter | Type    |
| --------- | ------- |
| `slice`   | `Slice` |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.replaceSelection`

---

### replaceSelectionWith()

```ts
replaceSelectionWith(node, inheritMarks?): Transaction;
```

Defined in: [state/src/Transaction.ts:215](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L215)

Replace the selection with the given node. When `inheritMarks` is
true and the content is inline, it inherits the marks from the
place where it is inserted.

#### Parameters

| Parameter       | Type      | Default value |
| --------------- | --------- | ------------- |
| `node`          | `Node_2`  | `undefined`   |
| `inheritMarks?` | `boolean` | `true`        |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.replaceSelectionWith`

---

### replaceWith()

```ts
replaceWith(
   from,
   to,
   content
): this;
```

Defined in: transform/dist/index.d.ts:305

#### Parameters

| Parameter | Type                                          |
| --------- | --------------------------------------------- |
| `from`    | `number`                                      |
| `to`      | `number`                                      |
| `content` | `Node_2` \| readonly `Node_2`[] \| `Fragment` |

#### Returns

`this`

#### Implementation of

`PmTransaction.replaceWith`

#### Inherited from

`Transform.replaceWith`

---

### scrollIntoView()

```ts
scrollIntoView(): Transaction;
```

Defined in: [state/src/Transaction.ts:295](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L295)

Indicate that the editor should scroll the selection into view
when updated to the state produced by this transaction.

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.scrollIntoView`

---

### setBlockType()

```ts
setBlockType(
   from,
   to,
   type,
   attrs?
): this;
```

Defined in: transform/dist/index.d.ts:317

#### Parameters

| Parameter | Type                                                                             |
| --------- | -------------------------------------------------------------------------------- |
| `from`    | `number`                                                                         |
| `to`      | `number`                                                                         |
| `type`    | `NodeType`                                                                       |
| `attrs?`  | \| `Readonly`&lt;`Record`&lt;`string`, `any`&gt;&gt; \| ((`oldNode`) => `Attrs`) |

#### Returns

`this`

#### Implementation of

`PmTransaction.setBlockType`

#### Inherited from

`Transform.setBlockType`

---

### setDocAttribute()

```ts
setDocAttribute(attr, value): this;
```

Defined in: transform/dist/index.d.ts:320

#### Parameters

| Parameter | Type        |
| --------- | ----------- |
| `attr`    | `string`    |
| `value`   | `AttrValue` |

#### Returns

`this`

#### Implementation of

`PmTransaction.setDocAttribute`

#### Inherited from

`Transform.setDocAttribute`

---

### setMeta()

```ts
setMeta(key, value): Transaction;
```

Defined in: [state/src/Transaction.ts:279](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L279)

Store a metadata property in this transaction, keyed either by
name or by plugin.

#### Parameters

| Parameter | Type                                                              |
| --------- | ----------------------------------------------------------------- |
| `key`     | `string` \| `PmPlugin`&lt;`any`&gt; \| `PmPluginKey`&lt;`any`&gt; |
| `value`   | `any`                                                             |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.setMeta`

---

### setNodeAttribute()

```ts
setNodeAttribute(
   pos,
   attr,
   value
): this;
```

Defined in: transform/dist/index.d.ts:319

#### Parameters

| Parameter | Type        |
| --------- | ----------- |
| `pos`     | `number`    |
| `attr`    | `string`    |
| `value`   | `AttrValue` |

#### Returns

`this`

#### Implementation of

`PmTransaction.setNodeAttribute`

#### Inherited from

`Transform.setNodeAttribute`

---

### setNodeMarkup()

```ts
setNodeMarkup(
   pos,
   type?,
   attrs?,
   marks?
): this;
```

Defined in: transform/dist/index.d.ts:318

#### Parameters

| Parameter | Type                                              |
| --------- | ------------------------------------------------- |
| `pos`     | `number`                                          |
| `type?`   | `NodeType`                                        |
| `attrs?`  | `Readonly`&lt;`Record`&lt;`string`, `any`&gt;&gt; |
| `marks?`  | readonly `Mark`[]                                 |

#### Returns

`this`

#### Implementation of

`PmTransaction.setNodeMarkup`

#### Inherited from

`Transform.setNodeMarkup`

---

### setSelection()

```ts
setSelection(selection): Transaction;
```

Defined in: [state/src/Transaction.ts:137](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L137)

Update the transaction's current selection. Will determine the
selection that the editor gets when the transaction is applied.

#### Parameters

| Parameter   | Type                                                          |
| ----------- | ------------------------------------------------------------- |
| `selection` | [`Selection`](../../selection/Selection/classes/Selection.md) |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.setSelection`

---

### setStoredMarks()

```ts
setStoredMarks(marks): Transaction;
```

Defined in: [state/src/Transaction.ts:303](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L303)

Set the current stored marks.

#### Parameters

| Parameter | Type              |
| --------- | ----------------- |
| `marks`   | readonly `Mark`[] |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.setStoredMarks`

---

### setTime()

```ts
setTime(time): Transaction;
```

Defined in: [state/src/Transaction.ts:194](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L194)

Update the timestamp for the transaction.

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `time`    | `number` |

#### Returns

`Transaction`

#### Implementation of

`PmTransaction.setTime`

---

### setUpdated()

```ts
setUpdated(updated): void;
```

Defined in: [state/src/Transaction.ts:152](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/state/src/Transaction.ts#L152)

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `updated` | `number` |

#### Returns

`void`

#### Implementation of

`PmTransaction.setUpdated`

---

### split()

```ts
split(
   pos,
   depth?,
   typesAfter?
): this;
```

Defined in: transform/dist/index.d.ts:323

#### Parameters

| Parameter     | Type                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------- |
| `pos`         | `number`                                                                                 |
| `depth?`      | `number`                                                                                 |
| `typesAfter?` | \{ `attrs?`: `Readonly`&lt;`Record`&lt;`string`, `any`&gt;&gt;; `type`: `NodeType`; \}[] |

#### Returns

`this`

#### Implementation of

`PmTransaction.split`

#### Inherited from

`Transform.split`

---

### step()

```ts
step(step): this;
```

Defined in: transform/dist/index.d.ts:297

#### Parameters

| Parameter | Type     |
| --------- | -------- |
| `step`    | `PmStep` |

#### Returns

`this`

#### Implementation of

`PmTransaction.step`

#### Inherited from

`Transform.step`

---

### wrap()

```ts
wrap(range, wrappers): this;
```

Defined in: transform/dist/index.d.ts:313

#### Parameters

| Parameter  | Type                                                                                              |
| ---------- | ------------------------------------------------------------------------------------------------- |
| `range`    | `NodeRange`                                                                                       |
| `wrappers` | readonly \{ `attrs?`: `Readonly`&lt;`Record`&lt;`string`, `any`&gt;&gt;; `type`: `NodeType`; \}[] |

#### Returns

`this`

#### Implementation of

`PmTransaction.wrap`

#### Inherited from

`Transform.wrap`
