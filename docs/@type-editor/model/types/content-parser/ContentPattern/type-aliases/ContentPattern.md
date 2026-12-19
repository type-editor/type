[**Type Editor**](../../../../../../README.md)

---

[Type Editor](../../../../../../index.md) / [@type-editor/model](../../../../README.md) / [types/content-parser/ContentPattern](../README.md) / ContentPattern

# Type Alias: ContentPattern

```ts
type ContentPattern =
    | {
          exprs: ContentPattern[];
          type: 'choice';
      }
    | {
          exprs: ContentPattern[];
          type: 'seq';
      }
    | {
          expr: ContentPattern;
          type: 'plus';
      }
    | {
          expr: ContentPattern;
          type: 'star';
      }
    | {
          expr: ContentPattern;
          type: 'opt';
      }
    | {
          expr: ContentPattern;
          max: number;
          min: number;
          type: 'range';
      }
    | {
          type: 'name';
          value: NodeType;
      };
```

Defined in: [packages/model/src/types/content-parser/ContentPattern.ts:7](https://github.com/type-editor/type/blob/391ee84fef06ff13f03a2ed021069ef16c0fee2d/packages/model/src/types/content-parser/ContentPattern.ts#L7)

Expression types representing different patterns in content expressions.
These form the abstract syntax tree of a parsed content expression.

## Union Members

### Type Literal

```ts
{
  exprs: ContentPattern[];
  type: "choice";
}
```

Choice between multiple expressions (e.g., "a | b")

---

### Type Literal

```ts
{
  exprs: ContentPattern[];
  type: "seq";
}
```

Sequence of expressions (e.g., "a b c")

---

### Type Literal

```ts
{
    expr: ContentPattern;
    type: 'plus';
}
```

One or more repetitions (e.g., "a+")

---

### Type Literal

```ts
{
    expr: ContentPattern;
    type: 'star';
}
```

Zero or more repetitions (e.g., "a*")

---

### Type Literal

```ts
{
    expr: ContentPattern;
    type: 'opt';
}
```

Optional expression (e.g., "a?")

---

### Type Literal

```ts
{
    expr: ContentPattern;
    max: number;
    min: number;
    type: 'range';
}
```

Ranged repetition (e.g., "a{2,5}")

---

### Type Literal

```ts
{
    type: 'name';
    value: NodeType;
}
```

Named node type or group reference
