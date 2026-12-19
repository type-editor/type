[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/inputrules](../../README.md) / builder/textblock-type-input-rule

# builder/textblock-type-input-rule

## Interfaces

<table>
<thead>
<tr>
<th>Interface</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[TextblockTypeInputRuleConfig](interfaces/TextblockTypeInputRuleConfig.md)

</td>
<td>

Configuration object for [textblockTypeInputRule](functions/textblockTypeInputRule.md).

</td>
</tr>
</tbody>
</table>

## Functions

<table>
<thead>
<tr>
<th>Function</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[textblockTypeInputRule](functions/textblockTypeInputRule.md)

</td>
<td>

Build an input rule that changes the type of a textblock when the
matched text is typed into it. You'll usually want to start your
regexp with `^` to that it is only matched at the start of a
textblock. The optional `getAttrs` parameter can be used to compute
the new node's attributes, and works the same as in the
`wrappingInputRule` function.

Instead of positional arguments, a configuration object can be
passed. In addition to `nodeType` and `getAttrs`, it accepts the
[InputRuleOptions](../../types/InputRuleOptions/interfaces/InputRuleOptions.md) (`undoable`, `inCode`, `inCodeMark`) that
are passed on to the created rule.

</td>
</tr>
</tbody>
</table>
