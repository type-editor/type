[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/model](../../../README.md) / elements/util/v8-intern-hack

# elements/util/v8-intern-hack

## Variables

<table>
<thead>
<tr>
<th>Variable</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[v8InternHack](variables/v8InternHack.md)

</td>
<td>

V8 can leak big strings if you take a slice from them and hang on to
the slice (https://issues.chromium.org/issues/41480525). If it looks
like we're on V8 (by stack trace pattern), use such strings as an
index to an object first to intern them, avoiding leaking memory in,
for example, inverted steps stored in history.

</td>
</tr>
</tbody>
</table>
