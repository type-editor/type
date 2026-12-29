[**Type Editor**](../../../../README.md)

---

[Type Editor](../../../../index.md) / [@type-editor/mention](../../README.md) / [types](../README.md) / MentionPluginOptions

# Interface: MentionPluginOptions

Defined in: [types.ts:14](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/types.ts#L14)

## Properties

| Property                                             | Type                                                        | Description                                                                                  | Defined in                                                                                                                         |
| ---------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-cacheduration"></a> `cacheDuration?` | `number`                                                    | How long fetched data is cached in milliseconds. Default: 5 minutes.                         | [types.ts:20](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/types.ts#L20) |
| <a id="property-nodename"></a> `nodeName?`           | `string`                                                    | Name of the mention node in the schema. Default: 'mention'                                   | [types.ts:22](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/types.ts#L22) |
| <a id="property-nomatchtext"></a> `noMatchText?`     | `string`                                                    | Text shown in the popup when no name matches (pass a translated string). Default: 'No match' | [types.ts:26](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/types.ts#L26) |
| <a id="property-triggerchar"></a> `triggerChar?`     | `string`                                                    | Character that opens the popup. Default: '@'                                                 | [types.ts:16](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/types.ts#L16) |
| <a id="property-users"></a> `users`                  | [`MentionUserSource`](../type-aliases/MentionUserSource.md) | API URI, JSON data object or async callback providing the users.                             | [types.ts:18](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/types.ts#L18) |
| <a id="property-visibleitems"></a> `visibleItems?`   | `number`                                                    | Number of entries visible in the popup before it scrolls. Default: 5                         | [types.ts:24](https://github.com/type-editor/type/blob/d97edb256c3cc56c566af431a1f8355385e201a0/packages/mention/src/types.ts#L24) |
