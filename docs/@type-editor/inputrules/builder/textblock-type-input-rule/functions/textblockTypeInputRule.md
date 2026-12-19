[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/inputrules](../../../README.md) / [builder/textblock-type-input-rule](../README.md) / textblockTypeInputRule

# Function: textblockTypeInputRule()

## Call Signature

```ts
function textblockTypeInputRule(regexp, config): InputRule;
```

Defined in: [builder/textblock-type-input-rule.ts:25](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/inputrules/src/builder/textblock-type-input-rule.ts#L25)

Build an input rule that changes the type of a textblock when the
matched text is typed into it. You'll usually want to start your
regexp with `^` to that it is only matched at the start of a
textblock. The optional `getAttrs` parameter can be used to compute
the new node's attributes, and works the same as in the
`wrappingInputRule` function.

Instead of positional arguments, a configuration object can be
passed. In addition to `nodeType` and `getAttrs`, it accepts the
[InputRuleOptions](../../../types/InputRuleOptions/interfaces/InputRuleOptions.md) (`undoable`, `inCode`, `inCodeMark`) that
are passed on to the created rule.

### Parameters

| Parameter | Type                                                                            |
| --------- | ------------------------------------------------------------------------------- |
| `regexp`  | `RegExp`                                                                        |
| `config`  | [`TextblockTypeInputRuleConfig`](../interfaces/TextblockTypeInputRuleConfig.md) |

### Returns

[`InputRule`](../../../InputRule/classes/InputRule.md)

## Call Signature

```ts
function textblockTypeInputRule(regexp, nodeType, getAttrs?): InputRule;
```

Defined in: [builder/textblock-type-input-rule.ts:26](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/inputrules/src/builder/textblock-type-input-rule.ts#L26)

Build an input rule that changes the type of a textblock when the
matched text is typed into it. You'll usually want to start your
regexp with `^` to that it is only matched at the start of a
textblock. The optional `getAttrs` parameter can be used to compute
the new node's attributes, and works the same as in the
`wrappingInputRule` function.

Instead of positional arguments, a configuration object can be
passed. In addition to `nodeType` and `getAttrs`, it accepts the
[InputRuleOptions](../../../types/InputRuleOptions/interfaces/InputRuleOptions.md) (`undoable`, `inCode`, `inCodeMark`) that
are passed on to the created rule.

### Parameters

| Parameter   | Type                                                                                                                     | Description                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| `regexp`    | `RegExp`                                                                                                                 | -                                        |
| `nodeType`  | `NodeType`                                                                                                               | The node type, or a configuration object |
| `getAttrs?` | \| `Readonly`&lt;`Record`&lt;`string`, `any`&gt;&gt; \| ((`match`) => `Readonly`&lt;`Record`&lt;`string`, `any`&gt;&gt;) | -                                        |

### Returns

[`InputRule`](../../../InputRule/classes/InputRule.md)
