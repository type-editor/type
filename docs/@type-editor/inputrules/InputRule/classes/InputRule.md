[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/inputrules](../../README.md) / [InputRule](../README.md) / InputRule

# Class: InputRule

Defined in: [InputRule.ts:13](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/inputrules/src/InputRule.ts#L13)

Input rules are regular expressions describing a piece of text
that, when typed, causes something to happen. This might be
changing two dashes into an emdash, wrapping a paragraph starting
with `'> '` into a blockquote, or something entirely different.

## Constructors

### Constructor

```ts
new InputRule(
   match,
   handler,
   options?
): InputRule;
```

Defined in: [InputRule.ts:43](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/inputrules/src/InputRule.ts#L43)

Create an input rule. The rule applies when the user typed
something and the text directly in front of the cursor matches
`match`, which should end with `$`.

The `handler` can be a string, in which case the matched text, or
the first matched group in the regexp, is replaced by that
string.

Or it can be a function, which will be called with the match
array produced by
[`RegExp.exec`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec),
as well as the start and end of the matched range and the text
that was typed to trigger the rule (which won't be in the
document yet), and which can return a
[transaction](#state.Transaction) that describes the rule's
effect, or null to indicate the input was not handled.

#### Parameters

| Parameter  | Type                                                                                               | Description                                                              |
| ---------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `match`    | `RegExp`                                                                                           | The regular expression to match against typed text. Should end with `$`. |
| `handler`  | \| `string` \| [`InputRuleHandler`](../../types/InputRuleHandler/type-aliases/InputRuleHandler.md) | Either a replacement string or a function that returns a transaction     |
| `options?` | [`InputRuleOptions`](../../types/InputRuleOptions/interfaces/InputRuleOptions.md)                  | Additional configuration options for the rule                            |

#### Returns

`InputRule`

## Accessors

### handler

#### Get Signature

```ts
get handler(): InputRuleHandler;
```

Defined in: [InputRule.ts:61](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/inputrules/src/InputRule.ts#L61)

The handler function that applies the rule's transformation.

##### Returns

[`InputRuleHandler`](../../types/InputRuleHandler/type-aliases/InputRuleHandler.md)

---

### inCode

#### Get Signature

```ts
get inCode(): boolean | "only";
```

Defined in: [InputRule.ts:75](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/inputrules/src/InputRule.ts#L75)

Whether this rule applies inside code nodes.

##### Returns

`boolean` \| `"only"`

---

### inCodeMark

#### Get Signature

```ts
get inCodeMark(): boolean;
```

Defined in: [InputRule.ts:82](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/inputrules/src/InputRule.ts#L82)

Whether this rule applies inside code marks.

##### Returns

`boolean`

---

### match

#### Get Signature

```ts
get match(): RegExp;
```

Defined in: [InputRule.ts:54](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/inputrules/src/InputRule.ts#L54)

The regular expression pattern for this rule.

##### Returns

`RegExp`

---

### undoable

#### Get Signature

```ts
get undoable(): boolean;
```

Defined in: [InputRule.ts:68](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/inputrules/src/InputRule.ts#L68)

Whether this rule can be undone with the undoInputRule command.

##### Returns

`boolean`
