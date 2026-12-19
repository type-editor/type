[**Type Editor**](../../../../../README.md)

---

[Type Editor](../../../../../index.md) / [@type-editor/transform](../../../README.md) / [change-map/DeletionInfo](../README.md) / DeletionInfo

# Enumeration: DeletionInfo

Defined in: [packages/transform/src/change-map/DeletionInfo.ts:6](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/transform/src/change-map/DeletionInfo.ts#L6)

Enum representing the type of deletion relative to a position.
Used internally to track what was deleted during mapping.

## Enumeration Members

| Enumeration Member                                | Value | Description                                            | Defined in                                                                                                                                                                                      |
| ------------------------------------------------- | ----- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="enumeration-member-across"></a> `ACROSS`   | `4`   | Content both before and after the position was deleted | [packages/transform/src/change-map/DeletionInfo.ts:12](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/transform/src/change-map/DeletionInfo.ts#L12) |
| <a id="enumeration-member-after"></a> `AFTER`     | `2`   | Content after the position was deleted                 | [packages/transform/src/change-map/DeletionInfo.ts:10](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/transform/src/change-map/DeletionInfo.ts#L10) |
| <a id="enumeration-member-before"></a> `BEFORE`   | `1`   | Content before the position was deleted                | [packages/transform/src/change-map/DeletionInfo.ts:8](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/transform/src/change-map/DeletionInfo.ts#L8)   |
| <a id="enumeration-member-side"></a> `SIDE`       | `8`   | The position itself is on the deleted side             | [packages/transform/src/change-map/DeletionInfo.ts:14](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/transform/src/change-map/DeletionInfo.ts#L14) |
| <a id="enumeration-member-unknown"></a> `UNKNOWN` | `0`   | Unknown deletion info                                  | [packages/transform/src/change-map/DeletionInfo.ts:16](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/transform/src/change-map/DeletionInfo.ts#L16) |
