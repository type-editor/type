[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/commands](../../README.md) / [auto-delete-link](../README.md) / autoDeleteLink

# Function: autoDeleteLink()

```ts
function autoDeleteLink(keyType, explicitLinkMarkType?, explicitFileLinkType?): Command;
```

Defined in: [auto-delete-link.ts:35](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/commands/src/auto-delete-link.ts#L35)

Creates a command that removes link marks from the current selection or cursor position.

If the cursor is positioned within a link (empty selection), the command will automatically
extend the selection to cover the entire linked text range before removing the link mark.
If there's an active selection, it removes the link mark from the entire selected range.

## Parameters

| Parameter               | Type                 |
| ----------------------- | -------------------- |
| `keyType`               | `AutoLinkTriggerKey` |
| `explicitLinkMarkType?` | `MarkType`           |
| `explicitFileLinkType?` | `NodeType`           |

## Returns

`Command`

A command function that can be executed on an editor state.

## Example

```typescript
// Remove link at cursor position or from selection
const command = autoDeleteLink();
command(editorState, dispatch);

// Use with custom mark type
const customCommand = autoDeleteLink(customLinkMarkType);
```
