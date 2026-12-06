import { ActionType } from './type-helpers';
import { createAction } from './create-action';
import { createReducer } from './create-reducer';

const add = createAction('ADD')<number>();
const increment = createAction('INCREMENT')();
const decrement = createAction('DECREMENT')();
const actions = { add, increment, decrement };

declare module './type-helpers' {
  interface Types {
    RootAction: ActionType<typeof actions>;
  }
}

describe('createReducer handleDefault (issue #156)', () => {
  it('calls the default handler for actions with no matching handler', () => {
    const reducer = createReducer(0)
      .handleAction(add, (state, action) => state + action.payload)
      .handleDefault(state => state - 1);

    expect(reducer(10, add(5))).toBe(15); // handled
    expect(reducer(10, increment())).toBe(9); // default
    expect(reducer(10, decrement())).toBe(9); // default
  });

  it('passes the unmatched action to the default handler', () => {
    const seen: string[] = [];
    const reducer = createReducer(0).handleDefault((state, action) => {
      seen.push(action.type);
      return state;
    });

    reducer(0, increment());
    reducer(0, decrement());
    expect(seen).toEqual(['INCREMENT', 'DECREMENT']);
  });

  it('keeps the default handler when handleAction is chained after it', () => {
    const reducer = createReducer(0)
      .handleDefault(state => state - 1)
      .handleAction(add, (state, action) => state + action.payload);

    expect(reducer(10, add(5))).toBe(15);
    expect(reducer(10, increment())).toBe(9);
  });

  it('works with handleType chains as well', () => {
    const reducer = createReducer(0)
      .handleType('ADD', (state, action) => state + action.payload)
      .handleDefault(state => state - 1);

    expect(reducer(10, add(5))).toBe(15);
    expect(reducer(10, increment())).toBe(9);
  });

  it('works alongside initial handlers passed to createReducer', () => {
    const reducer = createReducer(0, {
      ADD: (state, action) => state + action.payload,
    }).handleDefault(state => state - 1);

    expect(reducer(10, add(5))).toBe(15);
    expect(reducer(10, increment())).toBe(9);
  });

  it('without a default handler, unmatched actions still return state unchanged', () => {
    const reducer = createReducer(0).handleAction(
      add,
      (state, action) => state + action.payload
    );

    expect(reducer(10, increment())).toBe(10);
  });

  it('supports a reset-style default use case (e.g. reset on sign-out)', () => {
    type State = { count: number; user: string | null };
    const initial: State = { count: 0, user: null };
    const reducer = createReducer(initial)
      .handleAction(add, (state, action) => ({
        ...state,
        count: state.count + action.payload,
      }))
      .handleDefault(state =>
        // any other action (e.g. a global RESET) falls back to initial state
        state.count === 0 ? state : initial
      );

    const s1 = reducer(initial, add(3));
    expect(s1.count).toBe(3);
    expect(reducer(s1, increment())).toEqual(initial);
  });

  it('a later handleDefault replaces an earlier one', () => {
    const reducer = createReducer(0)
      .handleDefault(state => state - 1)
      .handleDefault(state => state - 10);

    expect(reducer(10, increment())).toBe(0);
  });
});
