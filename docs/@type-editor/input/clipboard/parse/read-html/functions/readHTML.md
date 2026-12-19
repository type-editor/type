[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/input](../../../../README.md) / [clipboard/parse/read-html](../README.md) / readHTML

# Function: readHTML()

```ts
function readHTML(html): HTMLElement;
```

Defined in: [clipboard/parse/read-html.ts:15](https://github.com/type-editor/type/blob/8f3189c4d43b426ea05185705fb7629920a3c73f/packages/input/src/clipboard/parse/read-html.ts#L15)

Parse an HTML string into a detached document body, applying necessary wrappers
for certain elements so innerHTML works across browsers. Style sheets defined in
the pasted content are inlined so parse rules can pick them up.

## Parameters

| Parameter | Type     | Description              |
| --------- | -------- | ------------------------ |
| `html`    | `string` | The HTML string to parse |

## Returns

`HTMLElement`

An element containing the parsed HTML
