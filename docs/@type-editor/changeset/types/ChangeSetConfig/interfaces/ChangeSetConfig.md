[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/changeset](../../../README.md) / [types/ChangeSetConfig](../README.md) / ChangeSetConfig

# Interface: ChangeSetConfig&lt;Data&gt;

Defined in: [types/ChangeSetConfig.ts:11](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/changeset/src/types/ChangeSetConfig.ts#L11)

Configuration options for a ChangeSet.

## Type Parameters

| Type Parameter                          | Description                                   |
| --------------------------------------- | --------------------------------------------- |
| <a id="type-parameter-data"></a> `Data` | The type of metadata associated with changes. |

## Properties

| Property                                        | Type                                                                         | Description                                                                     | Defined in                                                                                                                                                           |
| ----------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="property-combine"></a> `combine`         | (`dataA`, `dataB`) => `Data`                                                 | Function to combine metadata from adjacent spans. Returns null if incompatible. | [types/ChangeSetConfig.ts:15](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/changeset/src/types/ChangeSetConfig.ts#L15) |
| <a id="property-doc"></a> `doc`                 | `Node_2`                                                                     | The starting document that changes are tracked from.                            | [types/ChangeSetConfig.ts:13](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/changeset/src/types/ChangeSetConfig.ts#L13) |
| <a id="property-encoder"></a> `encoder`         | [`TokenEncoder`](../../TokenEncoder/interfaces/TokenEncoder.md)&lt;`any`&gt; | Encoder for tokenizing document content during diff operations.                 | [types/ChangeSetConfig.ts:17](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/changeset/src/types/ChangeSetConfig.ts#L17) |
| <a id="property-maxdiffsize"></a> `maxDiffSize` | `number`                                                                     | Number of insertions or deletions above which diffing is skipped.               | [types/ChangeSetConfig.ts:19](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/changeset/src/types/ChangeSetConfig.ts#L19) |
