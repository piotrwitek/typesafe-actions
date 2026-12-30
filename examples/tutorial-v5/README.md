# Tutorial v5: two ways to organize actions

Both examples implement the same small todo feature. Choose [constants.ts](constants.ts) when an existing codebase shares string constants, or [creators.ts](creators.ts) when creators should be the source of the type strings. Each file is standalone and imports only `typesafe-actions`.

## Follow the constants path

1. Declare each action type as a string literal with `const`. Avoid widening it to `string` with a dynamically constructed value.
2. Pass the constants to `createAction` and collect the creators in an object. `ActionType<typeof actions>` derives the union.
3. Use `handleType` to infer the payload in each reducer handler. Use `isOfType` to narrow an action in other code.

## Follow the creators path

1. Put each type string directly in `createAction`.
2. Derive the same union with `ActionType`.
3. Pass creators to `handleAction` and `isActionOf`. Renaming a type string then requires a change in one place.

## Try either path

In a TypeScript project with `typesafe-actions` v5 installed, import `actions`, `reducer` and `describe` from either file:

```ts
const added = actions.add({ id: '1', title: 'Read the guide', done: false });
const state = reducer([], added);
const next = reducer(state, actions.toggle('1'));
const empty = reducer(next, actions.remove('1'));
// next[0].done is true, empty is [], and describe(added) returns the title.
```

Both reducers preserve the previous state. The action union also makes a wrong payload a TypeScript error. The two files are intentionally independent so you can read one from top to bottom.
