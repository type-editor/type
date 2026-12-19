[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/commands](../../README.md) / [newline-in-code](../README.md) / newlineInCode

# Variable: newlineInCode

```ts
const newlineInCode: Command;
```

Defined in: [newline-in-code.ts:39](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/commands/src/newline-in-code.ts#L39)

Inserts a newline character when inside a code block.

This command allows inserting literal newline characters ("\n") within code blocks,
as opposed to the default Enter key behavior which typically creates new block nodes.
This is essential for maintaining proper code formatting where newlines are part of
the content rather than structural elements.

The command only works when:

- The selection is within a node marked as code (via `NodeSpec.code`)
- The selection head and anchor are in the same parent (not spanning blocks)

This is typically bound to the Enter key for code blocks, allowing users to
naturally add new lines within their code.

## Param

**state**

The current editor state

## Param

**dispatch**

Optional dispatch function to execute the transaction

## Returns

`true` if a newline was inserted, `false` otherwise

## Example

```typescript
// Use in a keymap to handle Enter in code blocks
const keymap = {
    Enter: chainCommands(newlineInCode, exitCode, splitBlock),
};

// Bind Shift-Enter to always insert newlines in code
const keymap = {
    'Shift-Enter': newlineInCode,
};
```
