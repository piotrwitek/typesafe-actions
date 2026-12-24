<div align="center">

# typesafe-actions

Typesafe utilities designed to reduce types **verbosity**
and **complexity** in Redux Architecture.

_This library is part of the [React & Redux TypeScript Guide](https://github.com/piotrwitek/react-redux-typescript-guide)_ ecosystem :book:  

[![Latest Stable Version](https://img.shields.io/npm/v/typesafe-actions.svg)](https://www.npmjs.com/package/typesafe-actions)
[![NPM Downloads](https://img.shields.io/npm/dm/typesafe-actions.svg)](https://www.npmjs.com/package/typesafe-actions)
[![NPM Downloads](https://img.shields.io/npm/dt/typesafe-actions.svg)](https://www.npmjs.com/package/typesafe-actions)
[![Bundlephobia Size](https://img.shields.io/bundlephobia/minzip/typesafe-actions.svg)](https://www.npmjs.com/package/typesafe-actions)

[![Build Status](https://semaphoreci.com/api/v1/piotrekwitek/typesafe-actions/branches/master/shields_badge.svg)](https://semaphoreci.com/piotrekwitek/typesafe-actions)
[![Dependency Status](https://img.shields.io/david/piotrwitek/typesafe-actions.svg)](https://david-dm.org/piotrwitek/typesafe-actions)
[![License](https://img.shields.io/npm/l/typesafe-actions.svg?style=flat)](https://david-dm.org/piotrwitek/typesafe-actions?type=peer)
[![Join the community on Spectrum](https://withspectrum.github.io/badge/badge.svg)](https://spectrum.chat/typesafe-actions)

_Found it useful? Want more updates?_

[**Show your support by giving a :star:**](https://github.com/piotrwitek/typesafe-actions/stargazers)

<!-- _Make a one time or a monthly donation to join [supporters](https://www.buymeacoffee.com/piotrekwitek)_ -->

<a href="https://www.buymeacoffee.com/piotrekwitek">
  <img src="https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png" alt="Buy Me a Coffee">
</a>

<!-- _Or become a [sponsor](..) to get your logo with a link on our README_ -->

<a href="https://www.patreon.com/piotrekwitek">
  <img src="https://c5.patreon.com/external/logo/become_a_patron_button@2x.png" alt="Become a Patron" width="160">
</a>

<br/><hr/>

### **What's new?**

:tada: _Now updated to support **TypeScript v3.7**_ :tada:

:warning: Library was recently updated to v5 :warning:
<br/>*Current API Docs and Tutorial are outdated (from v4), so temporarily please use this issue as [v5.x.x API Docs](https://github.com/piotrwitek/typesafe-actions/issues/143).*

<hr/><br/>

</div>

### **Features**
- Easily create completely typesafe [Actions](#action-creators-api) or even [Async Actions](#createasyncaction)
- No boilerplate and completely typesafe [Reducers](#reducer-creators-api)
- Game-changing [Helper Types](#type-helpers-api) for Redux

### **Examples**

- Todo-App playground: [Codesandbox](https://codesandbox.io/s/github/piotrwitek/typesafe-actions/tree/master/codesandbox)
- React, Redux, TypeScript - RealWorld App: [Github](https://github.com/piotrwitek/react-redux-typescript-realworld-app) | [Demo](https://react-redux-typescript-realworld-app.netlify.com/)

### **Goals**

- **Secure and Minimal** - no third-party dependencies, according to `size-snapshot` (Minified: 3.48 KB, Gzipped: 1.03 KB), check also on [bundlephobia](https://bundlephobia.com/result?p=typesafe-actions)
- **Optimized** - distribution packages bundled in 3 different formats (`cjs`, `esm` and `umd`) with separate bundles for dev & prod (same as `react`)
- **Quality** - complete test-suite for an entire API surface containing regular runtime tests and extra type-tests to guarantee **type soundness** and to prevent regressions in the future TypeScript versions
- **Performance** - integrated performance benchmarks to guarantee that the computational complexity of types are in check and there are no slow-downs when your application grow `npm run benchmark:XXX`

---

## Table of Contents

<!-- START doctoc generated TOC please keep comment here to allow auto update -->
<!-- DON'T EDIT THIS SECTION, INSTEAD RE-RUN doctoc TO UPDATE -->


- [Installation](#installation)
- [Tutorial v4 (v5 is WIP #188)](#tutorial-v4-v5-is-wip-188)
  - [Constants](#constants)
  - [Actions](#actions)
    - [1. Basic actions](#1-basic-actions)
    - [2. FSA compliant actions](#2-fsa-compliant-actions)
    - [3. Custom actions (non-standard use-cases)](#3-custom-actions-non-standard-use-cases)
  - [Action Helpers](#action-helpers)
    - [Using action-creators instances instead of type-constants](#using-action-creators-instances-instead-of-type-constants)
    - [Using regular type-constants](#using-regular-type-constants)
  - [Reducers](#reducers)
    - [Extending internal types to enable type-free syntax with `createReducer`](#extending-internal-types-to-enable-type-free-syntax-with-createreducer)
    - [Using createReducer API with type-free syntax](#using-createreducer-api-with-type-free-syntax)
    - [Alternative usage with regular switch reducer](#alternative-usage-with-regular-switch-reducer)
  - [Async-Flows](#async-flows)
    - [With `redux-observable` epics](#with-redux-observable-epics)
    - [With `redux-saga` sagas](#with-redux-saga-sagas)
- [API Docs v4 (v5 is WIP #189)](#api-docs-v4-v5-is-wip-189)
  - [Action-Creators API](#action-creators-api)
    - [`action`](#action)
    - [`createAction`](#createaction)
    - [`createStandardAction`](#createstandardaction)
    - [`createCustomAction`](#createcustomaction)
    - [`createAsyncAction`](#createasyncaction)
  - [Reducer-Creators API](#reducer-creators-api)
    - [`createReducer`](#createreducer)
  - [Action-Helpers API](#action-helpers-api)
    - [`getType`](#gettype)
    - [`isActionOf`](#isactionof)
    - [`isOfType`](#isoftype)
  - [Type-Helpers API](#type-helpers-api)
    - [`ActionType`](#actiontype)
    - [`StateType`](#statetype)
- [Migration Guides](#migration-guides)
  - [`v4.x.x` to `v5.x.x`](#v4xx-to-v5xx)
  - [`v3.x.x` to `v4.x.x`](#v3xx-to-v4xx)
  - [`v2.x.x` to `v3.x.x`](#v2xx-to-v3xx)
  - [`v1.x.x` to `v2.x.x`](#v1xx-to-v2xx)
  - [Migrating from `redux-actions` to `typesafe-actions`](#migrating-from-redux-actions-to-typesafe-actions)
- [Compatibility Notes](#compatibility-notes)
- [Recipes](#recipes)
  - [Restrict Meta type in `action` creator](#restrict-meta-type-in-action-creator)
- [Compare to others](#compare-to-others)
  - [`redux-actions`](#redux-actions)
- [Motivation](#motivation)
- [Contributing](#contributing)
- [Funding Issues](#funding-issues)
- [License](#license)

<!-- END doctoc generated TOC please keep comment here to allow auto update -->

<hr/>

## Installation

```bash
# NPM
npm install typesafe-actions

# YARN
yarn add typesafe-actions
```

[⇧ back to top](#table-of-contents)

---

## Tutorial v5

This tutorial is updated for `typesafe-actions` **v5.x.x** and replaces the old
v4 tutorial. (If your project still uses the v4 API, the old creators remain
available under the `deprecated` import — see the
[v4 to v5 migration guide](#v4xx-to-v5xx).)

In v5 there are two equally supported ways to structure your actions. Pick the
one that matches your team's conventions and follow it from top to bottom —
each path is a complete, standalone walkthrough that builds the same todo-app
feature set:

- **[Path A — With type constants](#path-a--with-type-constants)** — the
  traditional Redux style. Action types live in a `constants.ts` file as string
  constants, and you match actions with those constants (`handleType`,
  `isOfType`, plain `switch` cases).
- **[Path B — Without type constants](#path-b--without-type-constants)** — the
  recommended style. No constants file at all: you pass **action-creator
  instances** and **type helpers** (`getType`, `isActionOf`, `handleAction`)
  wherever an action type is needed. Less boilerplate, nothing to keep in sync
  by hand.

Both paths use the same shared model:

```ts
// models.ts
export type Todo = {
  id: string;
  title: string;
  completed: boolean;
};
```

> **WARNING**
> Please make sure that you are familiar with the following concepts to be able
> to follow along: [Type Inference](https://www.typescriptlang.org/docs/handbook/type-inference.html),
> [Control flow analysis](https://github.com/Microsoft/TypeScript/wiki/What%27s-new-in-TypeScript#control-flow-based-type-analysis),
> [Tagged union types](https://github.com/Microsoft/TypeScript/wiki/What%27s-new-in-TypeScript#tagged-union-types),
> [Generics](https://www.typescriptlang.org/docs/handbook/generics.html) and
> [Advanced Types](https://www.typescriptlang.org/docs/handbook/advanced-types.html).

---

### Path A — With type constants

Choose this path if your codebase already follows the classic Redux convention
of keeping every action type in a central constants file, or if you often need
the raw type strings outside of `typesafe-actions` helpers (analytics,
logging, interop with plain JavaScript modules, ...).

#### A1. Type constants

Define one string constant per action type. Always use a **simple string
literal assignment with `const`**:

```ts
// constants.ts
export const ADD_TODO = 'todos/ADD_TODO';
export const TOGGLE_TODO = 'todos/TOGGLE_TODO';

export const FETCH_TODOS_REQUEST = 'todos/FETCH_TODOS_REQUEST';
export const FETCH_TODOS_SUCCESS = 'todos/FETCH_TODOS_SUCCESS';
export const FETCH_TODOS_FAILURE = 'todos/FETCH_TODOS_FAILURE';
export const FETCH_TODOS_CANCEL = 'todos/FETCH_TODOS_CANCEL';
```

> **WARNING — TypeScript limitation**
> When using **string constants** as the action `type` property, make sure to
> use **simple string literal assignment with const**. This limitation comes
> from the type system, because all **dynamic string operations** (e.g. string
> concatenation, template strings, and also an object used as a map) will widen
> the literal type to its super-type, `string`. As a result this will break
> contextual typing for the **action** object in reducer cases.
>
> ```ts
> // WARNING: Incorrect usage
> export const ADD_TODO = prefix + 'ADD_TODO'; // => string
> export const ADD_TODO = `${prefix}/ADD_TODO`; // => string
> export default {
>   ADD_TODO: 'todos/ADD_TODO', // => string
> };
>
> // Correct usage
> export const ADD_TODO = 'todos/ADD_TODO'; // => 'todos/ADD_TODO'
> export default ({
>   ADD_TODO: 'todos/ADD_TODO',
> } as const); // works in TS v3.4 and above
> ```

#### A2. Action creators

Pass the constants to the v5 creators. The resulting action-creators are the
same enhanced creators as in Path B — the only difference is where the type
strings come from.

```ts
// actions.ts
import { createAction, createAsyncAction } from 'typesafe-actions';

import { Todo } from './models';
import {
  ADD_TODO,
  TOGGLE_TODO,
  FETCH_TODOS_REQUEST,
  FETCH_TODOS_SUCCESS,
  FETCH_TODOS_FAILURE,
  FETCH_TODOS_CANCEL,
} from './constants';

// with payload type argument
export const addTodo = createAction(ADD_TODO)<Todo>();
// addTodo: (payload: Todo) => { type: 'todos/ADD_TODO'; payload: Todo }

export const toggleTodo = createAction(TOGGLE_TODO)<string>();
// toggleTodo: (payload: string) => { type: 'todos/TOGGLE_TODO'; payload: string }

// async actions: <TRequestPayload, TSuccessPayload, TFailurePayload, TCancelPayload>
export const fetchTodosAsync = createAsyncAction(
  FETCH_TODOS_REQUEST,
  FETCH_TODOS_SUCCESS,
  FETCH_TODOS_FAILURE,
  FETCH_TODOS_CANCEL
)<string, Todo[], Error, string>();
```

If building the payload takes more than passing a value through, use the
**payload creator** overload of `createAction` — the arguments of the returned
creator are the arguments of your payload creator:

```ts
export const addTodoWithId = createAction(
  ADD_TODO,
  (id: string, title: string) => ({ id, title, completed: false })
)();
// addTodoWithId: (id: string, title: string) =>
//   { type: 'todos/ADD_TODO'; payload: { id: string; title: string; completed: boolean } }

addTodoWithId('1', 'Learn Redux');
// => { type: 'todos/ADD_TODO', payload: { id: '1', title: 'Learn Redux', completed: false } }
```

#### A3. The action union type

Generate the **tagged union type** of all your actions with the `ActionType`
type-helper, exactly like in Path B:

```ts
// types.ts
import { ActionType } from 'typesafe-actions';

import * as actions from './actions';

export type TodosAction = ActionType<typeof actions>;
// TodosAction:
// | { type: 'todos/ADD_TODO'; payload: Todo }
// | { type: 'todos/TOGGLE_TODO'; payload: string }
// | { type: 'todos/FETCH_TODOS_REQUEST'; payload: string }
// | { type: 'todos/FETCH_TODOS_SUCCESS'; payload: Todo[] }
// | { type: 'todos/FETCH_TODOS_FAILURE'; payload: Error }
// | { type: 'todos/FETCH_TODOS_CANCEL'; payload: string }
```

#### A4. Reducers

With `createReducer`, register handlers against the constants using
`.handleType(...)`. The `action` argument inside each handler is automatically
narrowed to the matching member of the union:

```ts
// reducer.ts
import { createReducer } from 'typesafe-actions';

import { Todo } from './models';
import { TodosAction } from './types';
import {
  ADD_TODO,
  TOGGLE_TODO,
  FETCH_TODOS_SUCCESS,
} from './constants';

export const todosReducer = createReducer<Todo[], TodosAction>([])
  .handleType(ADD_TODO, (state, action) => [...state, action.payload])
  // action is narrowed to { type: 'todos/TOGGLE_TODO'; payload: string }
  .handleType(TOGGLE_TODO, (state, action) =>
    state.map(todo =>
      todo.id === action.payload
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  )
  // action is narrowed to { type: 'todos/FETCH_TODOS_SUCCESS'; payload: Todo[] }
  .handleType(FETCH_TODOS_SUCCESS, (state, action) => action.payload);
```

A plain `switch` reducer works too — the constants narrow the union in each
`case` (alternative implementation of the same reducer — pick one):

```ts
export const todosReducer = (state: Todo[] = [], action: TodosAction) => {
  switch (action.type) {
    case ADD_TODO:
      // action is narrowed to { type: 'todos/ADD_TODO'; payload: Todo }
      return [...state, action.payload];
    case TOGGLE_TODO:
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    default:
      return state;
  }
};
```

#### A5. Matching actions in epics with `isOfType`

The constants counterpart of `isActionOf` is `isOfType`. It accepts a type
constant (or an array of constants, with type-safety up to 5) and acts as a
**type-guard**:

```ts
// epics.ts
import { Epic } from 'redux-observable';
import { filter, map, switchMap, catchError, takeUntil } from 'rxjs/operators';
import { of, from } from 'rxjs';
import { isOfType } from 'typesafe-actions';

import { TodosAction } from './types';
import { RootState, Services } from './store';
import { fetchTodosAsync } from './actions';
import {
  FETCH_TODOS_REQUEST,
  FETCH_TODOS_CANCEL,
} from './constants';

export const fetchTodosEpic: Epic<TodosAction, TodosAction, RootState, Services> = (
  action$,
  state$,
  { todosApi }
) =>
  action$.pipe(
    filter(isOfType(FETCH_TODOS_REQUEST)),
    switchMap(action =>
      from(todosApi.getAll(action.payload)).pipe(
        map(fetchTodosAsync.success),
        catchError((error: Error) => of(fetchTodosAsync.failure(error))),
        takeUntil(action$.pipe(filter(isOfType(FETCH_TODOS_CANCEL))))
      )
    )
  );
```

It also works with regular conditional statements:

```ts
import { isOfType } from 'typesafe-actions';

if (isOfType(ADD_TODO, action)) {
  // here action is narrowed to: { type: 'todos/ADD_TODO'; payload: Todo }
}
```

---

### Path B — Without type constants

Choose this path if you want the least possible boilerplate. There is **no
constants file**: every action-creator carries its action type with it (as a
static property you can read back with the action-helpers), so the type string
is written exactly once — inside the creator call — and can never drift out of
sync with a separately maintained constant.

#### B1. Action creators

```ts
// actions.ts
import { createAction, createAsyncAction } from 'typesafe-actions';

import { Todo } from './models';

// with payload type argument
export const addTodo = createAction('todos/ADD_TODO')<Todo>();
// addTodo: (payload: Todo) => { type: 'todos/ADD_TODO'; payload: Todo }

export const toggleTodo = createAction('todos/TOGGLE_TODO')<string>();
// toggleTodo: (payload: string) => { type: 'todos/TOGGLE_TODO'; payload: string }

// async actions: <TRequestPayload, TSuccessPayload, TFailurePayload, TCancelPayload>
export const fetchTodosAsync = createAsyncAction(
  'todos/FETCH_TODOS_REQUEST',
  'todos/FETCH_TODOS_SUCCESS',
  'todos/FETCH_TODOS_FAILURE',
  'todos/FETCH_TODOS_CANCEL'
)<string, Todo[], Error, string>();
// fetchTodosAsync.request:  (payload: string) => { type: 'todos/FETCH_TODOS_REQUEST'; payload: string }
// fetchTodosAsync.success:  (payload: Todo[]) => { type: 'todos/FETCH_TODOS_SUCCESS'; payload: Todo[] }
// fetchTodosAsync.failure:  (payload: Error)  => { type: 'todos/FETCH_TODOS_FAILURE'; payload: Error }
// fetchTodosAsync.cancel:   (payload: string) => { type: 'todos/FETCH_TODOS_CANCEL'; payload: string }
```

Just like in Path A, the **payload creator** overload lets you keep the
semantic argument names of your creator instead of passing a ready-made
payload object:

```ts
export const addTodoWithId = createAction(
  'todos/ADD_TODO',
  (id: string, title: string) => ({ id, title, completed: false })
)();
// addTodoWithId: (id: string, title: string) =>
//   { type: 'todos/ADD_TODO'; payload: { id: string; title: string; completed: boolean } }

addTodoWithId('1', 'Learn Redux');
// => { type: 'todos/ADD_TODO', payload: { id: '1', title: 'Learn Redux', completed: false } }
```

> **TIP**
> Every enhanced action-creator exposes its type: `addTodo.getType()` returns
> `'todos/ADD_TODO'`, and `String(addTodo)` (i.e. its `toString()`) returns the
> same value. This is what makes the helpers in this path possible — and what
> makes the creators drop-in compatible with libraries that expect a type
> string, such as `redux-saga`'s `takeEvery`.

#### B2. The action union type

Nothing changes here: build the tagged union from the creators module with
`ActionType`.

```ts
// types.ts
import { ActionType } from 'typesafe-actions';

import * as actions from './actions';

export type TodosAction = ActionType<typeof actions>;
```

> **RECOMMENDATION**
> A common approach is to create a `RootAction` in a central point of your
> redux store — it will represent all possible action types in your
> application. You can even merge it with third-party action types to make
> your model complete:
>
> ```ts
> import { RouterAction, LocationChangeAction } from 'react-router-redux';
>
> type ReactRouterAction = RouterAction | LocationChangeAction;
>
> export type RootAction = ReactRouterAction | TodosAction;
> ```

#### B3. Reducers

With `createReducer`, register handlers against the **action-creator
instances** using `.handleAction(...)`. The handler's `action` argument is
automatically narrowed, the return type is validated to be the exact state
type, and the chain API reports an error when you register a duplicated
handler:

```ts
// reducer.ts
import { createReducer } from 'typesafe-actions';

import { Todo } from './models';
import { TodosAction } from './types';
import { addTodo, toggleTodo, fetchTodosAsync } from './actions';

export const todosReducer = createReducer<Todo[], TodosAction>([])
  .handleAction(addTodo, (state, action) => [...state, action.payload])
  // action is narrowed to { type: 'todos/TOGGLE_TODO'; payload: string }
  .handleAction(toggleTodo, (state, action) =>
    state.map(todo =>
      todo.id === action.payload
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  )
  // action is narrowed to { type: 'todos/FETCH_TODOS_SUCCESS'; payload: Todo[] }
  .handleAction(fetchTodosAsync.success, (state, action) => action.payload);

todosReducer([], addTodo({ id: '1', title: 'Learn Redux', completed: false }));
// => [{ id: '1', title: 'Learn Redux', completed: false }]
```

You can also handle multiple actions with one handler by passing an array:

```ts
const counterReducer = createReducer(0)
  .handleAction([add, increment], (state, action) =>
    state + (action.type === 'ADD' ? action.payload : 1)
  );
```

If you prefer a plain `switch` reducer, recover the type string from the
creator with `getType` (alternative implementation of the same reducer — pick
one):

```ts
import { getType } from 'typesafe-actions';

export const todosReducer = (state: Todo[] = [], action: TodosAction) => {
  switch (action.type) {
    case getType(addTodo):
      // action is narrowed to { type: 'todos/ADD_TODO'; payload: Todo }
      return [...state, action.payload];
    case getType(toggleTodo):
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    default:
      return state;
  }
};
```

#### B4. Matching actions in epics with `isActionOf`

`isActionOf` is the constants-free counterpart of `isOfType`: it accepts an
action-creator (or an array of creators, with type-safety up to 5) and acts as
a **type-guard**, narrowing the action union for everything downstream:

```ts
// epics.ts
import { Epic } from 'redux-observable';
import { filter, map, switchMap, catchError, takeUntil } from 'rxjs/operators';
import { of, from } from 'rxjs';
import { isActionOf } from 'typesafe-actions';

import { TodosAction } from './types';
import { RootState, Services } from './store';
import { fetchTodosAsync, addTodo, toggleTodo } from './actions';

export const fetchTodosEpic: Epic<TodosAction, TodosAction, RootState, Services> = (
  action$,
  state$,
  { todosApi }
) =>
  action$.pipe(
    filter(isActionOf(fetchTodosAsync.request)),
    switchMap(action =>
      from(todosApi.getAll(action.payload)).pipe(
        map(fetchTodosAsync.success),
        catchError((error: Error) => of(fetchTodosAsync.failure(error))),
        takeUntil(action$.pipe(filter(isActionOf(fetchTodosAsync.cancel))))
      )
    )
  );

// Works with multiple actions! (with type-safety up to 5)
action$.pipe(
  filter(isActionOf([addTodo, toggleTodo]))
  // here action type is narrowed to a smaller union:
  // { type: 'todos/ADD_TODO'; payload: Todo } | { type: 'todos/TOGGLE_TODO'; payload: string }
);
```

It also works with regular conditional statements:

```ts
import { isActionOf } from 'typesafe-actions';

if (isActionOf(addTodo, action)) {
  // here action is narrowed to: { type: 'todos/ADD_TODO'; payload: Todo }
}
```

A success-toast side effect is a typical use-case:

```ts
import { tap } from 'rxjs/operators';

const addTodoToastEpic: Epic<TodosAction, TodosAction, RootState, Services> = (
  action$,
  state$,
  { toastService }
) =>
  action$.pipe(
    filter(isActionOf(addTodo)),
    tap(action => {
      // action is narrowed to: { type: 'todos/ADD_TODO'; payload: Todo }
      toastService.success(`Added: ${action.payload.title}`);
    })
  );
```

#### B5. Async flows with `redux-saga`

With sagas it is not possible to achieve the same degree of type-safety as
with epics because of limitations coming from the `redux-saga` API design:
TypeScript does not currently infer types resulting from a `yield` statement,
so you have to manually assert the type, e.g.
`const response: Todo[] = yield call(...)`.

Action-creators work directly as `takeEvery` patterns because their
`toString()` returns the action type:

```ts
// sagas.ts
import { put, call, takeEvery, all } from 'redux-saga/effects';

import { fetchTodosAsync } from './actions';
import { todosApi } from './services';

function* fetchTodosSaga(
  action: ReturnType<typeof fetchTodosAsync.request>
): Generator {
  try {
    const response: Todo[] = yield call(todosApi.getAll, action.payload);
    yield put(fetchTodosAsync.success(response));
  } catch (error) {
    yield put(fetchTodosAsync.failure(error as Error));
  }
}

export function* todosSaga() {
  yield all([takeEvery(fetchTodosAsync.request, fetchTodosSaga)]);
}
```

> **NOTE**
> The same saga works in Path A — the async action-creators are identical
> there. The only Path A difference is that you may pass the type constant
> (`FETCH_TODOS_REQUEST`) to `takeEvery` instead of the creator.

---

### Shared: making `createReducer` type-free

Both paths can skip the generic type arguments on `createReducer` by extending
the internal types of the `typesafe-actions` module with your `RootAction`
definition:

```ts
// types.d.ts
import { ActionType } from 'typesafe-actions';

export type RootAction = ActionType<typeof import('./actions')>;

declare module 'typesafe-actions' {
  interface Types {
    RootAction: RootAction;
  }
}

// now you can use
createReducer(initialState);
// instead of
createReducer<State, RootAction>(initialState);
```

### Shared: custom actions (non-standard use-cases)

If the predefined `({ type, payload, meta })` action shape does not fit, use
`createCustomAction`. In v5 it takes the type and a props creator — the
returned creator merges the custom props with the `type`:

```ts
import { createCustomAction } from 'typesafe-actions';

const add = createCustomAction(
  'todos/ADD',
  (first: number, second: number) => ({
    customProp1: first,
    customProp2: second,
  })
);
// add: (first: number, second: number) =>
//   { type: 'todos/ADD'; customProp1: number; customProp2: number }

add(1, 2);
// => { type: 'todos/ADD', customProp1: 1, customProp2: 2 }
```

### Shared: async actions with payload/meta creators

Each argument of `createAsyncAction` can also be a tuple of
`[type, payloadCreator, metaCreator?]` when a stage needs computed payloads or
meta:

```ts
import { createAsyncAction } from 'typesafe-actions';

const fetchUserAsync = createAsyncAction(
  'FETCH_USER_REQUEST',
  [
    'FETCH_USER_SUCCESS',
    ({ firstName, lastName }: User) => `${firstName} ${lastName}`,
  ],
  [
    'FETCH_USER_FAILURE',
    (error: Error, meta: number) => error,
    (error: Error, meta: number) => meta,
  ]
)();

fetchUserAsync.success({ firstName: 'Piotr', lastName: 'Witek' });
// => { type: 'FETCH_USER_SUCCESS', payload: 'Piotr Witek' }

fetchUserAsync.failure(Error('reason'), 111);
// => { type: 'FETCH_USER_FAILURE', payload: Error('reason'), meta: 111 }
```

### Which path should I choose?

| Concern                                   | Path A — type constants          | Path B — creator instances        |
| ----------------------------------------- | -------------------------------- | --------------------------------- |
| Where the type string lives               | `constants.ts`, imported everywhere | Inside the `createAction` call only |
| Matching in reducers                      | `.handleType(CONST, ...)`        | `.handleAction(creator, ...)`     |
| Matching in epics / filters               | `isOfType(CONST)`                | `isActionOf(creator)`             |
| Matching in a plain `switch`              | `case CONST:`                    | `case getType(creator):`          |
| Risk of a typo in a type string           | Higher — strings are repeated    | Lower — written once, referenced by import |
| Using raw type strings outside the library (analytics, JS interop) | Direct — constants are plain strings | Via `getType(creator)` / `creator.toString()` |
| Boilerplate                               | One constants file + imports     | None                              |

Both paths produce identical action objects and identical runtime behavior,
and they can be mixed inside one codebase while you migrate feature by
feature.

## API Docs v4 (v5 is WIP [#189](https://github.com/piotrwitek/typesafe-actions/issues/189))

### Action-Creators API

#### `action`

_Simple **action factory function** to simplify creation of type-safe actions._

> **WARNING**:  
> This approach will **NOT WORK** with **action-helpers** (such as `getType` and `isActionOf`) because it is creating **action objects** while all the other creator functions are returning **enhanced action-creators**.

```ts
action(type, payload?, meta?, error?)
```

Examples:
[> Advanced Usage Examples](src/action.spec.ts)

```ts
const increment = () => action('INCREMENT');
// { type: 'INCREMENT'; }

const createUser = (id: number, name: string) =>
  action('CREATE_USER', { id, name });
// { type: 'CREATE_USER'; payload: { id: number; name: string }; }

const getUsers = (params?: string) =>
  action('GET_USERS', undefined, params);
// { type: 'GET_USERS'; meta: string | undefined; }
```

> **TIP**: Starting from TypeScript v3.4 you can achieve similar results using new `as const` operator.

```ts
const increment = () => ({ type: 'INCREMENT' } as const);
```

#### `createAction`

_Create an enhanced action-creator with unlimited number of arguments._
- Resulting action-creator will preserve semantic names of their arguments  `(id, title, amount, etc...)`.
- Returned action object have predefined properties `({ type, payload, meta })`

```ts
createAction(type)
createAction(type, actionCallback => {
  return (namedArg1, namedArg2, ...namedArgN) => actionCallback(payload?, meta?)
})
```
> **TIP**: Injected `actionCallback` argument is similar to `action` API but doesn't need the "type" parameter

Examples:
[> Advanced Usage Examples](src/create-action.spec.ts)

```ts
import { createAction } from 'typesafe-actions';

// - with type only
const increment = createAction('INCREMENT');
dispatch(increment());
// { type: 'INCREMENT' };

// - with type and payload
const add = createAction('ADD', action => {
  return (amount: number) => action(amount);
});
dispatch(add(10));
// { type: 'ADD', payload: number }

// - with type and meta
const getTodos = createAction('GET_TODOS', action => {
  return (params: Params) => action(undefined, params);
});
dispatch(getTodos('some_meta'));
// { type: 'GET_TODOS', meta: Params }

// - and finally with type, payload and meta
const getTodo = createAction('GET_TODO', action => {
  return (id: string, meta: string) => action(id, meta);
});
dispatch(getTodo('some_id', 'some_meta'));
// { type: 'GET_TODO', payload: string, meta: string }
```

[⇧ back to top](#table-of-contents)

#### `createStandardAction`

_Create an enhanced action-creator compatible with [Flux Standard Action](https://github.com/redux-utilities/flux-standard-action) to reduce boilerplate and enforce convention._
- Resulting action-creator have predefined arguments `(payload, meta)`
- Returned action object have predefined properties `({ type, payload, meta, error })`
- But it also contains a `.map()` method that allow to map `(payload, meta)` arguments to a custom action object `({ customProp1, customProp2, ...customPropN })`

```ts
createStandardAction(type)()
createStandardAction(type)<TPayload, TMeta?>()
createStandardAction(type).map((payload, meta) => ({ customProp1, customProp2, ...customPropN }))
```

> **TIP**: Using `undefined` as generic type parameter you can make the action-creator function require NO parameters.

Examples:
[> Advanced Usage Examples](src/create-standard-action.spec.ts)

```ts
import { createStandardAction } from 'typesafe-actions';

// Very concise with use of generic type arguments
// - with type only
const increment = createStandardAction('INCREMENT')();
const increment = createStandardAction('INCREMENT')<undefined>();
increment(); // { type: 'INCREMENT' } (no parameters are required)


// - with type and payload
const add = createStandardAction('ADD')<number>();
add(10); // { type: 'ADD', payload: number }

// - with type and meta
const getData = createStandardAction('GET_DATA')<undefined, string>();
getData(undefined, 'meta'); // { type: 'GET_DATA', meta: string }

// - and finally with type, payload and meta
const getData = createStandardAction('GET_DATA')<number, string>();
getData(1, 'meta'); // { type: 'GET_DATA', payload: number, meta: string }

// Can map payload and meta arguments to a custom action object
const notify = createStandardAction('NOTIFY').map(
  (payload: string, meta: Meta) => ({
    from: meta.username,
    message: `${meta.username}: ${payload}`,
    messageType: meta.type,
    datetime: new Date(),
  })
);

dispatch(notify('Hello!', { username: 'Piotr', type: 'announcement' }));
// { type: 'NOTIFY', from: string, message: string, messageType: MessageType, datetime: Date }
```

[⇧ back to top](#table-of-contents)

#### `createCustomAction`

_Create an enhanced action-creator with unlimited number of arguments and custom properties on action object._
- Resulting action-creator will preserve semantic names of their arguments  `(id, title, amount, etc...)`.
- Returned action object have custom properties `({ type, customProp1, customProp2, ...customPropN })`

```ts
createCustomAction(type, type => {
  return (namedArg1, namedArg2, ...namedArgN) => ({ type, customProp1, customProp2, ...customPropN })
})
```

Examples:
[> Advanced Usage Examples](src/create-custom-action.spec.ts)

```ts
import { createCustomAction } from 'typesafe-actions';

const add = createCustomAction('CUSTOM', type => {
  return (first: number, second: number) => ({ type, customProp1: first, customProp2: second });
});

dispatch(add(1));
// { type: "CUSTOM"; customProp1: number; customProp2: number; }
```

[⇧ back to top](#table-of-contents)

#### `createAsyncAction`

_Create an object containing three enhanced action-creators to simplify handling of async flows (e.g. network request - request/success/failure)._

```ts
createAsyncAction(
  requestType, successType, failureType, cancelType?
)<TRequestPayload, TSuccessPayload, TFailurePayload, TCancelPayload?>()
```

##### `AsyncActionCreator`

```ts
type AsyncActionCreator<
  [TRequestType, TRequestPayload],
  [TSuccessType, TSuccessPayload],
  [TFailureType, TFailurePayload],
  [TCancelType, TCancelPayload]?
> = {
  request: StandardActionCreator<TRequestType, TRequestPayload>,
  success: StandardActionCreator<TSuccessType, TSuccessPayload>,
  failure: StandardActionCreator<TFailureType, TFailurePayload>,
  cancel?: StandardActionCreator<TCancelType, TCancelPayload>,
}
```

> **TIP**: Using `undefined` as generic type parameter you can make the action-creator function require NO parameters.

Examples:
[> Advanced Usage Examples](src/create-async-action.spec.ts)

```ts
import { createAsyncAction, AsyncActionCreator } from 'typesafe-actions';

const fetchUsersAsync = createAsyncAction(
  'FETCH_USERS_REQUEST',
  'FETCH_USERS_SUCCESS',
  'FETCH_USERS_FAILURE'
)<string, User[], Error>();

dispatch(fetchUsersAsync.request(params));

dispatch(fetchUsersAsync.success(response));

dispatch(fetchUsersAsync.failure(err));

const fn = (
  a: AsyncActionCreator<
    ['FETCH_USERS_REQUEST', string],
    ['FETCH_USERS_SUCCESS', User[]],
    ['FETCH_USERS_FAILURE', Error]
  >
) => a;
fn(fetchUsersAsync);

// There is 4th optional argument to declare cancel action
const fetchUsersAsync = createAsyncAction(
  'FETCH_USERS_REQUEST',
  'FETCH_USERS_SUCCESS',
  'FETCH_USERS_FAILURE'
  'FETCH_USERS_CANCEL'
)<string, User[], Error, string>();

dispatch(fetchUsersAsync.cancel('reason'));

const fn = (
  a: AsyncActionCreator<
    ['FETCH_USERS_REQUEST', string],
    ['FETCH_USERS_SUCCESS', User[]],
    ['FETCH_USERS_FAILURE', Error],
    ['FETCH_USERS_CANCEL', string]
  >
) => a;
fn(fetchUsersAsync);
```

[⇧ back to top](#table-of-contents)

---

### Reducer-Creators API

#### `createReducer`

_Create a typesafe reducer_

```ts
createReducer<TState, TRootAction>(initialState, handlersMap?)
// or
createReducer<TState, TRootAction>(initialState)
  .handleAction(actionCreator, reducer)
  .handleAction([actionCreator1, actionCreator2, ...actionCreatorN], reducer)
  .handleType(type, reducer)
  .handleType([type1, type2, ...typeN], reducer)
```

Examples:
[> Advanced Usage Examples](src/create-reducer.spec.ts)

> **TIP:** You can use reducer API with a **type-free** syntax by [Extending internal types](#extending-internal-types-to-enable-type-free-syntax-with-createreducer), otherwise you'll have to pass generic type arguments like in below examples
```ts
// type-free syntax doesn't require generic type arguments
const counterReducer = createReducer(0, { 
  ADD: (state, action) => state + action.payload,
  [getType(increment)]: (state, _) => state + 1,
})
```

**Object map style:**
```ts
import { createReducer, getType } from 'typesafe-actions'

type State = number;
type Action = { type: 'ADD', payload: number } | { type: 'INCREMENT' };

const counterReducer = createReducer<State, Action>(0, { 
  ADD: (state, action) => state + action.payload,
  [getType(increment)]: (state, _) => state + 1,
})
```

**Chain API style:**
```ts
// using action-creators
const counterReducer = createReducer<State, Action>(0)
  .handleAction(add, (state, action) => state + action.payload)
  .handleAction(increment, (state, _) => state + 1)

  // handle multiple actions by using array
  .handleAction([add, increment], (state, action) =>
    state + (action.type === 'ADD' ? action.payload : 1)
  );

// all the same scenarios are working when using type-constants
const counterReducer = createReducer<State, Action>(0)
  .handleType('ADD', (state, action) => state + action.payload)
  .handleType('INCREMENT', (state, _) => state + 1);
```

**Extend or compose reducers - every operation is completely typesafe:**
```ts
const newCounterReducer = createReducer<State, Action>(0)
  .handleAction('SUBTRACT', (state, action) => state - action.payload)
  .handleAction('DECREMENT', (state, _) => state - 1);

const bigReducer = createReducer<State, Action>(0, {
  ...counterReducer.handlers, // typesafe
  ...newCounterReducer.handlers, // typesafe
  SUBTRACT: decrementReducer.handlers.DECREMENT, // <= error, wrong type
})
```

[⇧ back to top](#table-of-contents)

---

### Action-Helpers API

#### `getType`

_Get the **type** property value (narrowed to literal type) of given enhanced action-creator._

```ts
getType(actionCreator)
```

[> Advanced Usage Examples](src/get-type.spec.ts)

Examples:
```ts
import { getType, createStandardAction } from 'typesafe-actions';

const add = createStandardAction('ADD')<number>();

// In switch reducer
switch (action.type) {
  case getType(add):
    // action type is { type: "ADD"; payload: number; }
    return state + action.payload;

  default:
    return state;
}

// or with conditional statements
if (action.type === getType(add)) {
  // action type is { type: "ADD"; payload: number; }
}
```

[⇧ back to top](#table-of-contents)

#### `isActionOf`

_Check if action is an instance of given enhanced action-creator(s)
(it will narrow action type to a type of given action-creator(s))_


> **WARNING**: Regular action creators and [action](#action) will not work with this helper

```ts
// can be used as a binary function
isActionOf(actionCreator, action)
// or as a curried function
isActionOf(actionCreator)(action)
// also accepts an array
isActionOf([actionCreator1, actionCreator2, ...actionCreatorN], action)
// with its curried equivalent
isActionOf([actionCreator1, actionCreator2, ...actionCreatorN])(action)
```

Examples:
[> Advanced Usage Examples](src/is-action-of.spec.ts)

```ts
import { addTodo, removeTodo } from './todos-actions';

// Works with any filter type function (`Array.prototype.filter`, lodash, ramda, rxjs, etc.)
// - single action
[action1, action2, ...actionN]
  .filter(isActionOf(addTodo)) // only actions with type `ADD` will pass
  .map((action) => {
    // action type is { type: "todos/ADD"; payload: Todo; }
    ...
    
// - multiple actions
[action1, action2, ...actionN]
  .filter(isActionOf([addTodo, removeTodo])) // only actions with type `ADD` or 'REMOVE' will pass
  .do((action) => {
    // action type is { type: "todos/ADD"; payload: Todo; } | { type: "todos/REMOVE"; payload: Todo; }
    ...
      
// With conditional statements
// - single action
if(isActionOf(addTodo, action)) {
  return iAcceptOnlyTodoType(action.payload);
  // action type is { type: "todos/ADD"; payload: Todo; }
}
// - multiple actions
if(isActionOf([addTodo, removeTodo], action)) {
  return iAcceptOnlyTodoType(action.payload);
  // action type is { type: "todos/ADD"; payload: Todo; } | { type: "todos/REMOVE"; payload: Todo; }
}
```

[⇧ back to top](#table-of-contents)

#### `isOfType`

_Check if action type property is equal given type-constant(s)
(it will narrow action type to a type of given action-creator(s))_

```ts
// can be used as a binary function
isOfType(type, action)
// or as curried function
isOfType(type)(action)
// also accepts an array
isOfType([type1, type2, ...typeN], action)
// with its curried equivalent
isOfType([type1, type2, ...typeN])(action)
```

Examples:
[> Advanced Usage Examples](src/is-of-type.spec.ts)

```ts
import { ADD, REMOVE } from './todos-types';

// Works with any filter type function (`Array.prototype.filter`, lodash, ramda, rxjs, etc.)
// - single action
[action1, action2, ...actionN]
  .filter(isOfType(ADD)) // only actions with type `ADD` will pass
  .map((action) => {
    // action type is { type: "todos/ADD"; payload: Todo; }
    ...
    
// - multiple actions
[action1, action2, ...actionN]
  .filter(isOfType([ADD, REMOVE])) // only actions with type `ADD` or 'REMOVE' will pass
  .do((action) => {
    // action type is { type: "todos/ADD"; payload: Todo; } | { type: "todos/REMOVE"; payload: Todo; }
    ...
      
// With conditional statements
// - single action
if(isOfType(ADD, action)) {
  return iAcceptOnlyTodoType(action.payload);
  // action type is { type: "todos/ADD"; payload: Todo; }
}
// - multiple actions
if(isOfType([ADD, REMOVE], action)) {
  return iAcceptOnlyTodoType(action.payload);
  // action type is { type: "todos/ADD"; payload: Todo; } | { type: "todos/REMOVE"; payload: Todo; }
}
```

[⇧ back to top](#table-of-contents)

---

### Type-Helpers API
Below helper functions are very flexible generalizations, works great with nested structures and will cover numerous different use-cases.

#### `ActionType`

_Powerful type-helper that will infer union type from **import * as ...** or **action-creator map** object._

```ts
import { ActionType } from 'typesafe-actions';

// with "import * as ..."
import * as todos from './actions';
export type TodosAction = ActionType<typeof todos>;
// TodosAction: { type: 'action1' } | { type: 'action2' } | { type: 'action3' }

// with nested action-creator map case
const actions = {
  action1: createAction('action1'),
  nested: {
    action2: createAction('action2'),
    moreNested: {
      action3: createAction('action3'),
    },
  },
};
export type RootAction = ActionType<typeof actions>;
// RootAction: { type: 'action1' } | { type: 'action2' } | { type: 'action3' }
```

[⇧ back to top](#table-of-contents)

#### `StateType`

_Powerful type helper that will infer state object type from **reducer function** and **nested/combined reducers**._

> **WARNING**: working with redux@4+ types

```ts
import { combineReducers } from 'redux';
import { StateType } from 'typesafe-actions';

// with reducer function
const todosReducer = (state: Todo[] = [], action: TodosAction) => {
  switch (action.type) {
    case getType(todos.add):
      return [...state, action.payload];
    ...
export type TodosState = StateType<typeof todosReducer>;

// with nested/combined reducers
const rootReducer = combineReducers({
  router: routerReducer,
  counters: countersReducer,
});
export type RootState = StateType<typeof rootReducer>;
```

[⇧ back to top](#table-of-contents)

---

## Migration Guides

### `v4.x.x` to `v5.x.x`

**Breaking changes:**

1. In `v5` all the deprecated `v4` creator functions are available under `deprecated` named import to help with incremental migration.
```ts
// before
import { createAction, createStandardAction, createCustomAction } from "typesafe-actions"

// after
import { deprecated } from "typesafe-actions"
const { createAction, createStandardAction, createCustomAction } = deprecated;
```

2. `createStandardAction` was renamed to `createAction` and `.map` method was removed in favor of simpler `redux-actions` style API.
```ts
// before
const withMappedPayloadAndMeta = createStandardAction(
  'CREATE_STANDARD_ACTION'
).map(({ username, message }: Notification) => ({
  payload: `${username}: ${message}`,
  meta: { username, message },
}));

// after
const withMappedPayloadAndMeta = createAction(
  'CREATE_STANDARD_ACTION',
  ({ username, message }: Notification) => `${username}: ${message}`, // payload creator
  ({ username, message }: Notification) => ({ username, message }) // meta creator
)();
```

3. `v4` version of `createAction` was removed. I suggest to refactor to use a new `createAction` as in point `2`, which was simplified and extended to support `redux-actions` style API.
```ts
// before
const withPayloadAndMeta = createAction('CREATE_ACTION', resolve => {
  return (id: number, token: string) => resolve(id, token);
});

// after
const withPayloadAndMeta = createAction(
  'CREATE_ACTION',
  (id: number, token: string) => id, // payload creator
  (id: number, token: string) => token // meta creator
})();
```

4. `createCustomAction` - API was greatly simplified, now it's used like this:
```ts
// before
const add = createCustomAction('CUSTOM', type => {
  return (first: number, second: number) => ({ type, customProp1: first, customProp2: second });
});

// after
const add = createCustomAction(
  'CUSTOM',
  (first: number, second: number) => ({ customProp1: first, customProp2: second })
);
```

5. `AsyncActionCreator` should be just renamed to `AsyncActionCreatorBuilder`.
```ts
// before
import { AsyncActionCreator } from "typesafe-actions"

//after
import { AsyncActionCreatorBuilder } from "typesafe-actions"
```

### `v3.x.x` to `v4.x.x`

**No breaking changes!**

### `v2.x.x` to `v3.x.x`

Minimal supported TypeScript `v3.1+`.

### `v1.x.x` to `v2.x.x`

**Breaking changes:**

1. `createAction`
- In `v2` we provide a `createActionDeprecated` function compatible with `v1` `createAction` to help with incremental migration.

```ts
// in v1 we created action-creator like this:
const getTodo = createAction('GET_TODO',
  (id: string, meta: string) => ({
    type: 'GET_TODO',
    payload: id,
    meta: meta,
  })
);

getTodo('some_id', 'some_meta'); // { type: 'GET_TODO', payload: 'some_id', meta: 'some_meta' }

// in v2 we offer few different options - please choose your preference
const getTodoNoHelpers = (id: string, meta: string) => action('GET_TODO', id, meta);

const getTodoWithHelpers = createAction('GET_TODO', action => {
  return (id: string, meta: string) => action(id, meta);
});

const getTodoFSA = createStandardAction('GET_TODO')<string, string>();

const getTodoCustom = createStandardAction('GET_TODO').map(
  ({ id, meta }: { id: string; meta: string; }) => ({
    payload: id,
    meta,
  })
);
```

[⇧ back to top](#table-of-contents)

### Migrating from `redux-actions` to `typesafe-actions`

- createAction(s)

```ts
createAction(type, payloadCreator, metaCreator) => createStandardAction(type)() || createStandardAction(type).map(payloadMetaCreator)

createActions() => // COMING SOON!
```

- handleAction(s)

```ts
handleAction(type, reducer, initialState) => createReducer(initialState).handleAction(type, reducer)

handleActions(reducerMap, initialState) => createReducer(initialState, reducerMap)
```

> TIP: If migrating from JS -> TS, you can swap out action-creators from `redux-actions` with action-creators from `typesafe-actions` in your `handleActions` handlers. This works because the action-creators from `typesafe-actions` provide the same `toString` method implementation used by `redux-actions` to match actions to the correct reducer.

- combineActions

Not needed because each function in the API accept single value or array of values for action types or action creators.

[⇧ back to top](#table-of-contents)

---

## Compatibility Notes

**TypeScript support**

- `5.X.X` - TypeScript v3.2+
- `4.X.X` - TypeScript v3.2+
- `3.X.X` - TypeScript v3.2+
- `2.X.X` - TypeScript v2.9+
- `1.X.X` - TypeScript v2.7+

**Browser support**

It's compatible with all modern browsers.

For older browsers support (e.g. IE <= 11) and some mobile devices you need to provide the following polyfills:
- [Object.assign](https://developer.mozilla.org/pl/docs/Web/JavaScript/Referencje/Obiekty/Object/assign#Polyfill)
- [Array.prototype.includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)

**Recommended polyfill for IE**

To provide the best compatibility please include a popular polyfill package in your application, such as `core-js` or `react-app-polyfill` for `create-react-app`.
Please check the `React` guidelines on how to do that: [LINK](https://reactjs.org/docs/javascript-environment-requirements.html)
A polyfill fo IE11 is included in our `/codesandbox` application.

[⇧ back to top](#table-of-contents)

---

## Recipes

### Restrict Meta type in `action` creator
Using this recipe you can create an action creator with restricted Meta type with exact object shape.

```tsx
export type MetaType = {
  analytics?: {
    eventName: string;
  };
};

export const actionWithRestrictedMeta = <T extends string, P>(
  type: T,
  payload: P,
  meta: MetaType
) => action(type, payload, meta);

export const validAction = (payload: string) =>
  actionWithRestrictedMeta('type', payload, { analytics: { eventName: 'success' } }); // OK!

export const invalidAction = (payload: string) =>
  actionWithRestrictedMeta('type', payload, { analytics: { excessProp: 'no way!' } }); // Error
// Object literal may only specify known properties, and 'excessProp' does not exist in type '{ eventName: string; }
```

[⇧ back to top](#table-of-contents)

---

## Compare to others

Here you can find out a detailed comparison of `typesafe-actions` to other solutions.

### `redux-actions`
Lets compare the 3 most common variants of action-creators (with type only, with payload and with payload + meta)

Note: tested with "@types/redux-actions": "2.2.3"

**- with type only (no payload)**

##### redux-actions
```ts
const notify1 = createAction('NOTIFY');
// resulting type:
// () => {
//   type: string;
//   payload: void | undefined;
//   error: boolean | undefined;
// }
```

> with `redux-actions` you can notice the redundant nullable `payload` property and literal type of `type` property is lost (discrimination of union type would not be possible)

##### typesafe-actions
```ts
const notify1 = () => action('NOTIFY');
// resulting type:
// () => {
//   type: "NOTIFY";
// }
```

> with `typesafe-actions` there is no excess nullable types and no excess properties and the action "type" property is containing a literal type

**- with payload**

##### redux-actions
```ts
const notify2 = createAction('NOTIFY',
  (username: string, message?: string) => ({
    message: `${username}: ${message || 'Empty!'}`,
  })
);
// resulting type:
// (t1: string) => {
//   type: string;
//   payload: { message: string; } | undefined;
//   error: boolean | undefined;
// }
```

> first the optional `message` parameter is lost, `username` semantic argument name is changed to some generic `t1`, `type` property is widened once again and `payload` is nullable because of broken inference

##### typesafe-actions
```ts
const notify2 = (username: string, message?: string) => action(
  'NOTIFY',
  { message: `${username}: ${message || 'Empty!'}` },
);
// resulting type:
// (username: string, message?: string | undefined) => {
//   type: "NOTIFY";
//   payload: { message: string; };
// }
```

> `typesafe-actions` infer very precise resulting type, notice working optional parameters and semantic argument names are preserved which is really important for great intellisense experience

**- with payload and meta**

##### redux-actions
```ts
const notify3 = createAction('NOTIFY',
  (username: string, message?: string) => (
    { message: `${username}: ${message || 'Empty!'}` }
  ),
  (username: string, message?: string) => (
    { username, message }
  )
);
// resulting type:
// (...args: any[]) => {
//   type: string;
//   payload: { message: string; } | undefined;
//   meta: { username: string; message: string | undefined; };
//   error: boolean | undefined;
// }
```

> this time we got a completely broken arguments arity with no type-safety because of `any` type with all the earlier issues

##### typesafe-actions
```ts
/**
 * typesafe-actions
 */
const notify3 = (username: string, message?: string) => action(
  'NOTIFY',
  { message: `${username}: ${message || 'Empty!'}` },
  { username, message },
);
// resulting type:
// (username: string, message?: string | undefined) => {
//   type: "NOTIFY";
//   payload: { message: string; };
//   meta: { username: string; message: string | undefined; };
// }
```

> `typesafe-actions` never fail to `any` type, even with this advanced scenario all types are correct and provide complete type-safety and excellent developer experience 

[⇧ back to top](#table-of-contents)

---

## Motivation

When I started to combine Redux with TypeScript, I was trying to use [redux-actions](https://redux-actions.js.org/) to reduce the maintainability cost and boilerplate of **action-creators**. Unfortunately, the results were intimidating: incorrect type signatures and broken type-inference cascading throughout the entire code-base [(click here for a detailed comparison)](#redux-actions).

Existing solutions in the wild have been either **too verbose because of redundant type annotations** (hard to maintain) or **used classes** (hinders readability and requires using the **new** keyword 😱)

**So I created `typesafe-actions` to address all of the above pain points.**

The core idea was to design an API that would mostly use the power of TypeScript **type-inference** 💪 to lift the "maintainability burden" of type annotations. In addition, I wanted to make it "look and feel" as close as possible to the idiomatic JavaScript ❤️ , so we don't have to write the redundant type annotations that will create additional noise in your code.

[⇧ back to top](#table-of-contents)

---

## Contributing

You can help make this project better by contributing. If you're planning to contribute please make sure to check our contributing guide: [CONTRIBUTING.md](/CONTRIBUTING.md)

[⇧ back to top](#table-of-contents)

---

## Funding Issues

You can also help by funding issues.
Issues like bug fixes or feature requests can be very quickly resolved when funded through the IssueHunt platform.

I highly recommend to add a bounty to the issue that you're waiting for to increase priority and attract contributors willing to work on it.

[![Let's fund issues in this repository](https://issuehunt.io/static/embed/issuehunt-button-v1.svg)](https://issuehunt.io/repos/110746954)

[⇧ back to top](#table-of-contents)

---

## License

[MIT License](/LICENSE)

Copyright (c) 2017 Piotr Witek <piotrek.witek@gmail.com> (http://piotrwitek.github.io)
