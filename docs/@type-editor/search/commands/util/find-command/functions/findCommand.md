[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/search](../../../../README.md) / [commands/util/find-command](../README.md) / findCommand

# Function: findCommand()

```ts
function findCommand(wrap, dir): Command;
```

Defined in: [commands/util/find-command.ts:18](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/search/src/commands/util/find-command.ts#L18)

Factory function that creates a command for finding the next or previous search match.

## Parameters

| Parameter | Type        | Description                                         |
| --------- | ----------- | --------------------------------------------------- |
| `wrap`    | `boolean`   | Whether to wrap around at document boundaries       |
| `dir`     | `-1` \| `1` | Direction to search: 1 for forward, -1 for backward |

## Returns

`Command`

A command that finds and selects the next or previous match
