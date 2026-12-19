[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/markdown](../../../README.md) / [to-markdown/MarkdownSerializerState](../README.md) / MarkdownSerializerState

# Class: MarkdownSerializerState

Defined in: [to-markdown/MarkdownSerializerState.ts:15](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L15)

This is an object used to track state and expose
methods related to markdown serialization. Instances are passed to
node and mark serialization methods (see `toMarkdown`).

## Constructors

### Constructor

```ts
new MarkdownSerializerState(
   nodes,
   marks,
   options
): MarkdownSerializerState;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:43](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L43)

Create a new serializer state for tracking the markdown serialization process.

#### Parameters

| Parameter | Type                                                                                                                   | Description                                                         |
| --------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `nodes`   | `Record`&lt;`string`, [`NodeSerializerFunc`](../../../types/NodeSerializerFunc/type-aliases/NodeSerializerFunc.md)&gt; | A record mapping node type names to their serializer functions      |
| `marks`   | `Record`&lt;`string`, [`MarkSerializerSpec`](../../../types/MarkSerializerSpec/interfaces/MarkSerializerSpec.md)&gt;   | A record mapping mark type names to their serializer specifications |
| `options` | [`MarkdownSerializerOptions`](../../../types/MarkdownSerializerOptions/interfaces/MarkdownSerializerOptions.md)        | Configuration options for the serializer behavior                   |

#### Returns

`MarkdownSerializerState`

## Accessors

### closed

#### Get Signature

```ts
get closed(): Node_2;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:69](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L69)

##### Returns

`Node_2`

---

### inAutolink

#### Get Signature

```ts
get inAutolink(): boolean;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:73](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L73)

##### Returns

`boolean`

#### Set Signature

```ts
set inAutolink(inAutolink): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:77](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L77)

##### Parameters

| Parameter    | Type      |
| ------------ | --------- |
| `inAutolink` | `boolean` |

##### Returns

`void`

---

### out

#### Get Signature

```ts
get out(): string;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:61](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L61)

##### Returns

`string`

#### Set Signature

```ts
set out(out): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:65](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L65)

##### Parameters

| Parameter | Type     |
| --------- | -------- |
| `out`     | `string` |

##### Returns

`void`

## Methods

### atBlank()

```ts
atBlank(): boolean;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:133](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L133)

Check if the output is currently at a blank position (empty or ends with newline).

#### Returns

`boolean`

True if the output is empty or ends with a newline

---

### closeBlock()

```ts
closeBlock(node): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:171](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L171)

Close the block for the given node.

#### Parameters

| Parameter | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| `node`    | `Node_2` | The node whose block is being closed |

#### Returns

`void`

---

### ensureNewLine()

```ts
ensureNewLine(): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:140](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L140)

Ensure the current content ends with a newline.

#### Returns

`void`

---

### esc()

```ts
esc(str, startOfLine?): string;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:365](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L365)

Escape the given string so that it can safely appear in Markdown
content. If `startOfLine` is true, also escape characters that
have special meaning only at the start of the line.

#### Parameters

| Parameter      | Type      | Default value | Description                                             |
| -------------- | --------- | ------------- | ------------------------------------------------------- |
| `str`          | `string`  | `undefined`   | The string to escape                                    |
| `startOfLine?` | `boolean` | `false`       | Whether to also escape start-of-line special characters |

#### Returns

`string`

The escaped string

---

### flushClose()

```ts
flushClose(size?): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:86](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L86)

Flush a closed block, adding blank lines as needed.

#### Parameters

| Parameter | Type     | Default value | Description                                   |
| --------- | -------- | ------------- | --------------------------------------------- |
| `size?`   | `number` | `2`           | The number of blank lines to add (default: 2) |

#### Returns

`void`

---

### getEnclosingWhitespace()

```ts
getEnclosingWhitespace(text): {
  leading?: string;
  trailing?: string;
};
```

Defined in: [to-markdown/MarkdownSerializerState.ts:445](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L445)

Get leading and trailing whitespace from a string. Values of
leading or trailing property of the return object will be undefined
if there is no match.

#### Parameters

| Parameter | Type     | Description                         |
| --------- | -------- | ----------------------------------- |
| `text`    | `string` | The text to extract whitespace from |

#### Returns

```ts
{
  leading?: string;
  trailing?: string;
}
```

An object containing the leading and trailing whitespace (if any)

| Name        | Type     | Defined in                                                                                                                                                                                        |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `leading?`  | `string` | [to-markdown/MarkdownSerializerState.ts:445](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L445) |
| `trailing?` | `string` | [to-markdown/MarkdownSerializerState.ts:445](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L445) |

---

### markString()

```ts
markString(
   mark,
   open,
   parent,
   index
): string;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:428](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L428)

Get the markdown string for a given opening or closing mark.

#### Parameters

| Parameter | Type      | Description                                                 |
| --------- | --------- | ----------------------------------------------------------- |
| `mark`    | `Mark`    | The mark to get the string for                              |
| `open`    | `boolean` | Whether to get the opening (true) or closing (false) string |
| `parent`  | `Node_2`  | The parent node containing the marked content               |
| `index`   | `number`  | The index of the marked content within its parent           |

#### Returns

`string`

The markdown string for the mark

---

### quote()

```ts
quote(str): string;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:398](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L398)

Wrap a string with appropriate quote characters.
Chooses double quotes, single quotes, or parentheses based on the content.

#### Parameters

| Parameter | Type     | Description         |
| --------- | -------- | ------------------- |
| `str`     | `string` | The string to quote |

#### Returns

`string`

The quoted string

---

### renderContent()

```ts
renderContent(parent): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:204](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L204)

Render the contents of `parent` as block nodes.

#### Parameters

| Parameter | Type     | Description                                     |
| --------- | -------- | ----------------------------------------------- |
| `parent`  | `Node_2` | The parent node whose children will be rendered |

#### Returns

`void`

---

### renderInline()

```ts
renderInline(parent, fromBlockStart?): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:216](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L216)

Render the contents of `parent` as inline content.

#### Parameters

| Parameter         | Type      | Default value | Description                                            |
| ----------------- | --------- | ------------- | ------------------------------------------------------ |
| `parent`          | `Node_2`  | `undefined`   | The parent node whose inline content will be rendered  |
| `fromBlockStart?` | `boolean` | `true`        | Whether rendering starts from the beginning of a block |

#### Returns

`void`

---

### renderList()

```ts
renderList(
   node,
   delim,
   firstDelim
): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:331](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L331)

Render a node's content as a list. `delim` should be the extra
indentation added to all lines except the first in an item,
`firstDelim` is a function going from an item index to a
delimiter for the first line of the item.

#### Parameters

| Parameter    | Type                  | Description                                                           |
| ------------ | --------------------- | --------------------------------------------------------------------- |
| `node`       | `Node_2`              | The list node to render                                               |
| `delim`      | `string`              | The delimiter/indentation for continuation lines                      |
| `firstDelim` | (`index`) => `string` | A function that returns the delimiter for the first line of each item |

#### Returns

`void`

---

### repeat()

```ts
repeat(str, n): string;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:415](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L415)

Repeat the given string `n` times.

#### Parameters

| Parameter | Type     | Description                              |
| --------- | -------- | ---------------------------------------- |
| `str`     | `string` | The string to repeat                     |
| `n`       | `number` | The number of times to repeat the string |

#### Returns

`string`

The repeated string

---

### text()

```ts
text(text, escape?): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:182](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L182)

Add the given text to the document. When escape is not `false`,
it will be escaped.

#### Parameters

| Parameter | Type      | Default value | Description                                                   |
| --------- | --------- | ------------- | ------------------------------------------------------------- |
| `text`    | `string`  | `undefined`   | The text content to add                                       |
| `escape?` | `boolean` | `true`        | Whether to escape special Markdown characters (default: true) |

#### Returns

`void`

---

### wrapBlock()

```ts
wrapBlock(
   delim,
   firstDelim,
   node,
   callbackFunc
): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:116](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L116)

Render a block, prefixing each line with `delim`, and the first
line in `firstDelim`. `node` should be the node that is closed at
the end of the block, and `callbackFunc` is a function that renders the
content of the block.

#### Parameters

| Parameter      | Type         | Description                                             |
| -------------- | ------------ | ------------------------------------------------------- |
| `delim`        | `string`     | The delimiter to prefix to each line                    |
| `firstDelim`   | `string`     | The delimiter for the first line (uses `delim` if null) |
| `node`         | `Node_2`     | The node being wrapped                                  |
| `callbackFunc` | () => `void` | A function that renders the block content               |

#### Returns

`void`

---

### write()

```ts
write(content?): void;
```

Defined in: [to-markdown/MarkdownSerializerState.ts:153](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/markdown/src/to-markdown/MarkdownSerializerState.ts#L153)

Prepare the state for writing output (closing closed paragraphs,
adding delimiters, and so on), and then optionally add content
(unescaped) to the output.

#### Parameters

| Parameter  | Type     | Description                                       |
| ---------- | -------- | ------------------------------------------------- |
| `content?` | `string` | Optional content to add to the output (unescaped) |

#### Returns

`void`
