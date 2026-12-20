import { ActionType } from './type-helpers';
import { createAction } from './create-action';
import { createReducer } from './create-reducer';

const setLoading = createAction('SET_LOADING')<boolean>();
const reset = createAction('RESET')();
const actions = { setLoading, reset };

declare module './type-helpers' {
  interface Types {
    RootAction: ActionType<typeof actions>;
  }
}

type State = { loading: boolean };

const initialState: State = { loading: true };

describe('createReducer handleDefault (issue #156)', () => {
  it('invokes the default handler for actions without a specific handler', () => {
    const reducer = createReducer(initialState)
      .handleAction(setLoading, (state, action) => ({
        loading: action.payload,
      }))
      .handleDefault(state => ({ ...state, loading: false }));

    // handled action uses its own handler
    expect(reducer({ loading: false }, setLoading(true))).toEqual({
      loading: true,
    });
    // unhandled action falls through to the default handler:
    // the exact use-case from issue #156 (loading becomes false
    // for any action other than the specific ones)
    expect(reducer({ loading: true }, reset())).toEqual({ loading: false });
    expect(reducer({ loading: true }, { type: 'UNKNOWN' } as any)).toEqual({
      loading: false,
    });
  });

  it('preserves existing behavior when no default handler is registered', () => {
    const reducer = createReducer(initialState).handleAction(
      setLoading,
      (state, action) => ({ loading: action.payload })
    );
    const inputState = { loading: true };
    expect(reducer(inputState, reset())).toBe(inputState);
  });

  it('keeps the default handler when more handlers are chained after it', () => {
    const reducer = createReducer(initialState)
      .handleDefault(state => ({ ...state, loading: false }))
      .handleAction(setLoading, (state, action) => ({
        loading: action.payload,
      }));

    expect(reducer({ loading: true }, reset())).toEqual({ loading: false });
    expect(reducer({ loading: false }, setLoading(true))).toEqual({
      loading: true,
    });
  });

  it('lets a later handleDefault replace an earlier one', () => {
    const reducer = createReducer(initialState)
      .handleDefault(() => ({ loading: false }))
      .handleDefault(() => ({ loading: true }));

    expect(reducer({ loading: false }, reset())).toEqual({ loading: true });
  });
});
