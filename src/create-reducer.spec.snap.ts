import * as T from './type-helpers'; // type-tests global
import { ActionType } from './type-helpers';
import { createAction } from './create-action';
import { createReducer } from './create-reducer';
import { getType } from './get-type';

const add = createAction('ADD')<number>();
const increment = createAction('INCREMENT')();
const decrement = createAction('DECREMENT')();
const actions = {
  add,
  increment,
  decrement,
};

declare module './type-helpers' {
  interface Types {
    RootAction: ActionType<typeof actions>;
  }
}

const initialState = 0;

// @dts-jest:group With Action Creators
{
  const emptyReducer = createReducer(initialState);

  const counterReducer1 = emptyReducer.handleAction(
    [add, increment],
    (state, action) => state + (action.type === 'ADD' ? action.payload : 1)
  );
  // @dts-jest:pass:snap -> Record<"ADD" | "INCREMENT", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer1.handlers;
  // @dts-jest:pass
  Object.keys({ ...counterReducer1.handlers }); // => ["ADD", "INCREMENT"]
  // @dts-jest:pass
  Object.keys({ ...emptyReducer.handlers }); // => []

  const counterReducer2 = emptyReducer
    .handleAction([add], (state, action) => state + action.payload)
    .handleAction([increment], (state, _) => state + 1);
  // @dts-jest:pass:snap -> Record<"ADD" | "INCREMENT", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer2.handlers;
  // @dts-jest:pass
  Object.keys({ ...counterReducer2.handlers }); // => ["ADD", "INCREMENT"]
  // @dts-jest:pass
  Object.keys({ ...emptyReducer.handlers }); // => []

  const counterReducer3 = emptyReducer.handleAction(
    add,
    (state, action) => state + action.payload
  );
  // @dts-jest:pass:snap -> Record<"ADD", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer3.handlers;
  // @dts-jest:pass
  Object.keys({ ...counterReducer3.handlers }); // => [ "ADD"]
  // @dts-jest:pass
  Object.keys({ ...emptyReducer.handlers }); // => []

  const counterReducer4 = emptyReducer.handleAction(
    increment,
    (state, _) => state + 1
  );
  // @dts-jest:pass:snap -> Record<"INCREMENT", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer4.handlers;
  // @dts-jest:pass
  Object.keys({ ...counterReducer4.handlers }); // => [ "INCREMENT"]
  // @dts-jest:pass
  Object.keys({ ...emptyReducer.handlers }); // => []

  {
    [
      counterReducer1,
      counterReducer2,
      createReducer(initialState, {
        [getType(add)]: counterReducer3.handlers.ADD,
        [getType(increment)]: counterReducer4.handlers.INCREMENT,
      }),
      // has to be typed as any because of typescript bug: https://github.com/microsoft/TypeScript/issues/29718
      createReducer(initialState, {
        [getType(add)]: (state: any, action: any) => state + action.payload,
        [getType(increment)]: (state: any, _: any) => state + 1,
      }),
      createReducer<number, ActionType<typeof actions>>(initialState, {
        [getType(add)]: (state: any, action: any) => state + action.payload,
        [getType(increment)]: (state: any, _: any) => state + 1,
      }),
    ].forEach(fn => {
      // @dts-jest:pass
      fn(0, {} as any); // => 0
      // @dts-jest:pass
      fn(0, increment()); // => 1
      // @dts-jest:pass
      fn(0, add(4)); // => 4
    });
  }
}

// @dts-jest:group Type refinement checks
{
  type State = {
    foo: string | null;
  };

  const defaultState: State = {
    foo: null,
  };

  const actions2 = {
    foo1: createAction('foo1')<string>(),
    foo2: createAction('foo2')<string>(),
    foo3: createAction('foo3')(),
    foo4: createAction('foo4')(),
  };

  type Action = ActionType<typeof actions2>;

  const reducer = createReducer<State, Action>(defaultState)
    .handleAction(actions2.foo1, (state, action) => {
      // @dts-jest:pass:snap -> { foo: string | null; }
      state;
      // @dts-jest:pass:snap -> T.PayloadAction<"foo1", string>
      action;

      return {
        ...state,
        foo: action.payload,
      };
    })
    .handleAction(actions2.foo2, (state, action) => {
      // @dts-jest:pass:snap -> { foo: string | null; }
      state;
      // @dts-jest:pass:snap -> T.PayloadAction<"foo2", string>
      action;

      return {
        ...state,
        foo: action.payload,
      };
    })
    .handleAction(actions2.foo3, (state, action) => {
      // @dts-jest:pass:snap -> { foo: string | null; }
      state;
      // @dts-jest:pass:snap -> T.EmptyAction<"foo3">
      action;

      return {
        ...state,
        foo: 'empty',
      };
    })
    .handleAction(actions2.foo4, (state, action) => {
      // @dts-jest:pass:snap -> { foo: string | null; }
      state;
      // @dts-jest:pass:snap -> T.EmptyAction<"foo4">
      action;

      return {
        ...state,
        foo: 'empty',
      };
    });

  // @dts-jest:pass:snap -> Record<"foo1" | "foo2" | "foo3" | "foo4", (state: { foo: string | null; }, action: T.PayloadAction<"foo1", string> | T.PayloadAction<"foo2", string> | T.EmptyAction<"foo3"> | T.EmptyAction<"foo4">) => { foo: string | null; }>
  reducer.handlers;

  {
    [
      reducer(defaultState, actions2.foo1('check')),
      reducer(defaultState, actions2.foo2('check')),
    ].forEach(reducerResult => {
      // @dts-jest:pass:snap -> { foo: string | null; }
      reducerResult; // => { foo: "check" }
    });

    [
      reducer(defaultState, actions2.foo3()),
      reducer(defaultState, actions2.foo4()),
    ].forEach(reducerResult => {
      // @dts-jest:pass:snap -> { foo: string | null; }
      reducerResult; // => { foo: "empty" }
    });
  }
}

// @dts-jest:group With Action Types
{
  const reducerTest = createReducer(initialState);

  const counterReducer1 = reducerTest.handleType(
    ['ADD', 'INCREMENT'],
    (state, action) => state + (action.type === 'ADD' ? action.payload : 1)
  );
  // @dts-jest:pass:snap -> Record<"ADD" | "INCREMENT", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer1.handlers;
  // @dts-jest:pass
  Object.keys({ ...counterReducer1.handlers }); // => ["ADD", "INCREMENT"]
  // @dts-jest:pass
  Object.keys({ ...reducerTest.handlers }); // => []

  const counterReducer2 = reducerTest
    .handleType(['ADD'], (state, action) => state + action.payload)
    .handleType(['INCREMENT'], (state, _) => state + 1);
  // @dts-jest:pass:snap -> Record<"ADD" | "INCREMENT", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer2.handlers;
  // @dts-jest:pass
  Object.keys({ ...counterReducer2.handlers }); // => ["ADD", "INCREMENT"]
  // @dts-jest:pass
  Object.keys({ ...reducerTest.handlers }); // => []

  const counterReducer3 = reducerTest.handleType(
    'ADD',
    (state, action) => state + action.payload
  );
  // @dts-jest:pass:snap -> Record<"ADD", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer3.handlers;
  // @dts-jest:pass
  Object.keys({ ...counterReducer3.handlers }); // => ["ADD"]
  // @dts-jest:pass
  Object.keys({ ...reducerTest.handlers }); // => []

  const counterReducer4 = reducerTest.handleType(
    'INCREMENT',
    (state, _) => state + 1
  );
  // @dts-jest:pass:snap -> Record<"INCREMENT", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer4.handlers;
  // @dts-jest:pass
  Object.keys({ ...counterReducer4.handlers }); // => [ "INCREMENT"]
  // @dts-jest:pass
  Object.keys({ ...reducerTest.handlers }); // => []

  {
    [
      counterReducer1,
      counterReducer2,
      createReducer(initialState, {
        ADD: counterReducer3.handlers.ADD,
        INCREMENT: counterReducer4.handlers.INCREMENT,
      }),
      createReducer(initialState, {
        ADD: (state, action) => state + action.payload,
        INCREMENT: (state, action) => state + 1,
      }),
      createReducer<number, ActionType<typeof actions>>(initialState, {
        ADD: (state, action) => state + action.payload,
        INCREMENT: (state, action) => state + 1,
      }),
    ].forEach(fn => {
      // @dts-jest:pass
      fn(0, {} as any); // => 0
      // @dts-jest:pass
      fn(0, increment()); // => 1
      // @dts-jest:pass
      fn(0, add(4)); // => 4
    });
  }
}

// @dts-jest:group With Default Handler
{
  const emptyReducer = createReducer(initialState);

  // action creators
  const reducer1 = emptyReducer
    .handleAction(add, (state, action) => state + action.payload)
    .defaultHandler((state, action) => {
      // @dts-jest:pass:snap -> number
      state;
      // @dts-jest:pass:snap -> T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">
      action;

      return state - 1;
    });
  // @dts-jest:pass:snap -> Record<"ADD", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  reducer1.handlers;
  // @dts-jest:pass
  Object.keys({ ...reducer1.handlers }); // => ["ADD"]
  // @dts-jest:pass
  Object.keys({ ...emptyReducer.handlers }); // => []

  // action types
  const reducer2 = emptyReducer
    .handleType(['ADD', 'INCREMENT'], state => state + 1)
    .defaultHandler((state, action) => {
      // @dts-jest:pass:snap -> T.EmptyAction<"DECREMENT">
      action;

      return state - 1;
    });
  // @dts-jest:pass:snap -> Record<"ADD" | "INCREMENT", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  reducer2.handlers;

  // without other handlers
  const reducer3 = emptyReducer.defaultHandler((state, action) => {
    // @dts-jest:pass:snap -> T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">
    action;

    return state - 1;
  });

  // object map
  const reducer4 = createReducer(initialState, {
    ADD: (state, action) => state + action.payload,
  }).defaultHandler(state => state - 1);

  // run handlers, so that assertions inside them are registered
  reducer1(0, decrement());
  reducer2(0, decrement());
  reducer3(0, decrement());

  // @dts-jest:pass
  reducer1(0, add(4)); // => 4
  // @dts-jest:pass
  reducer2(0, increment()); // => 1
  // @dts-jest:pass
  reducer4(0, add(4)); // => 4
  // @dts-jest:pass
  reducer4(0, decrement()); // => -1
  // @dts-jest:pass
  reducer4(undefined, { type: '@@redux/INIT' } as any); // => -1

  const loadingReducer = createReducer(false)
    .handleAction([add, increment], () => true)
    .defaultHandler(() => false);
  // @dts-jest:pass
  loadingReducer(false, increment()); // => true
  // @dts-jest:pass
  loadingReducer(true, decrement()); // => false

  // original reducer is not affected
  // @dts-jest:pass
  emptyReducer(0, decrement()); // => 0

  // ends the chain
  // @dts-jest:fail:snap -> Property 'handleAction' does not exist on type 'Reducer<number, PayloadAction<"ADD", number> | EmptyAction<"INCREMENT"> | EmptyAction<"DECREMENT">> & { handlers: Record<...>; }'.
  reducer1.handleAction;
  // @dts-jest:fail:snap -> Property 'defaultHandler' does not exist on type 'Reducer<number, PayloadAction<"ADD", number> | EmptyAction<"INCREMENT"> | EmptyAction<"DECREMENT">> & { handlers: Record<...>; }'.
  reducer1.defaultHandler;

  // not available when all actions are already handled
  const exhaustiveReducer = emptyReducer.handleAction(
    [add, increment, decrement],
    state => state
  );
  // @dts-jest:fail:snap -> Argument of type '() => number' is not assignable to parameter of type 'never'.
  exhaustiveReducer.defaultHandler(() => 0);

  // has to return a valid state
  // @dts-jest:fail:snap -> Type 'string' is not assignable to type 'number'.
  emptyReducer.defaultHandler(() => 'invalid');
}
