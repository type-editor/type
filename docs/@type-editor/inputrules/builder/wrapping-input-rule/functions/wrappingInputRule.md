[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/inputrules](../../../README.md) / [builder/wrapping-input-rule](../README.md) / wrappingInputRule

# Function: wrappingInputRule()

## Call Signature

```ts
function wrappingInputRule(regexp, config): InputRule;
```

Defined in: [builder/wrapping-input-rule.ts:36](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/inputrules/src/builder/wrapping-input-rule.ts#L36)

Build an input rule for automatically wrapping a textblock when a
given string is typed. The `regexp` argument is
directly passed through to the `InputRule` constructor. You'll
probably want the regexp to start with `^`, so that the pattern can
only occur at the start of a textblock.

`nodeType` is the type of node to wrap in. If it needs attributes,
you can either pass them directly, or pass a function that will
compute them from the regular expression match.

By default, if there's a node with the same type above the newly
wrapped node, the rule will try to [join](#transform.Transform.join) those
two nodes. You can pass a join predicate, which takes a regular
expression match and the node before the wrapped node, and can
return a boolean to indicate whether a join should happen.

Instead of positional arguments, a configuration object can be
passed. In addition to `nodeType`, `getAttrs` and `joinPredicate`,
it accepts the [InputRuleOptions](../../../types/InputRuleOptions/interfaces/InputRuleOptions.md) (`undoable`, `inCode`,
`inCodeMark`) that are passed on to the created rule.

### Parameters

| Parameter | Type                                                                  |
| --------- | --------------------------------------------------------------------- |
| `regexp`  | `RegExp`                                                              |
| `config`  | [`WrappingInputRuleConfig`](../interfaces/WrappingInputRuleConfig.md) |

### Returns

[`InputRule`](../../../InputRule/classes/InputRule.md)

## Call Signature

```ts
function wrappingInputRule(regexp, nodeType, getAttrs?, joinPredicate?): InputRule;
```

Defined in: [builder/wrapping-input-rule.ts:37](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/inputrules/src/builder/wrapping-input-rule.ts#L37)

Build an input rule for automatically wrapping a textblock when a
given string is typed. The `regexp` argument is
directly passed through to the `InputRule` constructor. You'll
probably want the regexp to start with `^`, so that the pattern can
only occur at the start of a textblock.

`nodeType` is the type of node to wrap in. If it needs attributes,
you can either pass them directly, or pass a function that will
compute them from the regular expression match.

By default, if there's a node with the same type above the newly
wrapped node, the rule will try to [join](#transform.Transform.join) those
two nodes. You can pass a join predicate, which takes a regular
expression match and the node before the wrapped node, and can
return a boolean to indicate whether a join should happen.

Instead of positional arguments, a configuration object can be
passed. In addition to `nodeType`, `getAttrs` and `joinPredicate`,
it accepts the [InputRuleOptions](../../../types/InputRuleOptions/interfaces/InputRuleOptions.md) (`undoable`, `inCode`,
`inCodeMark`) that are passed on to the created rule.

### Parameters

| Parameter        | Type                                                                                                                       | Description                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `regexp`         | `RegExp`                                                                                                                   | -                                        |
| `nodeType`       | `NodeType`                                                                                                                 | The node type, or a configuration object |
| `getAttrs?`      | \| `Readonly`&lt;`Record`&lt;`string`, `any`&gt;&gt; \| ((`matches`) => `Readonly`&lt;`Record`&lt;`string`, `any`&gt;&gt;) | -                                        |
| `joinPredicate?` | (`match`, `node`) => `boolean`                                                                                             | -                                        |

### Returns

[`InputRule`](../../../InputRule/classes/InputRule.md)
