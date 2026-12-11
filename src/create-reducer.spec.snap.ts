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

  const counterReducer5 = emptyReducer
    .handleAction(add, (state, action) => state + action.payload)
    .defaultHandler((state, action) => {
      // @dts-jest:pass:snap -> number
      state;
      // @dts-jest:pass:snap -> T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">
      action;

      return state - 1;
    });
  // @dts-jest:pass:snap -> Record<"ADD", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer5.handlers;
  // @dts-jest:pass
  Object.keys({ ...counterReducer5.handlers }); // => ["ADD"]
  // @dts-jest:pass
  counterReducer5(0, add(4)); // => 4
  // call at declaration time to register the handler-internal type assertions
  counterReducer5(0, decrement());

  const exhaustiveReducer = emptyReducer.handleAction(
    [add, increment, decrement],
    (state, _) => state
  );
  // @dts-jest:fail:snap -> Property 'defaultHandler' does not exist on type 'Reducer<number, PayloadAction<"ADD", number> | EmptyAction<"INCREMENT"> | EmptyAction<"DECREMENT">> & { handlers: Record<...>; handleAction: HandleActionChainApi<...>; }'.
  exhaustiveReducer.defaultHandler;
  // @dts-jest:fail:snap -> Type 'string' is not assignable to type 'number'.
  emptyReducer.handleAction(add, (s, _) => s).defaultHandler((s, _) => '');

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

  const counterReducer5 = reducerTest
    .handleType(['ADD'], (state, action) => state + action.payload)
    .defaultHandler((state, action) => {
      // @dts-jest:pass:snap -> T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">
      action;

      return state - 1;
    });
  // @dts-jest:pass:snap -> Record<"ADD", (state: number, action: T.PayloadAction<"ADD", number> | T.EmptyAction<"INCREMENT"> | T.EmptyAction<"DECREMENT">) => number>
  counterReducer5.handlers;
  // call at declaration time to register the handler-internal type assertions
  counterReducer5(0, increment());
  // @dts-jest:pass
  counterReducer5(0, add(4)); // => 4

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

// @dts-jest:group Default Handler
{
  type State = { value: number };

  const initialDefaultState: State = { value: 0 };
  const otherActions = {
    set: createAction('SET')<number>(),
    reset: createAction('RESET')(),
    other: createAction('OTHER')(),
  };
  type Action = ActionType<typeof otherActions>;

  const rootDefaultReducer = createReducer<State, Action>(
    initialDefaultState
  ).defaultHandler((state, action) => {
    // @dts-jest:pass:snap -> T.PayloadAction<"SET", number> | T.EmptyAction<"RESET"> | T.EmptyAction<"OTHER">
    action;

    return state;
  });
  // call at declaration time to register the handler-internal type assertions
  rootDefaultReducer(initialDefaultState, otherActions.other());

  const reducer = createReducer<State, Action>(initialDefaultState)
    .handleAction(otherActions.set, (state, action) => ({
      value: action.payload,
    }))
    .handleAction(otherActions.reset, (state, _) => initialDefaultState)
    .defaultHandler((state, action) => {
      // @dts-jest:pass:snap -> { value: number; }
      state;
      // @dts-jest:pass:snap -> T.EmptyAction<"OTHER">
      action;

      return { value: state.value + 1 };
    });
  // @dts-jest:pass:snap -> Record<"SET" | "RESET", (state: { value: number; }, action: T.PayloadAction<"SET", number> | T.EmptyAction<"RESET"> | T.EmptyAction<"OTHER">) => { value: number; }>
  reducer.handlers;
  // @dts-jest:pass
  reducer(initialDefaultState, otherActions.set(10)); // => { value: 10 }
  // @dts-jest:pass
  reducer(initialDefaultState, otherActions.reset()); // => { value: 0 }
  // call at declaration time to register the handler-internal type assertions
  reducer(initialDefaultState, otherActions.other());

  const mapReducer = createReducer<State, Action>(
    initialDefaultState,
    {
      SET: (state, action) => ({ value: action.payload }),
    },
    (state, action) => {
      // @dts-jest:pass:snap -> { value: number; }
      state;
      // @dts-jest:pass:snap -> T.PayloadAction<"SET", number> | T.EmptyAction<"RESET"> | T.EmptyAction<"OTHER">
      action;

      return { value: state.value - 1 };
    }
  );
  // call at declaration time to register the handler-internal type assertions
  mapReducer(initialDefaultState, otherActions.set(10));
  mapReducer(initialDefaultState, otherActions.reset());
}

describe('defaultHandler', () => {
  it('calls the default handler for actions without a registered handler', () => {
    const reducer = createReducer<number, ActionType<typeof actions>>(0)
      .handleAction(add, (state, action) => state + action.payload)
      .defaultHandler((state, _) => state - 1);

    expect(reducer(0, increment())).toBe(-1);
    expect(reducer(0, decrement())).toBe(-1);
    expect(reducer(10, increment())).toBe(9);
  });

  it('works without any registered handlers', () => {
    const reducer = createReducer<number, ActionType<typeof actions>>(
      0
    ).defaultHandler(() => 42);

    expect(reducer(0, increment())).toBe(42);
    expect(reducer(0, add(4))).toBe(42);
  });

  it('does not override registered handlers', () => {
    const reducer = createReducer<number, ActionType<typeof actions>>(0)
      .handleAction(add, (state, action) => state + action.payload)
      .defaultHandler(() => -1);

    expect(reducer(0, add(4))).toBe(4);
  });

  it('keeps the previous state for unmatched actions when no default handler is registered', () => {
    const reducer = createReducer<number, ActionType<typeof actions>>(
      0
    ).handleAction(add, (state, action) => state + action.payload);

    expect(reducer(7, increment())).toBe(7);
    expect(Object.keys({ ...reducer.handlers })).toEqual(['ADD']);
  });

  it('keeps all registered handlers when chained after multiple handleAction calls', () => {
    const reducer = createReducer<number, ActionType<typeof actions>>(0)
      .handleAction(add, (state, action) => state + action.payload)
      .handleAction(increment, (state, _) => state + 1)
      .defaultHandler((state, _) => state - 1);

    expect(reducer(0, add(4))).toBe(4);
    expect(reducer(0, increment())).toBe(1);
    expect(reducer(0, decrement())).toBe(-1);
    expect(Object.keys({ ...reducer.handlers })).toEqual(['ADD', 'INCREMENT']);
  });

  it('is invoked during initialization with the initial state like a default reducer branch', () => {
    const reducer = createReducer<number, ActionType<typeof actions>>(0)
      .handleAction(add, (state, action) => state + action.payload)
      .defaultHandler((state, _) => state - 1);

    expect(reducer(undefined, { type: '@@redux/INIT.test' } as any)).toBe(-1);
  });

  it('throws when the default handler is not a function', () => {
    expect(() =>
      createReducer<number, ActionType<typeof actions>>(0).defaultHandler(
        123 as any
      )
    ).toThrow('Default handler is not a valid reducer');
  });

  it('throws when the default handler argument is missing', () => {
    expect(() =>
      (createReducer<number, ActionType<typeof actions>>(
        0
      ) as any).defaultHandler()
    ).toThrow('Default handler is not a valid reducer');
  });

  it('throws when the default handler passed to createReducer is not a function', () => {
    expect(() =>
      createReducer<number, ActionType<typeof actions>>(0, {}, 123 as any)
    ).toThrow('Default handler is not a valid reducer');
    expect(() =>
      createReducer<number, ActionType<typeof actions>>(0, {}, null as any)
    ).toThrow('Default handler is not a valid reducer');
  });

  it('supports a default handler via the third createReducer argument', () => {
    const reducer = createReducer<number, ActionType<typeof actions>>(
      0,
      {
        ADD: (state, action) => state + action.payload,
      },
      (state, _) => state - 1
    );

    expect(reducer(0, add(4))).toBe(4);
    expect(reducer(0, increment())).toBe(-1);
    expect(Object.keys({ ...reducer.handlers })).toEqual(['ADD']);
  });

  it('invokes the default handler only for unhandled actions', () => {
    const defaultHandler = jest.fn((state: number, _: any) => state);
    const reducer = createReducer<number, ActionType<typeof actions>>(0)
      .handleAction(add, (state, action) => state + action.payload)
      .defaultHandler(defaultHandler);

    expect(reducer(0, add(4))).toBe(4);
    expect(defaultHandler).not.toHaveBeenCalled();

    expect(reducer(0, increment())).toBe(0);
    expect(defaultHandler).toHaveBeenCalledTimes(1);
    expect(defaultHandler).toHaveBeenCalledWith(0, increment());
  });

  it('calls the default handler for action types named like Object.prototype members', () => {
    const defaultHandler = jest.fn((state: number) => state + 1);
    const reducer = createReducer<number, any>(0).defaultHandler(
      defaultHandler
    );

    expect(reducer(0, { type: 'toString' })).toBe(1);
    expect(reducer(0, { type: 'constructor' })).toBe(1);
    expect(reducer(0, { type: '__proto__' })).toBe(1);
    expect(reducer(0, { type: 'hasOwnProperty' })).toBe(1);
    expect(defaultHandler).toHaveBeenCalledTimes(4);
  });

  it('matches a handler registered under an Object.prototype member name', () => {
    const defaultHandler = jest.fn((state: number) => state + 100);
    const reducer = createReducer<number, any>(0)
      .handleType('hasOwnProperty', (state: number, _: any) => state + 1)
      .defaultHandler(defaultHandler);

    expect(reducer(0, { type: 'hasOwnProperty' })).toBe(1);
    expect(reducer(0, { type: 'toString' })).toBe(100);
    expect(reducer(0, { type: 'INCREMENT' })).toBe(100);
    expect(defaultHandler).toHaveBeenCalledTimes(2);
  });
});
